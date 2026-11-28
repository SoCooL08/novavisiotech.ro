/**
 * Calendarul programărilor (/api/programare/): un singur Durable Object cu SQLite, deci două
 * cereri pentru aceeași oră nu pot câștiga amândouă (cheia primară e ora). Se creează singur la
 * deploy (wrangler.jsonc → durable_objects + migrations), fără nimic de pus în panoul Cloudflare.
 *
 * Datele unei programări (nume, contact, notă) se șterg automat la 30 de zile după apel, la
 * următoarea programare (pagina legală o spune).
 */
import { DurableObject } from 'cloudflare:workers';

export type Booking = {
  slot: string;
  name: string;
  contact: string;
  note: string;
  locale: string;
};

const KEEP_MS = 30 * 86_400_000;

export class Calendar extends DurableObject<Env> {
  constructor(ctx: DurableObjectState, env: Env) {
    super(ctx, env);
    ctx.storage.sql.exec(`CREATE TABLE IF NOT EXISTS bookings (
      slot TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      contact TEXT NOT NULL,
      note TEXT NOT NULL,
      locale TEXT NOT NULL,
      created INTEGER NOT NULL
    )`);
  }

  /** Orele ocupate de acum încolo (doar orele, fără datele oamenilor). */
  busy(): string[] {
    const now = new Date().toISOString();
    return this.ctx.storage.sql
      .exec<{ slot: string }>('SELECT slot FROM bookings WHERE slot >= ? ORDER BY slot', now)
      .toArray()
      .map((r) => r.slot);
  }

  /** Programează ora, dacă e liberă. */
  book(b: Booking): { ok: true } | { ok: false; reason: 'taken' } {
    const sql = this.ctx.storage.sql;
    sql.exec('DELETE FROM bookings WHERE slot < ?', new Date(Date.now() - KEEP_MS).toISOString());
    const res = sql.exec(
      'INSERT INTO bookings (slot, name, contact, note, locale, created) VALUES (?, ?, ?, ?, ?, ?) ON CONFLICT(slot) DO NOTHING',
      b.slot,
      b.name,
      b.contact,
      b.note,
      b.locale,
      Date.now(),
    );
    return res.rowsWritten ? { ok: true } : { ok: false, reason: 'taken' };
  }
}
