/** /cautare.json: indexul căutării rapide (Ctrl+K) în română; se face în src/lib/cautare-index.ts. */
import type { APIRoute } from 'astro';
import { searchResponse } from '../lib/cautare-index';

export const prerender = true;

export const GET: APIRoute = () => searchResponse('ro');
