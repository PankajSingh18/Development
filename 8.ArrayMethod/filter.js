let arr = [25, 33, 59, 66, 77];
// Topic : Filter Method
//params ->item index arr
// return : false or true
// real life example : filter
// can chage size but not element unlike map
let filterarr = arr.filter(() => {});
console.log(filterarr);

let x = arr.filter((item, inde, arr) => {
  return true;
});
console.log(x);

let filterEven = arr.filter((item, inde, arr) => {
  if (item % 2 == 0) {
    return true;
  }
});
console.log(filterEven);
