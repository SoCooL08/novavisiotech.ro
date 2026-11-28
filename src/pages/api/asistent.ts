/**
 * POST /api/asistent/: asistentul AI al site-ului. Primește conversația (maximum 8 mesaje, 800 de
 * caractere fiecare) și limba paginii, răspunde scurt, doar din conținutul site-ului
 * (src/lib/asistent-context.ts).
 *
 * - modelul: Claude Opus 5.5 cu efort `low` (răspunsuri scurte de chat); pe refuz, API-ul reîncearcă
 *   singur pe alt model (`fallbacks: "default"`, beta server-side-fallback-2026-07-01);
 * - cache: instrucțiunile și conținutul site-ului stau în cache-ul Anthropic (`cache_control`), deci
 *   la al doilea mesaj se plătește doar întrebarea;
 * - fără `ANTHROPIC_API_KEY` (secret în Cloudflare) răspunde 503 `config`; butonul de chat apare
 *   oricum doar cu `PUBLIC_ASSISTANT=true` la build;
 * - limită per IP: ASSIST_LIMIT (wrangler.jsonc) + 40 de mesaje în 10 minute. Nu salvăm conversațiile.
 */
import Anthropic from '@anthropic-ai/sdk';
import type { APIRoute } from 'astro';
import { ANTHROPIC_API_KEY } from 'astro:env/server';
import { LOCALES, type Locale } from '../../i18n/config';
import { siteContext } from '../../lib/asistent-context';
import { limited, memoryWindow } from '../../lib/limite';

export const prerender = false;

const overWindow = memoryWindow(10 * 60 * 1000, 40);
type Turn = { role: 'user' | 'assistant'; content: string };

const reply = (body: Record<string, unknown>, status = 200) =>
  Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } });

export const POST: APIRoute = async ({ request, clientAddress }) => {
  if (!ANTHROPIC_API_KEY) return reply({ error: 'config' }, 503);
  let data: { locale?: unknown; messages?: unknown };
  try {
    data = (await request.json()) as typeof data;
  } catch {
    return reply({ error: 'invalid' }, 400);
  }
  const locale: Locale = (LOCALES as readonly unknown[]).includes(data.locale)
    ? (data.locale as Locale)
    : 'ro';
  const turns = (Array.isArray(data.messages) ? data.messages : [])
    .slice(-8)
    .filter(
      (m): m is Turn =>
        !!m &&
        (m.role === 'user' || m.role === 'assistant') &&
        typeof m.content === 'string' &&
        m.content.trim().length > 0,
    )
    .map((m) => ({ role: m.role, content: m.content.slice(0, 800) }));
  // conversația începe și se termină cu omul
  while (turns.length && turns[0].role !== 'user') turns.shift();
  if (!turns.length || turns.at(-1)!.role !== 'user') return reply({ error: 'invalid' }, 400);

  const ip = request.headers.get('cf-connecting-ip') ?? clientAddress ?? '';
  if (await limited('ASSIST_LIMIT', ip, overWindow)) return reply({ error: 'limit' }, 429);

  const client = new Anthropic({ apiKey: ANTHROPIC_API_KEY, maxRetries: 1, timeout: 30_000 });
  try {
    const response = await client.beta.messages.create({
      model: 'claude-opus-5-5',
      max_tokens: 4000,
      output_config: { effort: 'low' },
      betas: ['server-side-fallback-2026-07-01'],
      fallbacks: 'default',
      system: [{ type: 'text', text: siteContext(locale), cache_control: { type: 'ephemeral' } }],
      messages: turns,
    });
    if (response.stop_reason === 'refusal') return reply({ error: 'refusal' });
    const text = response.content
      .flatMap((b) => (b.type === 'text' ? [b.text] : []))
      .join('')
      .trim();
    return text ? reply({ text }) : reply({ error: 'failed' }, 502);
  } catch (e) {
    if (e instanceof Anthropic.RateLimitError) return reply({ error: 'busy' }, 503);
    if (e instanceof Anthropic.APIError) console.error('asistent:', e.status, e.message);
    else console.error('asistent:', e);
    return reply({ error: 'failed' }, 502);
  }
};

export const ALL: APIRoute = () => new Response(null, { status: 405 });
