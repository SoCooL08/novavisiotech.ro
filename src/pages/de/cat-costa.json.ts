/** /de/cat-costa.json: datele dialogului „Cât costă?” de pe prima pagină, în germană; se fac în src/lib/cat-costa.ts. */
import type { APIRoute } from 'astro';
import { catCostaResponse } from '../../lib/cat-costa';

export const prerender = true;

export const GET: APIRoute = () => catCostaResponse('de');
