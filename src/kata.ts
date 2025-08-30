export const listSquared = (m: number, n: number): number[][] => {
  const results: number[][] = [];

  for (let i = m; i <= n; ++i) {
    const squaredDivisorsSum = getValidSquaredDivisorsSum(i);
    if (squaredDivisorsSum > 0) {
      results.push([i, squaredDivisorsSum]);
    }
  }

  return results;
};

const getValidSquaredDivisorsSum = (num: number): number => {
  const divisors: number[] = [];
  for (let i = 1; i <= Math.sqrt(num); ++i) {
    if (divisors.indexOf(i) >= 0) continue;

    if (num % i === 0) {
      divisors.push(i);
      if (i * i !== num) {
        divisors.push(num / i);
      }
    }
  }

  const squaredDivisorsSum = divisors.reduce((acc, val) => acc + val * val);
  if (Number.isInteger(Math.sqrt(squaredDivisorsSum))) {
    return squaredDivisorsSum;
  }

  return -1;
}

