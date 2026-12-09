//Topic : Hoisting

// console.log(x);
// var x = 20;
// console.log(x);

//ans :undefined
//20

//reson:js m hum varibale ko use krne ke bad declare kr skte hai ,likin use krne se pehle declare krna best practice hai--> beacuse in js we have 2 phase memory creation phase & execution phase
//jisme memory creation ke dauran varibale ko memory m store kr lia jata hai ,or use undefined value assigned kr di jati hai ,or execution ke time oska real value assign ho jata hai
//isliye upar undefined aaya na ki error

//-------------------------------------------------------

//simple : functions and variables ka decleration top of code
// reason: upar hai
//let and const bhi host hota hai but vo temporal dead zone m chle jatat hai

console.log(y);
let y = 20;
console.log(y);
