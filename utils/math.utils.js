exports.fibonacci = (n) => {
  if (n === 0) return [];
  const arr = [0, 1];
  for (let i = 2; i < n; i++) {
    arr.push(arr[i - 1] + arr[i - 2]);
  }
  return arr.slice(0, n);
};

const isPrime = (num) => {
  if (num < 2) return false;
  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) return false;
  }
  return true;
};

exports.filterPrimes = (arr) => arr.filter(isPrime);

const gcd = (a, b) => {
  a = Math.abs(a);
  b = Math.abs(b);
  return b === 0 ? a : gcd(b, a % b);
};

exports.calculateHCF = (arr) => arr.reduce((a, b) => gcd(a, b));

exports.calculateLCM = (arr) =>
  arr.reduce((a, b) => (a * b) / gcd(a, b));
