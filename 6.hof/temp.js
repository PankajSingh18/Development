function outer() {
  let money = 50;
  let p;
  function inner() {
    var a = 10;

    console.log(money);
    console.log(a);
  }
  return inner;
}
// var x = outer;
// console.log(x);

var x = outer();
console.log(x);
//Line 12 (var x = outer();) ne inner function ko x mein save kar diya — aur inner apne saath outer ka money = 50 yaad rakh kar (closure mein) le aaya.

// Line 14 (x();) ka matlab hai inner() ko chalao. Jab inner() chalta hai, toh lines 4, 5, 6 ek-ek karke execute hoti hain:
x();
//p is not in closure
