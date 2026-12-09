// Topic : Spread Operator and Rest parameter syntax
//defination:Rest parameters allow a function to accept an indefinite number of arguments.
//benifit:Spread syntax allows you to expand an iterable (like an array) or object into its individual elements or properties.
// spread operator
let arr1 = [1, 2, 3, 4];
let arr2 = [...arr1, 3, 7];
console.log(arr2);
//------------------------------------------------------------------------------------//
let arr3 = [9, 9, 8];
let arr4 = [2, 2, 2];
let merge = [...arr3, ...arr4];
console.log(merge);
//------------------------------------------------------------------------------------//
let user = {
  name: "Pankaj",
  age: 22,
  city: "Agra",
};
let user2 = {
  name: "Govind",
  age: 21,
  city: "patna",
};
//------------------------------------------------------------------------------------//

let newObj = {
  ...user,
  ...user2,
};
console.log(newObj);
//rest parameter syntax

fun(1, 3, 4, 5, 6, 8, 9);
function fun(...nums) {
  console.log(nums);
}
//rest parameter is last parameter
function fun(a, ...nums) {
  console.log(a);
  console.log(nums);
}

fun(1, 3, 4, 5, 6, 8, 9);
