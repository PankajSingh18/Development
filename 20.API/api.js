//Topic: JSON
// JSON is used to store and transport data.
//JSON is a lightweight format for storing and transporting data.
//JSON is "JavaScript Object Notation".
//JSON is a text format that is easy for humans to read and write, and easy for machines to parse and generate.

//API
const API = "https://dogapi.dog/api/v2/breeds";
console.log(API);
//return promise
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
