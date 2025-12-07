Array.prototype.myFilter = function (callback) {
  let arr = [];
  this.forEach((i) => {
    if (callback(i)) {
      arr.push(i);
    }
  });
  return arr;
};

const answer = [1, 2, 3, 4, 5, 6, 7, 8].myFilter((i) => {
  return i % 2 === 0;
});

console.log(answer);
