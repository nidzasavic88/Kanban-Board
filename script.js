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
    const id = crypto.randomUUID();

    const taskObject = {
        title,
        description,
        priority,
        id
    };

    tasks.push(taskObject);

    renderTasks(tasks);

    taskForm.reset();
});

function renderTasks(tasks) {
    toDoList.innerHTML = "";
    inProgressList.innerHTML = "";
    doneList.innerHTML = "";

    tasks.forEach((task) => {
        console.log(task);

        const li = document.createElement("li");
        li.classList.add("task-card");
        li.classList.add(`task-${task.priority}`);

        const priorityBadge = document.createElement("span");
        priorityBadge.classList.add("task-priority");
        priorityBadge.classList.add(`priority-${task.priority}`);
        priorityBadge.textContent = task.priority.toUpperCase();

        li.appendChild(priorityBadge);

        const taskTitle = document.createElement("h3");
        taskTitle.classList.add("task-title");
        taskTitle.textContent = task.title;

        const taskDescriptionElement = document.createElement("p");
        taskDescriptionElement.classList.add("task-description");
        taskDescriptionElement.textContent = task.description;

        li.appendChild(taskTitle);
        li.appendChild(taskDescriptionElement);

        toDoList.appendChild(li);

        console.log(toDoList.innerHTML);
    });

}




