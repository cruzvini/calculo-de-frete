export const REGIOES = {
  sul: { label: 'Sul', valorBase: 10 },
  sudeste: { label: 'Sudeste', valorBase: 10 },
  centro_oeste: { label: 'Centro-Oeste', valorBase: 15 },
  norte: { label: 'Norte', valorBase: 20 },
  nordeste: { label: 'Nordeste', valorBase: 20 }
};

export const TIPOS_ENTREGA = {
  normal: { label: 'Normal', multiplicador: 1 },
  expressa: { label: 'Expressa', multiplicador: 1.5 }
};

export function calcularFrete({ peso, regiao, tipoEntrega }) {
  const pesoNumerico = Number(peso);
  const dadosRegiao = REGIOES[regiao];
  const dadosEntrega = TIPOS_ENTREGA[tipoEntrega];

  if (!Number.isFinite(pesoNumerico) || pesoNumerico <= 0) {
    throw new Error('Informe um peso maior que zero.');
  }

  if (!dadosRegiao) {
    throw new Error('Informe uma regiao valida.');
  }

  if (!dadosEntrega) {
    throw new Error('Informe um tipo de entrega valido.');
  }

  const valorBase = dadosRegiao.valorBase;
  const kgExcedente = Math.max(0, pesoNumerico - 5);
  const adicionalPeso = kgExcedente * 2;
  const subtotal = valorBase + adicionalPeso;
  const adicionalExpresso = tipoEntrega === 'expressa' ? subtotal * 0.5 : 0;
  const total = subtotal + adicionalExpresso;

  return {
    peso: pesoNumerico,
    regiao,
    tipoEntrega,
    valorBase,
    kgExcedente,
    adicionalPeso,
    subtotal,
    adicionalExpresso,
    total
  };
}

export function formatarMoeda(valor) {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  }).format(valor);
}
