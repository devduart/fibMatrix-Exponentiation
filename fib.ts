type Mat2x2 = readonly [readonly [bigint, bigint], readonly [bigint, bigint]];

const ID: Mat2x2 = [[1n, 0n], [0n, 1n]];
const BASE: Mat2x2 = [[1n, 1n], [1n, 0n]];

const mult = (
  [[a, b], [c, d]]: Mat2x2, 
  [[e, f], [g, h]]: Mat2x2
): Mat2x2 => [
  [a * e + b * g, a * f + b * h],
  [c * e + d * g, c * f + d * h]
];

const pow = (m: Mat2x2, n: bigint): Mat2x2 =>
  n === 0n ? ID
  : n % 2n === 0n ? pow(mult(m, m), n / 2n)
  : mult(m, pow(m, n - 1n));

const fib = (n: number | bigint): bigint => 
  pow(BASE, BigInt(n))[0][1];

console.log(`F(10) = ${fib(10)}`);
console.log(`F(100) = ${fib(100)}`); 