// ============================================================
// Acceso a Upstash Redis por su API REST (sin dependencias).
//
// Las variables las crea Vercel al conectar Upstash desde
// Storage / Marketplace. Según la integración se llaman KV_* o
// UPSTASH_REDIS_REST_*: se aceptan las dos.
// El guion bajo del nombre hace que Vercel no lo publique como ruta.
// ============================================================
const URL_ = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;

/** Ejecuta varios comandos en una sola petición. Devuelve [{ result }, ...]. */
export async function redis(commands) {
  if (!URL_ || !TOKEN) throw new Error('Faltan las variables de Upstash');
  const r = await fetch(`${URL_}/pipeline`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${TOKEN}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(commands),
  });
  if (!r.ok) throw new Error(`Upstash respondió ${r.status}`);
  return r.json();
}

/** Mes actual en formato AAAA-MM (UTC). */
export const monthKey = (d = new Date()) => d.toISOString().slice(0, 7);
