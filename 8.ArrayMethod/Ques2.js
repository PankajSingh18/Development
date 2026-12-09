let arr = [
  { firstName: "Govind", lastName: "Jha", age: 25 },
  { firstName: "Donald", lastName: "Trump", age: 76 },
  { firstName: "Vimpol", lastName: "Xyz", age: 20 },
  { firstName: "Depika", lastName: "Padukone", age: 25 },
];
//map and filter -->both gives array return
//reduce --> it can gives whatever you wnt

// op {25:2,76:1,20:1}

let ans = arr.reduce((acc, item) => {
  if (acc[item.age]) {
    acc[item.age] = acc[item.age] + 1;
  } else {
    acc[item.age] = 1;
  }
  return acc;
}, {});
console.log(ans);
