const addbutton = document.querySelector(".add-btn");
const input = document.querySelector(".input");
const todoList = document.querySelector(".todo-list");
const deletebutton = document.getElementsByClassName("delete");

addbutton.addEventListener("click", (e) => {
  if (input.value.trim() != "") {
    //create todos;
    const div = document.createElement("div");
    div.classList.add("todos");
    div.innerHTML = `
    <div class="sectionA">
      <input type="checkbox" class="checkbox">
      <p>${input.value}</p>
    </div>

    <div class="sectionB">
      <span class="up">↑</span>
      <span class="delete">delete</span>
      <span class="down">↓</span>
    </div>
  `;
    todoList.appendChild(div);
    input.value = "";
  }
});

const checkbox = document.getElementById("checkBox");

checkbox.addEventListener("click", (e) => {
  console.log(e.target.nextElementSibling);

  e.target.nextElementSibling.classList.toggle("checked");
});
