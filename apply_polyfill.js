function name(age, age2) {
  console.log(this.name, age);
  console.log(this.name, age2);
}

const obj = {
  name: "Shubham",
};

Object.prototype.myApply = function (obj, args) {
  //Can use symtom to assign unique key, so it doesn't override
  obj.myFunction = this;
  obj.myFunction(...args);
  delete obj.myFunction;
};

name.myApply(obj, [20, 21]);

