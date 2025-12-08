Promise.mySettled = function (arrPromise) {
  return new Promise((resolve) => {
    const result = [];
    let completed = 0;
    arrPromise.forEach((p, i) => {
      Promise.resolve(p)
        .then((res) => {
          result[i] = { status: "fulfilled", value: res };
        })
        .catch((e) => {
          result[i] = { status: "rejected", reason: e };
        })
        .finally(() => {
          completed++;
          if (completed === arrPromise.length) {
            resolve(result);
          }
        });
    });
    if (arrPromise.length === 0) resolve([]);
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

const p3 = new Promise((_,reject) => {
  setTimeout(() => {
    reject("P3");
  }, 3000);
});

Promise.mySettled([p1, p2, p3]).then((res) => {
  console.log(res);
});
