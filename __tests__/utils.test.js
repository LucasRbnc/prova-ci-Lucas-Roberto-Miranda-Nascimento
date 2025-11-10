const { isEven, isPrime, factorial } = require('../src/utils');

describe('Utils', () => {
  describe('isEven', () => {
    test('deve retornar true para números pares', () => {
      expect(isEven(2)).toBe(true);
      expect(isEven(4)).toBe(true);
      expect(isEven(100)).toBe(true);
    });

    test('deve retornar false para números ímpares', () => {
      expect(isEven(1)).toBe(false);
      expect(isEven(3)).toBe(false);
      expect(isEven(99)).toBe(false);
    });

    test('deve retornar true para zero', () => {
      expect(isEven(0)).toBe(true);
    });

    test('deve funcionar com números negativos', () => {
      expect(isEven(-2)).toBe(true);
      expect(isEven(-3)).toBe(false);
    });
  });

  describe('isPrime', () => {
    test('deve retornar true para números primos', () => {
      expect(isPrime(2)).toBe(true);
      expect(isPrime(3)).toBe(true);
      expect(isPrime(5)).toBe(true);
      expect(isPrime(7)).toBe(true);
      expect(isPrime(11)).toBe(true);
    });

    test('deve retornar false para números não primos', () => {
      expect(isPrime(1)).toBe(false);
      expect(isPrime(4)).toBe(false);
      expect(isPrime(6)).toBe(false);
      expect(isPrime(9)).toBe(false);
    });

    test('deve retornar false para números negativos', () => {
      expect(isPrime(-5)).toBe(false);
    });
  });

  describe('factorial', () => {
    test('deve calcular fatorial de números positivos', () => {
      expect(factorial(0)).toBe(1);
      expect(factorial(1)).toBe(1);
      expect(factorial(5)).toBe(120);
      expect(factorial(6)).toBe(720);
    });

    test('deve lançar erro para números negativos', () => {
      expect(() => factorial(-1)).toThrow('Fatorial não definido para números negativos');
    });
  });
});
