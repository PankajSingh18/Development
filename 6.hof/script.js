// Topic: Higher Order Function (HOF)
// HOF: A function that takes another function as an argument or returns a function.
//callback: A function that is passed as an argument to another function.

function fun(a) {
  //calling callback function
  a();
  let x = () => {
    let x = 40;
  };
  //returning x
  return x;
}

let y = () => {};
fun(y);
// y--> callback function
// fun--> higher order function
