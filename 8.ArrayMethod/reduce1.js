//pareameters -- 1.callback function, 2.initial value of accumulator
// callback function parameters -- 1.accumulator, 2.current item, 3.current index, 4.array
// return value -- accumulator (return type is same as initial value)
//kitne bar call hoga --case1 : inital value diya hai -- call hoga array.length+1 bar
//kitne bar call hoga --case2 : inital value nahi diya hai -- call hoga array.length bar

let arr = [25, 33, 59, 66, 77];

let reducer = arr.reduce((acc, item, index, arr) => {
  console.log(acc);
  return index * 5;
}, "coding");
