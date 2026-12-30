const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

test('artefatos locais referenciados existem e dados estruturados são JSON válido', () => {
  const html = fs.readFileSync('dist/index.html', 'utf8');
  for (const [, asset] of html.matchAll(/<(?:script|link)[^>]+(?:src|href)="(\.[^"#?]+)"/g)) {
    assert.ok(fs.existsSync(path.join('dist', asset)), `Recurso ausente: ${asset}`);
  }
  for (const [, json] of html.matchAll(/<script\s+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
    assert.doesNotThrow(() => JSON.parse(json), 'JSON-LD inválido');
  }
  const ids = [...html.matchAll(/\bid="([^"\s]+)"/g)].map(match => match[1]);
  assert.equal(new Set(ids).size, ids.length, 'IDs duplicados prejudicam navegação e seleção de elementos');
});
