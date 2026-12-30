const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const { calcular } = require('../dist/calculadora.js');

test('exibe pequenas quantidades e oculta resultados quando os dados mudam', () => {
  const listeners = {}, classes = new Set(), values = { guests: 1, food: 0.0001, foodprice: 10, drink: 0, drinkprice: 1 };
  const form = { reportValidity: () => true, addEventListener: (name, fn) => { listeners[name] = fn; } };
  const result = { classList: { add: value => classes.add(value), remove: value => classes.delete(value) } };
  const metrics = { children: [], replaceChildren() { this.children = []; }, append(item) { this.children.push(item); } };
  const document = { querySelector: id => ({ '#form': form, '#result': result, '#metrics': metrics })[id], getElementById: id => ({ valueAsNumber: values[id] }), createElement: () => ({ children: [], append(...items) { this.children.push(...items); } }) };
  vm.runInNewContext(fs.readFileSync('dist/app.js', 'utf8'), { document, calcularFesta: calcular });
  listeners.submit({ preventDefault() {} });
  assert.equal(metrics.children[0].children[1].textContent, '0,0001 kg');
  assert.ok(classes.has('show'));
  listeners.input();
  assert.equal(classes.has('show'), false);
});
