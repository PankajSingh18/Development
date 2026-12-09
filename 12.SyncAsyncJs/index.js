//javascript synchronous language
console.log("Start");

setTimeout(() => {
  console.log("MID");
}, 0);
//after execution of stack this will print
console.log("End");

// uploadfile();
// compressfile();
// updateprofile();

//imp question
for (var i = 0; i < 5; i++) {
  setTimeout(() => {
    console.log(i);
  }, 1000);
}
//var functional scope-->pointing single i

for (let i = 0; i < 5; i++) {
  setTimeout(() => {
    console.log(i);
  }, 1000);
}
//let block scope

setTimeOut(() => {
  console.log("time out");
});
