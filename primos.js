function isPrime(num) {
  if (num < 2) {
    return false;
  }
  if (num == 2) {
    return true;
  }

  for (let i = num - 1; i > 1; i = i - 1) {
    if (num % i == 0) {
      return false;
    }
  }
  return true;
}

for (let index = 1; index < 101; index++) {
    if (isPrime(index)) {
        console.log(index);
    }
}
