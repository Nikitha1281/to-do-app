//heading
let heading = document.createElement("h1");
heading.innerText = "Todo App";
document.body.appendChild(heading);
//input box
let input = document.createElement("input");
input.placeholder = "Enter task";
document.body.appendChild(input);
//add button
let addBtn = document.createElement("button");
addBtn.innerText = "Add";
document.body.appendChild(addBtn);
//task list
let ul = document.createElement("ul");
document.body.appendChild(ul);
//task function
addBtn.onclick = function() {
    let task = input.value;

    if (task === "") {
        alert("Please enter a task");
        return;
    }
//list item
    let li = document.createElement("li");
    li.innerText = task;
// Delete button
    let deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Delete";

    deleteBtn.onclick = function() {
        li.remove();
    };

    li.appendChild(deleteBtn);
    ul.appendChild(li);

    input.value = "";
};