let pr = Promise.resolve("kuchbhi");
console.log("start");
async function fetchdata() {
  console.log("hello");
  let data = await pr;
  console.log("world");
  console.log(data);
  console.log("console after promise");
}
fetchdata();
console.log("end");
