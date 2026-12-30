(function (root) {
  function calcular({ convidados, comida, precoComida, bebida, precoBebida }) {
    const valores = [convidados, comida, precoComida, bebida, precoBebida];
    if (valores.some(valor => !Number.isFinite(valor) || valor < 0 || valor > 100000) || !Number.isInteger(convidados) || convidados < 1) {
      throw new RangeError('Informe valores válidos e pelo menos um convidado.');
    }
    const quantidadeComida = convidados * comida;
    const quantidadeBebida = convidados * bebida;
    const total = quantidadeComida * precoComida + quantidadeBebida * precoBebida;
    return { quantidadeComida, quantidadeBebida, total, porConvidado: total / convidados };
  }
  if (typeof module !== 'undefined' && module.exports) module.exports = { calcular };
  else root.calcularFesta = calcular;
})(globalThis);
