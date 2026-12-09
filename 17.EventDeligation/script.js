//Topic: Event Delegation
//Definition: Event Delegation is a technique used to handle events on multiple elements by attaching a single event listener to a parent element.

//chot sare element ko seperate separate handle krne ke lie ek eventlistner lgao
//usee badiya parent element pr ek eventlistner lga do
//run time pr element lgaoge to event delegation use krna padega
///------------------------------------------------------------------

// const child = document.querySelectorAll(".child");
// for (let ele of child) {
//   ele.addEventListener("click", (e) => {
//     console.log(e.target.innerText);
//   });
// }
const addbtn = document.querySelector("#button");
const container = document.querySelector(".container");
addbtn.addEventListener("click", () => {
  const div = document.createElement("div");
  div.classList.add("child");
  div.innerText = document.querySelectorAll(".child").length + 1;
  div.addEventListener;

  container.appendChild(div);
});

//chot sare element ko seperate separate handle krne ke lie ek eventlistner lgao
//usee badiya parent element pr ek eventlistner lga do
//run time pr element lgaoge to
container.addEventListener("click", (e) => {
  console.log(e.target.innerText);
});
