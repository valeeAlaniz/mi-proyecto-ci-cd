
// test/calculadora.test.js
const sumar = require('../src/calculadora');

describe('Pruebas para la calculadora', () => {
  test('debe sumar 1 + 2 para igualar 3', () => {
    expect(sumar(1, 2)).toBe(3);
  });
});