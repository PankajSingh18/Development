//Topic : Object loops for in for of

let student = {
  name: "rahul",
  age: 45,
  class: 10,
};
//key :always in string format

for (let key in student) {
  console.log(key, student[key]);
}
