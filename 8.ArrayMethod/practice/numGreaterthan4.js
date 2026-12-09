let arr = [25, 33, 59, 66, 2, 1];
let ans = arr.filter((item, inndex, arr) => {
  if (item > 4) {
    return true;
  }
});
console.log(ans);
