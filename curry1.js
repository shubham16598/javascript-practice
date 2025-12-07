//sum(1)(2)(3)() = 6

function sum(a) {
  let total = a;
  return function sum2(b) {
    if (b) {
      return sum(b + total);
    } else {
      return total;
    }
  };
}

console.log(sum(1)(2)(3)());
