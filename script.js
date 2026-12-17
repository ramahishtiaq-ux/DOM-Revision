
let taskInput = document.getElementById("taskInput");
let addBtn = document.getElementById("addBtn");
let taskList = document.getElementById("taskList");
let count = document.getElementById("count");
let clearBtn = document.getElementById("clearBtn");
addBtn.addEventListener("click", function() {
    let taskValue = taskInput.value.trim();
    if (taskValue === "") {
        alert("Please Enter a Task");
    }
    else {
        let li = document.createElement("li");
        let span = document.createElement("span");
        span.textContent = taskValue;
        span.addEventListener("click", function() {
            span.classList.toggle("completed");
        });
        let deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.classList.add("deleteBtn");
        deleteBtn.addEventListener("click", function() {
            li.remove();
            updateCount();
        });
        li.appendChild(span);
        li.appendChild(deleteBtn);
        taskList.appendChild(li);
        taskInput.value = "";
        updateCount();
    }
});
function updateCount() {
    let total = taskList.children.length;
    count.textContent = "Total Tasks: " + total;
}
clearBtn.addEventListener("click", function() {
    taskList.innerHTML = "";
    updateCount();
});
