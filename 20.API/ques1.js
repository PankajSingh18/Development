const Apilink = "http://universities.hipolabs.com/search?country=India";
// fetch(api)
//   .then(() => {
//     return res.json();
//   })
//   .then((data) => {
//     return data;
//   })
//   .catch((error) => {
//     return error;
//   });

async function fetchdata() {
  let res = await fetch(
    "http://universities.hipolabs.com/search?country=India",
  );
  let data = await res.json();
  console.log(data);
  data.forEach((item) => {
    console.log(item.name);
  });
}
fetchdata();
