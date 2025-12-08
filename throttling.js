function throttle(callback) {
  let timer = null;
  return () => {
    if (!timer) {
      timer = setTimeout(() => {
        callback();
        timer = null;
      }, 3000);
    }
  };
}

function throttleSearch() {
  console.log("Search");
}

throttleCall = throttle(throttleSearch);
throttleCall();
throttleCall();
throttleCall();
throttleCall();
throttleCall();
throttleCall();
throttleCall();
setTimeout(() => {
    throttleCall();
}, 5000);