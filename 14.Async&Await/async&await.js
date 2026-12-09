//Topic : Async function
//defination :keyword async is used to define a function as an asynchronous function. An async function always returns a promise.

async function fun() {
  // return "hello";
  let arr = [1, 2, 3, 4, 5];
  return arr;
}
let x = fun();

console.log(x);
//returns Promise { 'hello' } hello rapped in promise
//returns Promise { [ 1, 2, 3, 4, 5 ] } [ 1, 2, 3, 4, 5 ] rapped in promise
