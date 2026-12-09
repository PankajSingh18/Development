//Question1:-----
//promise ka hai yeh

console.log("Start");
setTimeout(() => {
  let pr = Promise.resolve("A");
  console.log("hello");
  pr.then((data) => {
    console.log(data);
  });
}, 5000);

setTimeout(() => {
  let pr = Promise.resolve("B");
  console.log("world");
  pr.then((data) => {
    console.log(data);
  });
}, 0);

let x = Promise.resolve("C");
x.then((data) => {
  console.log(data);
});

console.log("End");

//Explanation:----

//start print
//time out vgra -->callback queue m chlejayega
//x promise --> micro queue m chla jayega
//end print hoga
//fr C print hoga jo hi microqueue m tha

//callback queue m b timeout and a timeout
// btimeout chalega usme
//1.pr promise resolve or  world print hoga
//2.B print hoga

//callback queue m a timeout
// a timeout chalega usme
//1.pr promise resolved  or  hello print hoga
//2.A print hoga
