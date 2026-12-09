//Topic : call() , bind() , apply()
// 1call()-->
//

// let person = {
//   name: "Pankaj",
//   age: 22,
//   city: "Agra",
//   printfullname: function () {
//     console.log(this.name + " " + this.age + " " + this.city);
//   },
// };
// person.printfullname();
// //this pint to person object

// let person1 = {
//   name: "Govind",
//   age: 21,
//   city: "patna",
// };
// person.printfullname.call(person1);
// //call() method is used to invoke a function with a specified value of 'this' and arguments.

//---------------------
// let personfullName = function () {
//   console.log(this.firstname + " " + this.lastname );
// };
// let person = {
//   firstname: "Govind",
//   lastname: "jha",
// };
// personfullName.call(person);
// let person1 = {
//   firstname: "Teenaraj",
//   lastname: "sah",
// };

// personfullName.call(person1);
//----------

let personfullName = function (hometown) {
  console.log(this.firstname + " " + this.lastname + " " + hometown);
};

let person = {
  firstname: "Govind",
  lastname: "jha",
};
// personfullName.call(person, "abc");
personfullName.apply(person, ["abc"]);
let person1 = {
  firstname: "Teenaraj",
  lastname: "sah",
};

// personfullName.call(person1, "vrindavan");
personfullName.apply(person1, ["vrindavan"]);
