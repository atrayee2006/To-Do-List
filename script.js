const taskInput = document.getElementById("taskInput");
const addButton = document.getElementById("addbutton");
const clearButton = document.getElementById("clearbutton");
const taskList = document.getElementById("taskList");

// Add Task
addButton.addEventListener("click", function() {

    let task = taskInput.value.trim();

    if (task === "") {
        alert("Please enter a task!");
        return;
    }

    let li = document.createElement("li");

    let span = document.createElement("span");
    span.textContent = task;

    // Delete Button
    let deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";

    deleteButton.addEventListener("click", function() {
        li.remove();
    });

    li.appendChild(span);
    li.appendChild(deleteButton);

    taskList.appendChild(li);

    taskInput.value = "";
});

// Clear All
clearButton.addEventListener("click", function() {
    taskList.innerHTML = "";
});