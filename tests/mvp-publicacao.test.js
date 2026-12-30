const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
test('pagina oferece orientacao especifica e resumo para busca', () => {
  const html = fs.readFileSync('dist/index.html', 'utf8');
  assert.match(html, /<meta name="description"/);
  assert.ok(html.includes("Planeje sem desperdício"));
  assert.match(html, /<footer/);
  
});

test('politica de privacidade do MVP esta acessivel', () => {
  const html = fs.readFileSync('dist/index.html', 'utf8');
  const privacy = fs.readFileSync('dist/privacidade.html', 'utf8');
  assert.match(html, /href="\.\/privacidade\.html"/);
  assert.match(privacy, /<h1>Privacidade<\/h1>/);
  assert.match(privacy, /hospedagem/i);
});
