import test from 'node:test';
import assert from 'node:assert/strict';
import { calcularFrete } from './freteCalculator.js';

test('calcula valor base para sul sem adicional de peso', () => {
  const resultado = calcularFrete({ peso: 5, regiao: 'sul', tipoEntrega: 'normal' });

  assert.equal(resultado.total, 10);
  assert.equal(resultado.adicionalPeso, 0);
});

test('calcula valor base para centro-oeste', () => {
  const resultado = calcularFrete({ peso: 4, regiao: 'centro_oeste', tipoEntrega: 'normal' });

  assert.equal(resultado.total, 15);
});

test('calcula adicional de peso acima de 5kg', () => {
  const resultado = calcularFrete({ peso: 8, regiao: 'norte', tipoEntrega: 'normal' });

  assert.equal(resultado.kgExcedente, 3);
  assert.equal(resultado.adicionalPeso, 6);
  assert.equal(resultado.total, 26);
});

test('calcula entrega expressa com 50 por cento sobre o subtotal', () => {
  const resultado = calcularFrete({ peso: 8, regiao: 'sudeste', tipoEntrega: 'expressa' });

  assert.equal(resultado.subtotal, 16);
  assert.equal(resultado.adicionalExpresso, 8);
  assert.equal(resultado.total, 24);
});

test('recusa peso invalido', () => {
  assert.throws(
    () => calcularFrete({ peso: 0, regiao: 'sul', tipoEntrega: 'normal' }),
    /peso maior que zero/
  );
});

test('recusa regiao invalida', () => {
  assert.throws(
    () => calcularFrete({ peso: 1, regiao: 'leste', tipoEntrega: 'normal' }),
    /regiao valida/
  );
});
