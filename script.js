const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const todo = document.getElementById("todo");
const done = document.getElementById("done");


addBtn.addEventListener("click", () => {
    const value = input.value.trim();
    if (!value) return;

    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
        <p class="task-text">${value}</p>
        <div class="actions">
            <button class="edit-btn">Edit</button>
            <button class="complete-btn">Complete</button>
            <button class="delete-btn">Delete</button>
        </div>
    `;

    todo.appendChild(card);
    input.value = "";
});

document.addEventListener("click", (e) => {
    const card = e.target.closest(".card");
    if (!card) return;

  
    if (e.target.classList.contains("delete-btn")) {
        card.remove();
    }

    
    if (e.target.classList.contains("edit-btn")) {
        const text = card.querySelector(".task-text");

        if (e.target.innerText === "Edit") {
            text.innerHTML = `<input value="${text.innerText}">`;
            e.target.innerText = "Save";
        } else {
            const newValue = text.querySelector("input").value.trim();
            if (!newValue) return;

            text.innerText = newValue;
            e.target.innerText = "Edit";
        }
    }

   
    if (e.target.classList.contains("complete-btn")) {
        done.appendChild(card);
        e.target.remove();
    }
});

const themeToggle = document.getElementById("themeToggle");


if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
}


themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    const current = document.body.classList.contains("dark") ? "dark" : "light";
    localStorage.setItem("theme", current);
});