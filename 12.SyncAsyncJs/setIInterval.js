// these are browset methods not js

console.log("START");
let id = setInterval(() => {
  console.log("Mid");
}, 1000);

setTimeout(() => {
  clearInterval(id);
}, 100000);
console.log("END");
//set timeutt-->single time output
//set interval-->multiple time output
