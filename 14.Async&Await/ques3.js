// Question 8:
// (async function () {
//   await Promise.resolve();
//   console.log(1);
// })();
// console.log(2);

// Question 30:
let obj = {
  name: "John",
  getName: function () {
    return this.name;
  },
};

let getName = obj.getName;
console.log(getName());
