const taskForm = document.querySelector(".task-form");
const taskInput = document.querySelector("#new-task");
const taskDescription = document.querySelector("#task-description");
const taskPriority = document.querySelector("#task-priority");
const toDoList = document.querySelector("#toDoList");
const inProgressList = document.querySelector("#inProgressList");
const doneList = document.querySelector("#doneList");
const toDoCount = document.querySelector("#toDoCount");
const inProgressCount = document.querySelector("#inProgressCount");
const doneCount = document.querySelector("#doneCount");
const filterPriority = document.querySelector("#filter-priority");
const clearCompletedTasks = document.querySelector("#clearCompletedTasks");

const tasks = [];

taskForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const title = taskInput.value;
    const description = taskDescription.value;
    const priority = taskPriority.value;
});

