//Topic :this
//global space :refers to global object :Window In browser and empty object In nodejs

// console.log(this);
// function fun() {
//   console.log(this);
// }

("use strict");
console.log(this);
function fun2() {
  console.log(this);
}
fun2();

// ------------------------------------------------------------------------------------//

// //in case of object this ref
// let obj = {
//   name: "pankaj",
//   age: 21,
//   city: "patna",
//   printthis: function printthis() {
//     console.log(this);
//     console.log(this.name);
//     console.log(this.age);
//   },
// };
// obj.printthis();
// //------------------------------------------------------------------------------------//

// //in case of nested objects this ref only refers to that object in which it is defined
// let obj2 = {
//   name: "pankaj",
//   age: 21,
//   city: "patna",
//   address: {
//     city: "patna",
//     printthis: () => {
//       console.log(this);
//       //this point window object in Arrow function
//       console.log(this.name);
//       console.log(this.age);
//       console.log(this.city);
//     },
//   },
// };
// obj2.address.printthis();
// //arrow functions don't have their own this : they refer to the parent object
// //refer to window object
// //obj2 ka this is undefined

// //------------------------------------------------------------------------------------//
