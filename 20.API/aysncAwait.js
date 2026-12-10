const API = "https://dogapi.dog/api/v2/breeds";

fetch(API)
  .then((response) => {
    return response.json();
  })
  .then((data) => {
    // console.log(data);
    data.data.forEach((breed) => {
      console.log(breed.attributes.name);
    });
  })
  .catch((error) => {
    console.log(error);
  });

async function fetchdata() {
  let res = await fetch(API);
  let data = await res.json;
  console.log(data);
  displayData();
}

function displayData(data) {
  //html m change kr sakte hai
}
