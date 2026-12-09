let x = new Date();
console.log(x);

let y = new Date().getTime();
console.log(y);

let a = new Date().getTime();
let b = x + 1000;
while (new Date().getTime() < y) {
  console.log("hello");
}
