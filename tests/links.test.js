// Controleert de gebouwde site (dist): interne links, afbeeldingen, titels en omschrijvingen.
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, globSync, readFileSync } from 'node:fs';

const paginas = globSync('dist/**/*.html').map((bestand) => ({ bestand, html: readFileSync(bestand, 'utf8') }));
const bestaat = (pad) => pad === '/' || existsSync(`dist${pad}`) || existsSync(`dist${pad}.html`);

test('interne links en afbeeldingen bestaan', () => {
  assert.ok(paginas.length > 0, 'dist is leeg, bouw eerst de site');
  for (const { bestand, html } of paginas) {
    for (const [, url] of html.matchAll(/(?:href|src)="(\/[^"]*)"/g)) {
      assert.ok(bestaat(url.split(/[?#]/)[0]), `${bestand} verwijst naar ${url}`);
    }
  }
});

test('elke pagina heeft een eigen titel en omschrijving en precies één h1', () => {
  for (const deel of [/<title>(.*?)<\/title>/, /name="description" content="(.*?)"/]) {
    const waarden = paginas.map(({ html }) => html.match(deel)?.[1]);
    assert.ok(waarden.every(Boolean));
    assert.equal(new Set(waarden).size, waarden.length);
  }
  for (const { bestand, html } of paginas) assert.equal(html.match(/<h1[\s>]/g)?.length, 1, bestand);
});
