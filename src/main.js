import { calcularFrete, formatarMoeda, REGIOES, TIPOS_ENTREGA } from './freteCalculator.js';

const form = document.querySelector('[data-form]');
const pesoInput = document.querySelector('[data-peso]');
const regiaoSelect = document.querySelector('[data-regiao]');
const entregaRadios = document.querySelectorAll('[name="tipoEntrega"]');
const resultado = document.querySelector('[data-resultado]');
const detalheBase = document.querySelector('[data-detalhe-base]');
const detalhePeso = document.querySelector('[data-detalhe-peso]');
const detalheExpresso = document.querySelector('[data-detalhe-expresso]');
const detalheTotal = document.querySelector('[data-detalhe-total]');
const cenario = document.querySelector('[data-cenario]');
const erro = document.querySelector('[data-erro]');

function preencherRegioes() {
  Object.entries(REGIOES).forEach(([value, { label }]) => {
    const option = document.createElement('option');
    option.value = value;
    option.textContent = label;
    regiaoSelect.append(option);
  });
}

function getTipoEntregaSelecionado() {
  return [...entregaRadios].find((radio) => radio.checked)?.value;
}

function atualizarTela(event) {
  event?.preventDefault();
  erro.textContent = '';
  erro.hidden = true;

  try {
    const calculo = calcularFrete({
      peso: pesoInput.value,
      regiao: regiaoSelect.value,
      tipoEntrega: getTipoEntregaSelecionado()
    });

    const regiao = REGIOES[calculo.regiao].label;
    const entrega = TIPOS_ENTREGA[calculo.tipoEntrega].label;

    resultado.textContent = formatarMoeda(calculo.total);
    detalheBase.textContent = formatarMoeda(calculo.valorBase);
    detalhePeso.textContent = `${formatarMoeda(calculo.adicionalPeso)} (${calculo.kgExcedente.toFixed(1)} kg excedente)`;
    detalheExpresso.textContent = formatarMoeda(calculo.adicionalExpresso);
    detalheTotal.textContent = formatarMoeda(calculo.total);
    cenario.textContent = `${calculo.peso.toFixed(1)} kg para ${regiao}, entrega ${entrega.toLowerCase()}`;
  } catch (error) {
    erro.textContent = error.message;
    erro.hidden = false;
    resultado.textContent = 'R$ 0,00';
    detalheBase.textContent = 'R$ 0,00';
    detalhePeso.textContent = 'R$ 0,00';
    detalheExpresso.textContent = 'R$ 0,00';
    detalheTotal.textContent = 'R$ 0,00';
    cenario.textContent = 'Preencha os dados para simular o frete';
  }
}

preencherRegioes();
form.addEventListener('submit', atualizarTela);
form.addEventListener('input', atualizarTela);
atualizarTela();
