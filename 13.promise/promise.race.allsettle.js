//Topic : multiple promises
//1.promise.race(): IT RETURN THE FIRST PROMISE
//2.promise.all(): IT RETURN ALL PROMISE
//3.promise.allSettled(): IT RETURN ALL PROMISE
//4.promise.any(): IT RETURN ALL PROMISE

let pr1 = new Promise((resolve, rejected) => {
  setTimeout(() => {
    resolve("hello");
  }, 1000);
});
let pr2 = new Promise((resolve, rejected) => {
  setTimeout(() => {
    resolve("world");
  });
}, 5000);
//------------------------------------------------------------------
//solution:---jo bhi phele return hoga reject ya resolved

//Promise.race([pr1, pr2])
//   .then((data) => {
//     console.log(data);
//   })
//   .catch((error) => {
//     console.log(error);
//   });

//---------------------------------------------------------------
// solution: All promise fullfilled hone par return hoga or all rejected

// // allSettled: RETURN PROMSISE
// Promise.allSettled([pr1, pr2])
//   .then((data) => {
//     console.log(data);
//   })
//   .catch((error) => {
//     console.log(error);
//   });

//------------------------------------------------------------------
// solution:  Reject ko ignore krega or fullfilled ko return krega

// Promise.any([pr1, pr2])
//   .then(() => {
//     console.log(data);
//   })
//   .catch((error) => {
//     console.log(error);
//   });
//------------------------------------------------------------------
let pr3 = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve("coding");
  });
});
Promise.all([pr1, pr2, pr3])
  .then((data) => {
    console.log(data);
  })
  .catch((error) => {
    console.log(error);
  });
