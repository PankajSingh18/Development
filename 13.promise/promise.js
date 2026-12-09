//Topic :Promise is a JS Object which is used to handle asynchronous operation. It can in 3 states: pending, resolved, rejected.
//states:
//1.pending
//2.resolved
//3.rejected

//resolve("data from promise")-->.then(data)-->when promise is fullfilled(success)
//reject("error from promise")-->.catch(error)-->when promise is rejected(failure)

//representioton of failure or sucess of an asynchronous task there is object called promise

//----------------------------------------------------------------------------------------

// let pr = new Promise((resolve, reject) => {
//   setTimeout(() => {
//     resolve();
//     reject("promise reject ");
//   });
// }, 3000);
// console.log(pr);

let pr = new Promise((resolve, reject) => {
  setTimeout(() => {
    console.log("promise is done");
    resolve("data from promise");
  });
});
console.log("start");
pr.then((data) => {
  console.log(data);
  console.log("inside .then");
});

pr.catch((error) => {
  console.log(error);
  console.log("inside .catch");
});
// pr.finally(() => {
//   console.log("always execute");
// });
console.log("end");
