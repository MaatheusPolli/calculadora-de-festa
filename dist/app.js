const form = document.querySelector('#form');
const result = document.querySelector('#result');
form.addEventListener('input', () => result.classList.remove('show'));
form.addEventListener('submit', event => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  const value = id => document.getElementById(id).valueAsNumber;
  const calculation = calcularFesta({ convidados: value('guests'), comida: value('food'), precoComida: value('foodprice'), bebida: value('drink'), precoBebida: value('drinkprice') });
  const money = number => number.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  const quantity = number => number.toLocaleString('pt-BR', { maximumSignificantDigits: 6 });
  const metrics = document.querySelector('#metrics');
  metrics.replaceChildren();
  for (const [label, value] of [['Comida', `${quantity(calculation.quantidadeComida)} kg`], ['Bebida', `${quantity(calculation.quantidadeBebida)} L`], ['Custo total', money(calculation.total)], ['Por convidado', money(calculation.porConvidado)]]) {
    const card = document.createElement('div'), span = document.createElement('span'), strong = document.createElement('strong');
    card.className = 'metric'; span.textContent = label; strong.textContent = value; card.append(span, strong); metrics.append(card);
  }
  result.classList.add('show');
});
