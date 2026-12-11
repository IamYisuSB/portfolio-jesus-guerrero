// ============================================================
// Contador de clics propio (sin cookies ni datos personales).
//
// Cada clic interesante manda un aviso a /api/track/, que solo suma
// +1 a un contador. Los resultados se ven en /panel/.
//
// Qué se cuenta:
//  - Enlaces con data-track="nombre" → ese nombre
//  - mailto:            → email
//  - LinkedIn / GitHub  → linkedin / github
//  - PDF del CV         → cv-pdf
//  - Google Play        → play-store
//  - Otra web externa   → web:dominio   (p. ej. web:pixelote.de)
//  - Abrir una ficha    → ficha:id      (lo llama sheet.js)
// ============================================================
const ENABLED = location.hostname === 'jesusgs.es'; // en local no se cuenta nada

export function track(event) {
  if (!ENABLED || !event) return;
  try {
    fetch(`/api/track/?e=${encodeURIComponent(event)}`, { method: 'POST', keepalive: true })
      .catch(() => {});
  } catch {}
}

function eventFor(el) {
  if (el.dataset.track) return el.dataset.track;
  const href = el.getAttribute('href') || '';
  if (href.startsWith('mailto:')) return 'email';
  if (/\.pdf($|\?)/i.test(href)) return 'cv-pdf';

  let url;
  try { url = new URL(href, location.href); } catch { return null; }
  if (url.origin === location.origin || !/^https?:$/.test(url.protocol)) return null;

  const host = url.hostname.replace(/^www\./, '').toLowerCase();
  if (host === 'linkedin.com' || host.endsWith('.linkedin.com')) return 'linkedin';
  if (host === 'github.com') return 'github';
  if (host === 'play.google.com') return 'play-store';
  return `web:${host}`;
}

export function initTrack() {
  if (!ENABLED) return;
  // Fase de captura: se registra aunque otro script pare el evento
  document.addEventListener('click', (e) => {
    const el = e.target.closest('a[href], [data-track]');
    if (el) track(eventFor(el));
  }, true);
}
