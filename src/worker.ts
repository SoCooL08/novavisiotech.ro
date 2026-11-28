/**
 * Intrarea Worker-ului (`main` în wrangler.jsonc): handler-ul Astro pentru toate cererile, plus
 * clasele Durable Object pe care Cloudflare le caută exportate din intrare: calendarul de
 * programări (src/lib/calendar.ts) și monitorizarea site-urilor (src/lib/monitor.ts), pornită de
 * cron. Paginile statice nici nu ajung aici (le servește Cloudflare).
 */
import { handle } from '@astrojs/cloudflare/handler';
import { MONTHLY_CRON } from './lib/monitor';

export { Calendar } from './lib/calendar';
export { Monitor } from './lib/monitor';

export default {
  fetch: (request, env, ctx) => handle(request, env, ctx),
  scheduled: (controller, env, ctx) => {
    const monitor = env.MONITOR.getByName('nvt');
    ctx.waitUntil(
      controller.cron === MONTHLY_CRON ? monitor.monthly(controller.scheduledTime) : monitor.tick(),
    );
  },
} satisfies ExportedHandler<Env>;
