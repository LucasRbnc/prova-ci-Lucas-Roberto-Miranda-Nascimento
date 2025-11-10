const Calculator = require('./calculator');
const { isEven, isPrime, factorial } = require('./utils');

console.log('=== Demonstração do Projeto ===\n');

// Demonstração da calculadora
const calc = new Calculator();
console.log('Calculadora:');
console.log(`10 + 5 = ${calc.add(10, 5)}`);
console.log(`10 - 5 = ${calc.subtract(10, 5)}`);
console.log(`10 * 5 = ${calc.multiply(10, 5)}`);
console.log(`10 / 5 = ${calc.divide(10, 5)}`);

console.log('\nFunções Utilitárias:');
console.log(`4 é par? ${isEven(4)}`);
console.log(`7 é primo? ${isPrime(7)}`);
console.log(`5! = ${factorial(5)}`);

console.log('\n=== Projeto configurado com sucesso! ===');
