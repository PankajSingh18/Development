const para = document.getElementsByTagName("p");
console.log(para);
console.log(para[0]);

para[0].style.color = "red";
for (let paragraph of para) {
  paragraph.style.color = "red";
  paragraph.style.border = "2px solid black";
  paragraph.style.padding = "20px";
}

const special = document.getElementsByClassName("special");
special[0].style.backgroundColor = "yellow";

const p = document.querySelectorAll("p");
console.log(p);
//----------------------------------------------------//---------------------------
