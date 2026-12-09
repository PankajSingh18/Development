//Topic 3 :Array concat and spread operator && for of loop

let arr1 = [13, 45, 5, 67];
let arr2 = [43, 54];
let a = arr1.concat(arr2);
console.log(a);
//es6 freature

let arr = [...arr1, "hello", ...arr2];
console.log(arr);
//find index
console.log(arr.indexOf(5));

// for (let i = 0; i < arr.length; i++) {
//   console.log(arr[i]);
// }
for (let item of arr) {
  console.log(item);
}
