import { MONTHLY_API } from "./config.js";

//const MONTHLY_API = `http://${window.location.hostname}:5001/api/monthly-todos`;
//const MONTHLY_API = MONTHLY_API;

const els = {
  input: document.getElementById("monthlyInput"),
  start: document.getElementById("monthlyStartTime"),
  end: document.getElementById("monthlyEndTime"),
  addBtn: document.getElementById("monthlyAddBtn"),
  list: document.getElementById("monthlyTaskList"),
};

// Load tasks on page load
window.addEventListener("DOMContentLoaded", loadMonthlyTasks);

// Attach event listener for Add button
els.addBtn.addEventListener("click", addMonthlyTask);

async function loadMonthlyTasks() {
  try {
    const res = await fetch(MONTHLY_API);
    console.log("Response status:", res.status);
    const data = await res.json();
    els.list.innerHTML = "";
    data.forEach((task, index) => renderMonthlyTask(task,index + 1));
  } catch (err) {
    console.error("Error loading monthly tasks:", err);
  }
}

async function addMonthlyTask() {
  const title = els.input.value.trim();
  //const startTime = els.start.value.trim();
  //const endTime = els.end.value.trim();

  if (!title) return alert("Enter a task!");

  try {
    const res = await fetch(MONTHLY_API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title }),
    });
    if (!res.ok) {
      throw new Error(`HTTP error! status: ${res.status}`);
    }

    const task = await res.json();
    renderMonthlyTask(task);

    els.input.value = "";
    //els.start.value = "";
    //els.end.value = "";
  } catch (err) {
    console.error("Failed to add monthly task:", err);
    alert("Failed to add monthly task.");
  }
}

function renderMonthlyTask(task) {
  const li = document.createElement("li");
  if (task.completed) li.classList.add("completed");

  const index = els.list.children.length + 1;
  const span = document.createElement("span");
  span.textContent = `${index}. ${task.title}`;

  const actions = document.createElement("div");
  actions.className = "actions";

  const delBtn = document.createElement("button");
  delBtn.textContent = "Delete";
  delBtn.addEventListener("click", async () => {
    try {
      await fetch(`${MONTHLY_API}/${task._id}`, { method: "DELETE" });
      li.remove();
    } catch (err) {
      console.error("Failed to delete task:", err);
    }
  });

  actions.append(delBtn);
  li.append(span, actions);
  function renderMonthlyTask(task, index) {
  const li = document.createElement("li");
  li.textContent = `${index ? index + ". " : ""}${task.title}`;
  els.list.appendChild(li);
}

  //if (prepend) els.list.prepend(li); 
     els.list.append(li);
}
function renumberTasks() {
  [...els.list.children].forEach((li, idx) => {
    const span = li.querySelector("span");
    span.textContent = `${idx + 1}. ${span.textContent.replace(/^\d+\.\s/, "")}`;
  });
}