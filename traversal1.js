// Create <li> with Edit/Delete buttons
function addtodo(text) {
    const li = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = text;
    li.appendChild(span);

    // Edit button
    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.onclick = function() {
        document.getElementById("taskInput").value = span.textContent;
        sessionStorage.setItem("editingTask", span.textContent); // current editing task
    };

    // Delete button
    const delBtn = document.createElement("button");
    delBtn.textContent = "Delete";
    delBtn.onclick = function() {
        li.remove();
        saveTasks();
        sessionStorage.removeItem("editingTask");
    };

    li.appendChild(editBtn);
    li.appendChild(delBtn);

    document.getElementById("todolist").appendChild(li);
}

// Add task from input
function addtask() {
    const input = document.getElementById("taskInput");
    const task = input.value;
    if(task === "") return;

    const editingTask = sessionStorage.getItem("editingTask");

    if(editingTask) {
        // Update the task being edited
        const spans = document.querySelectorAll("#todolist span");
        spans.forEach(span => {
            if(span.textContent === editingTask) {
                span.textContent = task;
            }
        });
        sessionStorage.removeItem("editingTask");
    } else {
        // Add new task
        addtodo(task);
    }

    input.value = "";
    saveTasks();
}

// Save all tasks to LocalStorage
function saveTasks() {
    const spans = document.querySelectorAll("#todolist span");
    const tasks = [];
    spans.forEach(span => tasks.push(span.textContent));
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Load tasks from LocalStorage on page load
function loadTasks() {
    const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.forEach(task => addtodo(task));
}

// Run once when page loads
loadTasks();
