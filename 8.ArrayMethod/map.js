// Topic : Map() Method
// params ->item index arr
// return : same length array
//real life example : shoping cart 10% discount
//------------------------------------------------

let arr = [25, 33, 59, 66, 77];

let a = arr.map(() => {});
//return arr with undefined
let x = arr.map(() => {
  //executed arr length times
  console.log("hello");
});

let b = arr.map((item, index, arr) => {
  // console.log(item, index, arr);
  return "jello";
});
console.log(b);

let c = arr.map((item, index, arr) => {
  // console.log(item, index, arr);
  return index * 5;
});
console.log(c);
