// Topic : Object Destructuring & Array Destructuring
//defination: Destructuring assignment is a JavaScript expression that makes it possible to unpack values from arrays, or properties from objects, into distinct variables.
//benifit: Code conciseness & More readable code

let obj = {
  name: "raj",
  age: 21,
  city: "delhi",
  email: "singh@gmail.com",
};
// let name = obj.name;
// let age = obj.age;
//------------------------------------------------------------------------------------//
let { name, age } = obj;
console.log("namse:", name, "age:", age);
//------------------------------------------------------------------------------------//
let arr = [3, 2, 4, 6, 6];
let [a, b, c, d] = arr;
console.log("a:", a, "b:", b, "c:", c, "d:", d);
