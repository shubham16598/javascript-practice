Array.prototype.myReduce = function (callback, initialValue) {
  let startIdx = 0;
  let accumulated = initialValue;
  if (accumulated === undefined) {
    accumulated = this[0];
    startIdx = 1;
  }
  for (let i = startIdx; i < this.length; i++) {
    accumulated = callback(accumulated, this[i]);
  }
  return accumulated;
};

const result = [1, 2, 3, 4].myReduce((acc, curr) => acc + curr, 0);
console.log(result); 

const result2 = [1, 2, 3, 4, [5,6,7]].myReduce((acc, curr) => acc.concat(curr), []);
console.log(result2); 