// ============================================================
// Página del CV (/cv/ y /en/cv/): muestra el PDF incrustado para
// verlo antes de descargarlo.
//
// Si el navegador no puede mostrar PDFs dentro de la página (la
// mayoría de móviles), se enseña un aviso con botones para abrirlo
// o descargarlo.
// ============================================================
import { initTheme } from './theme.js';
import { initCookies } from './cookies.js';
import { initTrack } from './track.js';

initTheme();
initCookies();
initTrack();

const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

if (navigator.pdfViewerEnabled === false) {
  document.querySelector('.cv-viewer')?.classList.add('is-fallback');
}
