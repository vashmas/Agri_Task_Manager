let taskList = document.getElementById("taskList");
let tasks = JSON.parse(localStorage.getItem("agriTasks")) || [];
let currentFilter = "all";

// Render tasks
function renderTasks() {
  taskList.innerHTML = "";
   // Task Counter
  let total = tasks.length;
  let completed = tasks.filter(t => t.completed).length;
  let pending = tasks.filter(t => !t.completed).length;

  document.getElementById("totalTasks").innerText = "Total: " + total;
  document.getElementById("completedTasks").innerText = "Completed: " + completed;
  document.getElementById("pendingTasks").innerText = "Pending: " + pending;

  let filteredTasks = tasks.filter(task => {
    if (currentFilter === "completed") return task.completed === true;
    if (currentFilter === "pending") return task.completed === false;
    return true; // all
  });

  filteredTasks.forEach((task, index) => {
    let li = document.createElement("li");
    li.className = task.completed ? "completed" : "";

    li.innerHTML = `
      <div class="task-info">
        <strong>${task.text}</strong>
        <span class="category">🌾 ${task.category}</span>
      </div>
      <div class="actions">
        <button class="complete" onclick="toggleComplete(${index})">✔</button>
        <button class="edit" onclick="editTask(${index})">✏️</button>
        <button onclick="deleteTask(${index})">❌</button>
      </div>
    `;
    taskList.appendChild(li);
  });
}

// Add task
function addTask() {
  let input = document.getElementById("taskInput");
  let category = document.getElementById("category");

  if (input.value.trim() === "") return alert("Please enter a task!");

  tasks.push({
    text: input.value,
    category: category.value,
    completed: false
  });

  input.value = "";
  saveTasks();
  renderTasks();
}

// Complete / Pending toggle
function toggleComplete(index) {
  tasks[index].completed = !tasks[index].completed;
  saveTasks();
  renderTasks();
}

// Delete task
function deleteTask(index) {
  tasks.splice(index, 1);
  saveTasks();
  renderTasks();
}

// Edit task
function editTask(index) {
  let newText = prompt("Edit task:", tasks[index].text);
  if (newText && newText.trim() !== "") {
    tasks[index].text = newText;
    saveTasks();
    renderTasks();
  }
}

// Filter tasks
function filterTasks(type) {
  currentFilter = type;

  // Active button effect (optional but cool 😎)
  document.querySelectorAll(".filters button").forEach(btn => {
    btn.classList.remove("active");
  });
  event.target.classList.add("active");

  renderTasks();
}

// Save tasks
function saveTasks() {
  localStorage.setItem("agriTasks", JSON.stringify(tasks));
}

// Initial render
renderTasks();
