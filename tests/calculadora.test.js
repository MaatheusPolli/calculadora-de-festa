const { test } = require('node:test');
const assert = require('node:assert/strict');
const { calcular } = require('../dist/calculadora.js');

test('calcula compras e custo por convidado', () => {
  assert.deepEqual(calcular({ convidados: 10, comida: 0.5, precoComida: 20, bebida: 1, precoBebida: 5 }), { quantidadeComida: 5, quantidadeBebida: 10, total: 150, porConvidado: 15 });
});
test('aceita custos e quantidades zerados', () => {
  assert.equal(calcular({ convidados: 1, comida: 0, precoComida: 0, bebida: 0, precoBebida: 0 }).total, 0);
});
test('rejeita convidados inválidos e valores não finitos ou negativos', () => {
  const base = { convidados: 1, comida: 1, precoComida: 1, bebida: 1, precoBebida: 1 };
  for (const alteracao of [{ convidados: 0 }, { convidados: 1.5 }, { comida: -1 }, { bebida: Infinity }, { precoComida: NaN }]) assert.throws(() => calcular({ ...base, ...alteracao }), RangeError);
});
