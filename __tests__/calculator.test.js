const Calculator = require('../src/calculator');

describe('Calculator', () => {
  let calculator;

  beforeEach(() => {
    calculator = new Calculator();
  });

  describe('add', () => {
    test('deve somar dois números positivos corretamente', () => {
      expect(calculator.add(5, 3)).toBe(8);
    });

    test('deve somar números negativos corretamente', () => {
      expect(calculator.add(-5, -3)).toBe(-8);
    });

    test('deve somar zero corretamente', () => {
      expect(calculator.add(5, 0)).toBe(5);
    });
  });

  describe('subtract', () => {
    test('deve subtrair dois números positivos corretamente', () => {
      expect(calculator.subtract(10, 3)).toBe(7);
    });

    test('deve subtrair números negativos corretamente', () => {
      expect(calculator.subtract(-5, -3)).toBe(-2);
    });

    test('deve retornar zero ao subtrair números iguais', () => {
      expect(calculator.subtract(5, 5)).toBe(0);
    });
  });

  describe('multiply', () => {
    test('deve multiplicar dois números positivos corretamente', () => {
      expect(calculator.multiply(5, 3)).toBe(15);
    });

    test('deve multiplicar por zero corretamente', () => {
      expect(calculator.multiply(5, 0)).toBe(0);
    });

    test('deve multiplicar números negativos corretamente', () => {
      expect(calculator.multiply(-5, 3)).toBe(-15);
    });
  });

  describe('divide', () => {
    test('deve dividir dois números positivos corretamente', () => {
      expect(calculator.divide(10, 2)).toBe(5);
    });

    test('deve lançar erro ao dividir por zero', () => {
      expect(() => calculator.divide(10, 0)).toThrow('Divisão por zero não é permitida');
    });

    test('deve dividir números negativos corretamente', () => {
      expect(calculator.divide(-10, 2)).toBe(-5);
    });
  });
});
