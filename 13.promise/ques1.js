console.log("Start");
setTimeout(() => {
  console.log("A");
});
let pr = Promise.resolve("B");
pr.then((x) => {
  console.log(x);
});
console.log("End");

//Q. If a Promise is already resolved, does its .then() execute immediately?

// Answer: "No. Even if a Promise is already resolved, its .then() callback is executed asynchronously as a microtask. JavaScript first completes all synchronous code, then executes microtasks, and afterward processes timer callbacks.";
