//Topic :
//__proto__ property
//every object has prototype in javascript
//defination:__proto__ is an object which is prototype of an object
//what is prototype:prototype is an object which is prototype of an object
//---------------------------------------------------------------------
let arr = [1, 2, 3];

console.log(arr);
console.log(arr.__proto__);
console.log(arr.__proto__.__proto__ == Object.prototype);
console.log(arr.__proto__ == Array.prototype);

// //every object has prototype in javascript
// //object
// //|
// //array

// //-------------------------------------------------------------------------

// function fun() {
//   console.log("Hello from fun function");
// }

// console.log(fun.__proto__);
// console.log(fun.__proto__ == Function.prototype);

// //every object has prototype in javascript
// //object
// //|
// //array
// //------------------------------------------------------------------------

// let obj = {
//   a: 10,
//   b: 20,
// };
// console.log(obj.__proto__ == Object.prototype);

// obj.geet();
// //------------------------------------------------------------------------
// function greet() {
//   console.log();
// }

// let obj2 = {
//   a: 10,
//   b: 20,
// };
// console.log(obj2.__proto__ == Object.prototype);

// obj.geet();
//--------------------------
// Array.prototype.myFunction = function () {
//   console.log("Hello from custom function");
// };
///----------------------
// What is the use of Prototype in JavaScript?

// "Prototype in JavaScript is used to achieve inheritance and code reusability. It allows objects to share properties and methods without creating separate copies for every object. It also helps JavaScript implement prototypal inheritance through the prototype chain."
