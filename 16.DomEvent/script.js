const head = document.getElementById("head");
function changeText() {
  console.log("Clicked");
  head.style.border = "2px solid red";
}

// add.EventListener("click",abc);
const para = document.querySelector("#para");
para.addEventListener("copy", () => {
  console.log("cicked");
  window.alert("cheating krta hai");
});
const btn = document.querySelector("#btn");
const inpt = document.querySelector("#inpt");
btn.addEventListener("click", (e) => {
  console.log(e);
  console.log(inpt.value);
});
const div = document.querySelector("div");
div.addEventListener("mouseenter", (e) => {
  console.log("enter");
  console.log(e.target);
});
