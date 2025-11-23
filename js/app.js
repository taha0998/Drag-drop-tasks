const taskContainers = document.querySelectorAll(".task-container");
const tasks = document.querySelectorAll(".task");

tasks.forEach((task) => task.addEventListener("dragstart", dragStart));
taskContainers.forEach((taskContainer) => {
  taskContainer.addEventListener("dragover", dragOver);
  taskContainer.addEventListener("drop", dragDrop);
});

let taskSelected;
function dragStart(task) {
  taskSelected = task.target;
}

function dragOver(e) {
  e.preventDefault();
}
function dragDrop(taskContainer) {
  taskContainer.target.append(taskSelected);
}
