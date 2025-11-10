/**
 * Funções utilitárias para o projeto
 */

/**
 * Verifica se um número é par
 * @param {number} num - Número a ser verificado
 * @returns {boolean} true se for par, false caso contrário
 */
function isEven(num) {
  return num % 2 === 0;
}

/**
 * Verifica se um número é primo
 * @param {number} num - Número a ser verificado
 * @returns {boolean} true se for primo, false caso contrário
 */
function isPrime(num) {
  if (num <= 1) return false;
  if (num <= 3) return true;
  
  if (num % 2 === 0 || num % 3 === 0) return false;
  
  for (let i = 5; i * i <= num; i += 6) {
    if (num % i === 0 || num % (i + 2) === 0) return false;
  }
  
  return true;
}

/**
 * Retorna o fatorial de um número
 * @param {number} n - Número para calcular o fatorial
 * @returns {number} Fatorial do número
 */
function factorial(n) {
  if (n < 0) throw new Error('Fatorial não definido para números negativos');
  if (n === 0 || n === 1) return 1;
  return n * factorial(n - 1);
}

module.exports = {
  isEven,
  isPrime,
  factorial
};
