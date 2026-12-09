// window.prompt("hello");
let pr1 = new Promise((resolve, rejected) => {
  setTimeout(() => {
    resolve("hello");
  }, 1000);
});
let pr2 = new Promise((resolve, rejected) => {
  setTimeout(() => {
    resolve("world");
  });
}, 5000);
