/** /de/rss.xml: fluxul blogului în germană; se face în src/lib/rss.ts. */
import type { APIRoute } from 'astro';
import { blogRss } from '../../lib/rss';

export const prerender = true;

export const GET: APIRoute = () => blogRss('de');
