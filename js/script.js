const taskList = document.getElementById("taskList");
let tasks = [];

function renderTasks() {
  if (tasks.length === 0) {
    taskList.innerHTML = `<tr><td colspan="4" class="no-task">No task found</td></tr>`;
    return;
  }

  taskList.innerHTML = "";
  tasks.forEach((task, index) => {
    taskList.innerHTML += `
      <tr>
        <td>${task.name}</td>
        <td>${task.date || "-"}</td>
        <td>${task.done ? "✅ Done" : "⏳ Pending"}</td>
        <td>
          <button class="action-btn" onclick="toggleStatus(${index})">Toggle</button>
          <button class="action-btn" onclick="deleteTask(${index})">Delete</button>
        </td>
      </tr>
    `;
  });
}

function addTask() {
  const name = document.getElementById("taskInput").value.trim();
  const date = document.getElementById("dateInput").value;

  if (!name) return alert("Please enter a task!");

  tasks.push({ name, date, done: false });
  document.getElementById("taskInput").value = "";
  document.getElementById("dateInput").value = "";
  renderTasks();
}

function toggleStatus(index) {
  tasks[index].done = !tasks[index].done;
  renderTasks();
}

function deleteTask(index) {
  tasks.splice(index, 1);
  renderTasks();
}

function deleteAll() {
  if (confirm("Are you sure you want to delete all tasks?")) {
    tasks = [];
    renderTasks();
  }
}

renderTasks();
