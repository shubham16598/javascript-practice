// [1,2,3,4,5].myMap((i)=>{
//     return i+1;
// })

Array.prototype.myMap = function (callback) {
  let arr = [];
  this.forEach((i) => {
    arr.push(callback(i));
  });
  return arr;
};

const answer = [1, 2, 3, 4, 5].myMap((i) => {
  return i + 1;
});

console.log(answer);
