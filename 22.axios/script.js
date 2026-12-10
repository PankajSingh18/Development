// fetch("https://dogapi.dog/api/v2/breeds")
//   .then((res) => {
//     return res.json();
//   })
//   .then((data) => {
//     console.log(data);
//   });

//using axios
async function fetchData() {
  //
  const data = await axios.get("https://dogapi.dog/api/v2/breeds");
  console.log(data);
}
