// Question 1 : What is the output of the following code?
console.log("start");
console.log(a);
a = 10;
function fun() {
  var money = 10;
  a++;
  console.log(money);
  console.log(a);
}
fun();
console.log(money);
console.log("end");
