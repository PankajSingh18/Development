//Topic 6 : String creation with quotes " ' ` and litral and replace and split

let str = "this is class we are 'learning' web dev ";
console.log(str);
let str1 = '"hello" ji';
console.log(str1);

//back tick string
let str2 = `this is "class" we 'are' learning web dev`;
console.log(str2);
let money = 50;

//string literal
let temp = `i have ${money} of money`;
console.log(temp);

var st = "This is my class learning dev";
console.log(st);
let x = st.replace("my", "we");
console.log(x);

let y = st.split(" ");
console.log(y);
let filename = "abc.jpeg";

let s = filename.split(".")[0] + ".zip";
console.log(s);
