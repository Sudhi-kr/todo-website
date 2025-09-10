import { API } from "./config.js";

//const API = `http://${window.location.hostname}:5001/api/taskRoutes`;
//const API = API;

const els = {
  input: document.getElementById("taskInput"),
  start: document.getElementById("startTime"),
  end: document.getElementById("endTime"),
  addBtn: document.getElementById("addBtn"),
  list: document.getElementById("taskList"),
};

// Load tasks on page load
window.addEventListener("DOMContentLoaded", loadTasks);

// Add task
els.addBtn.addEventListener("click", addTask);
els.input.addEventListener("keydown", (e) => {
  if (e.key === "Enter") addTask();
});

async function loadTasks() {
  try {
    const res = await fetch(API);
    console.log("Response status:", res.status);
    const data = await res.json();
    console.log("Data from backend:", data);

    els.list.innerHTML = "";
    data.forEach((task) => renderTask(task));
  } catch (err) {
    console.error("Error loading tasks:", err);
  }
}

async function addTask() {
  const title = els.input.value.trim();
  const startTime = els.start.value;
  const endTime = els.end.value;
  if (!title) return;
  try {
    const res = await fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title,startTime,endTime }),
    });
    const task = await res.json();
    renderTask(task, false);
    els.input.value = "";
    els.start.value = "";
    els.end.value = "";
  } catch (err) {
    console.error(err);
    alert("Failed to add task.");
  }
}

function renderTask(task, prepend = false) {
  const li = document.createElement("li");
  if (task.completed) li.classList.add("completed");

  const span = document.createElement("span");
  span.className = "text";
  span.textContent = `${task.title}`;

  const time = document.createElement("small");
  time.className = "time";
  time.textContent = `⏰ ${task.startTime || "--:--"} - ${task.endTime || "--:--"}`;

  const actions = document.createElement("div");
  actions.className = "actions";

  const toggleBtn = document.createElement("button");
  toggleBtn.className = "btn toggle";
  toggleBtn.textContent = task.completed ? "Uncomplete" : "Complete";
  toggleBtn.addEventListener("click", async (e) => {
    e.stopPropagation();
    try {
      const res = await fetch(`${API}/${task._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ completed: !task.completed }),
      });
      const updated = await res.json();
      task = updated;
      li.classList.toggle("completed", updated.completed);
      toggleBtn.textContent = updated.completed ? "Uncomplete" : "Complete";
    } catch (err) {
      console.error(err);
      alert("Failed to update task.");
    }
  });

  const delBtn = document.createElement("button");
  delBtn.className = "btn delete";
  delBtn.textContent = "Delete";
  delBtn.addEventListener("click", async (e) => {
    e.stopPropagation();
    console.log("Delete clicked",task._id);
    if (!confirm("Delete this task?")) return;
    try {
      const res=await fetch(`${API}/${task._id}`, { method: "DELETE" });
      if (!res.ok) {
      const errorData = await res.json();
      console.error("Delete failed:", errorData);
      alert("Failed to delete task: " + (errorData.error || res.statusText));
      return;
    }
      li.remove();
      console.log("Task deleted successfully");
    } catch (err) {
      console.error("Delete failed:",errorData);
      alert("Failed to delete task.");
    }
  });

  actions.append(toggleBtn, delBtn);
  li.append(span, time, actions);
/*  li.append(span, time, actions);*/

  if (prepend) els.list.prepend(li);
  else els.list.append(li);
}

