console.log("Start");
setTimeout(() => {
  console.log("A");
});
let pr = Promise.resolve("B");
pr.then((x) => {
  console.log(x);
});
console.log("End");
