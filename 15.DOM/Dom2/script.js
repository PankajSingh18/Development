//Topic : parentElement,nextElementSibling,previousElementSibling

const fav = document.querySelector("#fav");
console.log(fav);
fav.previousElementSibling.style.color = "magenta";
fav.nextElementSibling.style.color = "blue";

const ul = fav.parentElement;
ul.parentElement.style.borderBlockColor;
ul.children[3].style.color = "green";
//-------END----------

//Topic :
const para = document.createElement("p");
console.log(para);

para.innerHTML = "Har har mahadev";
para.innerHTML = "<b>Har har mahadev</b>";
const div = document.querySelector("div");
// div.append(para);
div.appendChild(para);
