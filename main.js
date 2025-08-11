let added = document.getElementById("added");
let lists = document.querySelector(".lists");

added.addEventListener("click", () => {
    let new_text = prompt("Add New Task");

    if (new_text) {
        let list = document.createElement("div");
        list.classList.add("list");
        list.innerHTML = `<input type="checkbox">${new_text}<i class="fa-solid fa-pencil"></i>`;
        
        lists.appendChild(list);
    }
});

lists.addEventListener("click",(event) =>{
    if(event.target.tagName ==="I"){event.target.parentElement.remove();
}})


const allBtn = document.getElementById("all");
const doneBtn = document.getElementById("done");
const undoneBtn = document.getElementById("undone");
const tasks = document.querySelectorAll(".list");

const filterTasks = (type) => {
const tasks = document.querySelectorAll(".list");
  tasks.forEach(task => {const checkbox = task.querySelector('input[type="checkbox"]');
    const isChecked = checkbox.checked;
    if (type === "all") {task.style.display = "flex"; 
    } else if (type === "done" && isChecked) {task.style.display = "flex";
    } else if (type === "undone" && !isChecked) {task.style.display = "flex";
    } else {task.style.display = "none";
    }});
};

allBtn.addEventListener("click", () => filterTasks("all"));
doneBtn.addEventListener("click", () => filterTasks("done"));
undoneBtn.addEventListener("click", () => filterTasks("undone"));
