Promise.myAll = function (arrPromise) {
  const result = [];
  return new Promise((resolve) => {
    arrPromise.forEach((p) => {
      Promise.resolve(p).then((res) => {
        result.push(res);
        if (result.length === arrPromise.length) {
          resolve(result);
        }
      }).catch((e) => reject(e));
    });
  });
};

const p1 = new Promise((resolve) => {
  setTimeout(() => {
    resolve("P1");
  }, 2000);
});

const p2 = new Promise((resolve) => {
  setTimeout(() => {
    resolve("P2");
  }, 1000);
});

const p3 = new Promise((resolve) => {
  setTimeout(() => {
    resolve("P3");
  }, 3000);
});

Promise.myAll([p1, p2, p3]).then((res) => {
  console.log(res);
});
