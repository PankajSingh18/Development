//Topic : Promise.resolve() and Promise.reject()

let pr = new Promise((resolve, reject) => {
  resolve("promise resolved data");
});

console.log(pr);
// resolved promise
let x = Promise.resolve("promise resolve data");
console.log(x);

//rejected promise
let y = Promise.reject("something went wrong");
console.log(y);
