//Topic : Array Method find
//Purpose : find first element which satisfy the condition

let students = [
  {
    name: "rahul",
    marks: 75,
    city: "Noida",
  },
  {
    name: "ajay",
    marks: 64,
    city: "Delhi",
  },
  {
    name: "teena",
    marks: 56,
    city: "Pune",
  },
];

// students.find((item) => {
//   console.log(item);
// });
let x = students.find((item) => {
  return item.name == "rahul";
});
console.log(x);
