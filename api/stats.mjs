// ============================================================
// GET /api/stats/  (cabecera Authorization: Bearer <STATS_PASSWORD>)
//
// Devuelve los contadores para el panel privado /panel/:
// { total: { evento: n }, months: { 'AAAA-MM': { evento: n } } }
// STATS_PASSWORD es una variable de entorno que defines en Vercel.
// ============================================================
import { timingSafeEqual } from 'node:crypto';
import { redis, monthKey } from './_redis.mjs';

const MONTHS = 6;

function authorized(req) {
  const pass = process.env.STATS_PASSWORD;
  const got = String(req.headers.authorization || '').replace(/^Bearer /, '');
  if (!pass || !got) return false;
  const a = Buffer.from(got);
  const b = Buffer.from(pass);
  return a.length === b.length && timingSafeEqual(a, b);
}

/** HGETALL devuelve [campo, valor, campo, valor...] → { campo: número } */
const toObject = (arr = []) => {
  const out = {};
  for (let i = 0; i < arr.length; i += 2) out[arr[i]] = Number(arr[i + 1]);
  return out;
};

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'GET') return res.status(405).end();
  if (!authorized(req)) {
    // Pequeña espera para frenar intentos de adivinar la contraseña
    await new Promise((r) => setTimeout(r, 800));
    return res.status(401).json({ error: 'No autorizado' });
  }

  const months = [];
  const d = new Date();
  for (let i = 0; i < MONTHS; i++) {
    months.push(monthKey(new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() - i, 1))));
  }

  try {
    const results = await redis([
      ['HGETALL', 'ev:total'],
      ...months.map((m) => ['HGETALL', `ev:${m}`]),
    ]);
    const [total, ...rest] = results.map((r) => toObject(r.result));
    return res.status(200).json({
      total,
      months: Object.fromEntries(months.map((m, i) => [m, rest[i]])),
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'No se pudieron leer los datos' });
  }
}
