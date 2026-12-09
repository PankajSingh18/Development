// 2 bind() --> Returns a new function that, when called, has the 'this' keyword set to the provided value, and the arguments prepended to the arguments provided to the function.

let personfullName = function (hometown) {
  console.log(this.firstname + " " + this.lastname + " " + hometown);
};

let person = {
  firstname: "Govind",
  lastname: "jha",
};
personfullName.call(person, "abc");

let person1 = {
  firstname: "Teenaraj",
  lastname: "sah",
};

let x = personfullName.call(person1, "vrindavan");
console.log(x);
x();
