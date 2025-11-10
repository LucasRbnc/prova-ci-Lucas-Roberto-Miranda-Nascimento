function isEven(num) {
  return num % 2 === 0;
}

function isPrime(num) {
  if (num <= 1) return false;
  if (num <= 3) return true;
  
  if (num % 2 === 0 || num % 3 === 0) return false;
  
  for (let i = 5; i * i <= num; i += 6) {
    if (num % i === 0 || num % (i + 2) === 0) return false;
  }
  
  return true;
}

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
