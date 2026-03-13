
const taskInput = document.querySelector("#taskInput");
const addBtn = document.querySelector("#addBtn");
const taskList = document.querySelector("#taskList");
const filterBtns = document.querySelectorAll(".filter-btn");


const loadTasks = () => {
  const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  return tasks;
};
const saveTasks = (tasks) => {
  localStorage.setItem("tasks", JSON.stringify(tasks));
};

const renderTasks = (filter = "all") => {
  taskList.innerHTML = "";
  const tasks = loadTasks();

  tasks.filter((task) => {
      if (filter === "completed") return task.completed;
      if (filter === "pending") return !task.completed;
      return true;
    })
    .forEach(({ id, text, completed }) => {
      const li = document.createElement("li");
      li.className = completed ? "task completed" : "task";

      li.innerHTML = `
        <input type="checkbox" ${completed ? "checked" : ""} class="toggle">
        <span class="task-text">${text}</span>
        <button class="edit">Edit</button>
        <button class="delete">Delete</button>
      `;

      li.querySelector(".toggle").addEventListener("change", () => {
        updateTask(id, { completed: !completed });
      });
    

      li.querySelector(".edit").addEventListener("click", () => {
        const span = li.querySelector(".task-text");
        const input = document.createElement("input");
        input.type = "text";
        input.value = text;
        li.replaceChild(input, span);

        input.addEventListener("blur", () => {
          updateTask(id, { text: input.value });
        });
      });

 li.querySelector(".delete").addEventListener("click", () => {
        showConfirmBox(id);
      });

      taskList.appendChild(li);
    });
};


const addTask = () => {
  const text = taskInput.value.trim();
  if (!text) return;

  const tasks = loadTasks();
  const newTask = {
    id: Date.now(),
    text,
    completed: false,
  };

  tasks.push(newTask);
  saveTasks(tasks);
  taskInput.value = "";
  renderTasks();
};


const updateTask = (id, updates) => {
  const tasks = loadTasks();
  const updatedTasks = tasks.map((task) =>
    task.id === id ? { ...task, ...updates } : task
  );
  saveTasks(updatedTasks);
  renderTasks();
};

const deleteTask = (id) => {
  const tasks = loadTasks();
  const updatedTasks = tasks.filter((task) => task.id !== id);
  saveTasks(updatedTasks);
  renderTasks();
};
// Show centered confirmation box
function showConfirmBox(id) {
  // Create overlay
  const overlay = document.createElement("div");
  overlay.className = "overlay";

  // Create confirmation box
  const box = document.createElement("div");
  box.className = "confirm-box";
  box.innerHTML = `
    <p>Are you sure you want to delete this task?</p>
    <button class="yes">Yes</button>
    <button class="no">No</button>
  `;

  overlay.appendChild(box);
  document.body.appendChild(overlay);


  box.querySelector(".yes").addEventListener("click", () => {
    deleteTask(id);
    overlay.remove();
  });


  box.querySelector(".no").addEventListener("click", () => {
    overlay.remove();
  });

  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) overlay.remove();
  });
}

addBtn.addEventListener("click", addTask);
filterBtns.forEach((btn) =>
  btn.addEventListener("click", () => renderTasks(btn.dataset.filter))
);
renderTasks();
