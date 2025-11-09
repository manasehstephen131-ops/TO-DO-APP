
// const taskField = document.getElementById("task");
// const addTaskBtn = document.getElementById("add-task-btn");
// const taskList = document.getElementById("task-list");
// let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// function saveToLocalStorage() {
//   localStorage.setItem("tasks", JSON.stringify(tasks));
// }

// function addTask() {
//   let task = taskField.value.trim();
//   if (task !== "") {
//     tasks.push(task);
//     saveToLocalStorage();
//     taskField.value = "";
//     displayTask();
//   }
// }

// function removeTask(index) {
//   tasks.splice(index, 1);
//   saveToLocalStorage();
//   displayTask();
// }

// function displayTask() {
//   taskList.innerHTML = "";

//   for (let i = 0; i < tasks.length; i++) {
//     const li = document.createElement("li");
//     li.textContent = tasks[i];

//     const removeBtn = document.createElement("button");
//     removeBtn.textContent = "Remove";

//     removeBtn.addEventListener("click", function () {
//       removeTask(i);
//     });

//     li.appendChild(removeBtn);
//     taskList.appendChild(li);
//   }
// }

// displayTask();
// addTaskBtn.addEventListener("click", addTask);




const taskField = document.getElementById("task");
const addTaskBtn = document.getElementById("add-task-btn");
const taskList = document.getElementById("task-list");
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveToLocalStorage() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask() {
  let taskText = taskField.value.trim();
  if (taskText !== "") {
    tasks.push({ text: taskText, marked: false });
    saveToLocalStorage();
    taskField.value = "";
    displayTask();
  }
}

function toggleLine(index) {
  tasks[index].marked = !tasks[index].marked;
  saveToLocalStorage();
  displayTask();
}

function removeTask(index) {
  tasks.splice(index, 1);
  saveToLocalStorage();
  displayTask();
}

function displayTask() {
  taskList.innerHTML = "";

  for (let i = 0; i < tasks.length; i++) {
    const li = document.createElement("li");
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = tasks[i].marked;

    const span = document.createElement("span");
    span.textContent = tasks[i].text;
    span.style.textDecoration = tasks[i].marked ? "line-through" : "none";

    const removeBtn = document.createElement("button");
    removeBtn.textContent = "Remove";

    checkbox.addEventListener("change", function () {
      toggleLine(i);
    });

    removeBtn.addEventListener("click", function () {
      removeTask(i);
    });

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(removeBtn);
    taskList.appendChild(li);
  }
}

displayTask();
addTaskBtn.addEventListener("click", addTask);
