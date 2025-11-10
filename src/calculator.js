/**
 * Calculadora simples para demonstração de testes unitários
 */
class Calculator {
  /**
   * Soma dois números
   * @param {number} a - Primeiro número
   * @param {number} b - Segundo número
   * @returns {number} Resultado da soma
   */
  add(a, b) {
    return a + b;
  }

  /**
   * Subtrai dois números
   * @param {number} a - Primeiro número
   * @param {number} b - Segundo número
   * @returns {number} Resultado da subtração
   */
  subtract(a, b) {
    return a - b;
  }

  /**
   * Multiplica dois números
   * @param {number} a - Primeiro número
   * @param {number} b - Segundo número
   * @returns {number} Resultado da multiplicação
   */
  multiply(a, b) {
    return a * b;
  }

  /**
   * Divide dois números
   * @param {number} a - Numerador
   * @param {number} b - Denominador
   * @returns {number} Resultado da divisão
   * @throws {Error} Se o denominador for zero
   */
  divide(a, b) {
    if (b === 0) {
      throw new Error('Divisão por zero não é permitida');
    }
    return a / b;
  }
}

module.exports = Calculator;
