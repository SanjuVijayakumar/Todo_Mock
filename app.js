let tasks = [];
const form = document.getElementById('todo-form');
const todoInput = document.getElementById('todoInput');
const todoList = document.getElementById('todo-list');
const submitBtn = document.getElementById('submitBtn');

submitBtn.addEventListener("click", (e)=> {
    e.preventDefault();

    const taskName = todoInput.value.trim();

    if (taskName === "") {
        alert("Please enter a task.");
        return;
    }

    tasks.push({ name: taskName, completed: false });
    
    todoInput.value = "";
    displayTasks();
});

function displayTasks() {
    todoList.innerHTML = "";
    tasks.forEach((task, index) => {

        // card
        const li = document.createElement("li");
        li.className = "bg-white p-4 rounded shadow mb-3 flex justify-between items-center";
        
        // Task Name

        const taskText = document.createElement("span");
        taskText.textContent = task.name;
        taskText.classList.add("task-name");

        if(task.completed) {
            taskText.classList.add("line-through");
        }

        // Button Group
        const buttonGroup = document.createElement("div");
        buttonGroup.className="flex gap-2";

        // Edit Button
        const editBtn = document.createElement("button");
        editBtn.innerText = "Edit"; 
        editBtn.className = "bg-blue-500 text-white px-2 py-1 rounded";
        editBtn.addEventListener("click", () => {
            const updatedTask = prompt("Edit Task", task.name);

            if (updatedTask !== null && updatedTask.trim() !== "") {
                tasks[index].name = updatedTask.trim();
                displayTasks();
            }
        });

        // Delete Button
        const deleteBtn = document.createElement("button");
        deleteBtn.innerText = "Delete"; 
        deleteBtn.className = "bg-red-500 text-white px-2 py-1 rounded";
        deleteBtn.addEventListener("click", () => {
            tasks.splice(index, 1);
            displayTasks();
        });

        buttonGroup.appendChild(editBtn);
        buttonGroup.appendChild(deleteBtn);

        li.appendChild(taskText);
        li.appendChild(buttonGroup);
        todoList.appendChild(li);
        }
    );
}