const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
test('conteudo indexavel e ponto de anuncio seguro', () => {
  const html = fs.readFileSync('dist/index.html', 'utf8');
  const readme = fs.readFileSync('README.md', 'utf8');
  assert.match(html, /<a[^>]+href="#conteudo"[^>]*>Ir para o conteúdo<\/a>/);
  assert.match(html, /<main[^>]+id="conteudo"/);
  assert.match(html, /<script type="application\/ld\+json">/);
  assert.match(html, /<section[^>]+id="perguntas-frequentes"/);
  assert.match(html, /<aside[^>]+id="espaco-publicitario"[^>]+hidden/);
  assert.match(html, /<h2>Publicidade<\/h2>/);
  assert.doesNotMatch(html, /pagead2\.googlesyndication\.com|ca-pub-\d+/);
  assert.match(readme, /Plano → entrega/);
});
