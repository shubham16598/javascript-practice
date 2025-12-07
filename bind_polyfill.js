function name(age) {
  console.log(this.name, age);
}

const obj = {
  name: "Shubham",
};

Object.prototype.myBind = function (obj, ...args) {
  obj.myFunction = this;
  return () => {
    obj.myFunction(...args);
    delete obj.myFunction;
  };
};

const myBind = name.myBind(obj, 20);
myBind();
