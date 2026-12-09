// Topic : Closure
// closure: A function that remembers the variables from its parent scope even after the parent function has returned.
var a = 20;
var x = 50;

function outer() {
  var x = 40;
  function inner() {
    var a = 30;
    console.log(a);
    x++;
    console.log(x);
  }
  return inner;
}

var p = outer();
//ans
//p--> inner();
//inner call

p();
//purane closure ke x ko change krega
p();

var x = outer();
//naya closure  hoga
x();

//ans
//1.30
//2.41
//3.30
//4.42
//5.30
//6.41
