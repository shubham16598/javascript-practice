function name(age) {
  console.log(this.name, age);
}

const obj = {
  name: "Shubham",
};

Object.prototype.myCall = function (obj, ...args) {
  // Can use symtom to assign unique key, so it doesn't override
  // const fnSymbol = Symbol();
  // obj[fnSymbol] = this;
  // const result = obj[fnSymbol](...(args || []));
  // delete obj[fnSymbol];
  obj.myFunction = this;
  obj.myFunction(...args);
  delete obj.myFunction;
};

name.myCall(obj, 20);
