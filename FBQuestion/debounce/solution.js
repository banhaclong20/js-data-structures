// 6. implement basic debounce()
// https://bigfrontend.dev/problem/implement-basic-debounce

const debounce = (func, wait) => {
  let timer = null;
  return function (...args) {
    window.clearTimeout(timer);
    timer = window.setTimeout(() => {
      func.call(this, ...args);
    }, wait);
  };
};

// Simple version
const debounce = (func, wait) => {
  let timer = null;
  return (args) => {
    clearTimeout(timer);
    timer = setTimeout(() => func(args), wait);
  };
};
