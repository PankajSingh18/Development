let pr = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve("promise resolved");
  }, 5000);
});
// function fetchdata() {
//   pr.then((data) => {
//     console.log(data);
//   }).catch((error) => {
//     console.log("error");
//   });
// }
// fetchdata();

async function fetchdata() {
  let data = await pr;
  console.log(data);
}
fetchdata();
//Or
pr.then((data = {}));
