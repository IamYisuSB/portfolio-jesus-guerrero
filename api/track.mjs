// ============================================================
// POST /api/track/?e=<evento>
//
// Suma 1 al contador del evento, en total y en el mes actual.
// No guarda cookies, IP ni nada sobre quién hace clic: solo números.
// ============================================================
import { redis, monthKey } from './_redis.mjs';

// Solo se aceptan estos eventos, para que nadie pueda llenar la base
// de datos con nombres inventados.
const EVENT = /^(email|linkedin|github|cv-pdf|cv-imprimir|play-store|ficha:[a-z0-9-]{1,40}|web:[a-z0-9.-]{1,60})$/;
const BOT = /bot|crawl|spider|slurp|preview|headless|lighthouse|monitor/i;
const ORIGIN = 'https://jesusgs.es';

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return res.status(405).end();

  const e = String(req.query.e || '');
  const ok = EVENT.test(e)
    && req.headers.origin === ORIGIN
    && !BOT.test(req.headers['user-agent'] || '');
  if (!ok) return res.status(204).end();

  try {
    await redis([
      ['HINCRBY', 'ev:total', e, 1],
      ['HINCRBY', `ev:${monthKey()}`, e, 1],
    ]);
  } catch (err) {
    console.error(err);
  }
  return res.status(204).end();
}
