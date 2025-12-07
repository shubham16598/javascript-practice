//sum(1)(2)(3) = 6

function sum(a) {
  let total = a;
  function sum2(b) {
    if (b) {
      total = total + b;
      return sum(total);
    } else {
      return total;
    }
  };
  sum2.valueOf = () => total;
  sum2.toString = () => total;
  return sum2;
}

console.log(`${sum(1)(2)(3)}`);
