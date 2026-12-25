// Zet dist/ om naar één pagina met hash-navigatie in artifact/, om als voorbeeld in Claude te delen.
// Gebruik: npm run artifact
import { cpSync, globSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';

const paginas = globSync('dist/**/*.html')
  .filter((b) => b !== 'dist/404.html')
  .map((b) => ({ pad: b.slice(4, -5).replace(/^\/index$/, '/'), html: readFileSync(b, 'utf8') }));

const naam = (pad) =>
  pad === '/' ? 'home' : pad.slice(1).replace(/^diensten\//, 'dienst-').replace(/^projecten\//, 'project-');
const namen = new Map(paginas.map((p) => [p.pad, naam(p.pad)]));

const om = (html) =>
  html
    .replace(/href="(\/[^"?#]*)(?:\?dienst=([\w-]+))?"/g, (heel, pad, dienst) =>
      namen.has(pad) ? `href="#${namen.get(pad)}"${dienst ? ` data-dienst="${dienst}"` : ''}` : heel)
    .replaceAll('/_astro/', 'assets/');

const stijlen = new Set();
let formulier = '';
const delen = paginas.map(({ pad, html }) => {
  for (const [, href] of html.matchAll(/<link rel="stylesheet" href="(\/[^"]+)"/g)) stijlen.add(readFileSync(`dist${href}`, 'utf8'));
  for (const [, css] of html.matchAll(/<style>([\s\S]*?)<\/style>/g)) stijlen.add(css);
  let inhoud = html.match(/<main[^>]*>([\s\S]*)<\/main>/)[1].replace(/<script type="module">([\s\S]*?)<\/script>/g, (_, js) => ((formulier = js), ''));
  if (pad !== '/') inhoud = inhoud.replace(/loading="eager"( fetchpriority="high")?/g, 'loading="lazy"');
  let radio = 0;
  inhoud = inhoud.replace(/<input type="radio"/g, () => `<input id="pand-${++radio}" type="radio"`);
  // Beide formulieren staan op dezelfde pagina, dus krijgen de velden van het contactformulier eigen id's.
  if (pad === '/contact') inhoud = inhoud.replace(/ (id|for)="(bericht|naam|telefoon|email)"/g, ' $1="contact-$2"');
  const titel = html.match(/<title>(.*?)<\/title>/)[1];
  return `<div class="pagina" id="pagina-${naam(pad)}" data-titel="${titel}"${pad === '/' ? '' : ' hidden'}>${inhoud}</div>`;
});

const home = paginas.find((p) => p.pad === '/').html;
const [, voor, na] = home.match(/<body[^>]*>([\s\S]*?<main[^>]*>)[\s\S]*(<\/main>[\s\S]*)<\/body>/);
if (!formulier || !stijlen.size) throw new Error('Formulierscript of stijlen niet gevonden in dist/');

const navigatie = `
const paginas = [...document.querySelectorAll('.pagina')];
const menu = document.getElementById('menu');
const belbalk = document.querySelector('.belbalk');
function toon(eerste) {
  const naam = location.hash.slice(1) || 'home';
  const doel = document.getElementById('pagina-' + naam);
  if (!doel) return;
  const wissel = () => {
    paginas.forEach((p) => { p.hidden = p !== doel; });
    document.title = doel.dataset.titel;
    belbalk.style.display = naam === 'offerte' ? 'none' : '';
    const rubriek = naam.startsWith('dienst-') ? 'diensten' : naam.startsWith('project-') ? 'projecten' : naam;
    document.querySelectorAll('header nav a, #menu nav a').forEach((a) =>
      a.hash === '#' + rubriek ? a.setAttribute('aria-current', rubriek === naam ? 'page' : 'true') : a.removeAttribute('aria-current'));
    if (eerste) return;
    if (menu.matches(':popover-open')) menu.hidePopover();
    scrollTo({ top: 0, behavior: 'instant' });
    const kop = doel.querySelector('h1');
    kop.tabIndex = -1;
    kop.focus({ preventScroll: true });
  };
  if (!eerste && document.startViewTransition) document.startViewTransition(wissel).ready.catch(() => {}); else wissel();
}
document.addEventListener('click', (e) => {
  const a = e.target.closest('a');
  if (!a) return;
  if (a.dataset.dienst) document.getElementById('dienst').value = a.dataset.dienst;
  if (a.matches('.sla-over')) { e.preventDefault(); const m = document.getElementById('inhoud'); m.tabIndex = -1; m.focus(); }
  if (a.hash && a.hash === location.hash) scrollTo({ top: 0 });
});
document.querySelector('.keuze').addEventListener('submit', (e) => {
  e.preventDefault();
  document.getElementById('dienst').value = document.getElementById('start').value;
  location.hash = 'offerte';
});
addEventListener('hashchange', () => toon(false));
toon(true);`;

// Zet ingevulde velden terug als er een nieuwe versie van het artifact verschijnt (voorgeschreven door de artifact-server).
const herstel = readFileSync(new URL('./artifact-herstel.js', import.meta.url), 'utf8').trim();

rmSync('artifact', { recursive: true, force: true });
mkdirSync('artifact');
cpSync('dist/_astro', 'artifact/assets', { recursive: true, filter: (b) => !b.endsWith('.css') });
writeFileSync('artifact/index.html', `<!DOCTYPE html>
<html lang="nl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>D.W. Install website</title>
<meta name="claude:search" content="Conceptwebsite van een elektricien in Purmerend. Bezoekers bekijken diensten, voorbeeldprojecten en een controlelijst bij stroomstoring, en vullen een offerte- of contactformulier in dat nog niets verstuurt. Wit met donkerblauw en okergeel, grote foto's en een huilende wolf als embleem. De diensten staan als groepen in een groepenkast.">
<style>${om([...stijlen].join('\n'))}
.pagina[hidden] { display: none; } h1:focus, main:focus { outline: none; }</style>
</head>
<body>${om(voor)}${om(delen.join('\n'))}${om(na)}
<script type="module">${formulier}</script>
<script>{${navigatie}
}</script>
<script type="module">${herstel}</script>
</body>
</html>
`);
