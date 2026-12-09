// Topic 9 question Execution context
//2 phase :memory phase and code execution phase

console.log("Start");
let a = 10;
function outer() {
  var p = 11;
  a++;
  function inner() {
    var a = 25;
    a++;
    p++;
    console.log(a);
    console.log(p);
    function innermost() {
      let x = "hello";
      console.log(a);
      console.log(x);
    }
    innermost();
    console.log("namaste");
  }
  inner();
  console.log(y);
  let y = 10;
}
outer();
console.log("End");
