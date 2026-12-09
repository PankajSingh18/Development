//Topic: Reduce Array Method
// reduceMethod(callback,InitialValue)
//return value ko store krta hai accumulator
//

let arr = [25, 33, 59, 66, 77];

let reducer = arr.reduce((item, index, arr) => {});

console.log(reducer);

let reducer2 = arr.reduce((acc, item, index, arr) => {
  console.log(item, index, index);
});
// ek elemt chode ke iterate
let reducer3 = arr.reduce((acc, item, index, arr) => {
  console.log(acc);
});
console.log(reducer3);

let reducer4 = arr.reduce((acc, item, index, arr) => {
  console.log(acc);
  return "hello";
});
console.log(reducer4);

let sum = arr.reduce((acc, item) => {
  return acc + item;
}, 0);
console.log(sum);
