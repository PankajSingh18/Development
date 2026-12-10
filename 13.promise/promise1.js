function kalmilneayega(res) {
  let pr = new Promise((resolve, rejected) => {
    setTimeout(() => {
      if (res) {
        resolve("to m party dunga");
      } else {
        rejected("nai khiyau re");
      }
    });
  }, 50000);

  return pr;
}

console.log("Start");
let x = kalmilneayega(true)
  .then((data) => {
    console.log(data);
  })
  .catch((err) => {
    console.log(err);
  });
console.log(x);
console.log("end");
