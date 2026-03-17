const board = document.querySelector("#task-board");
const addBtn = document.querySelector("#add-btn");

// Helper to add dummy tasks (No logic needed here)
addBtn.addEventListener("click", () => {
    const tasks = ["Fix Bug #404", "Email Boss", "Buy Coffee", "Update CSS"];
    const randomTask = tasks[Math.floor(Math.random() * tasks.length)];
    const card = document.createElement("div");
    card.className = "task-card";
    card.innerHTML = `
        <span>${randomTask}</span>
        <div class="btn-group">
        <button class="btn-done">✅</button>
        <button class="btn-urgent">🔥</button>
        <button class="btn-delete">❌</button>
        </div>
    `;
    board.appendChild(card);
});

    board.addEventListener("click" , (e) =>{
        const card = e.target.closest(".task-card");
        if(!card)
        {
            return;
        }
        if(e.target.classList.contains("btn-delete")){
            card.remove();
        }
        else if(e.target.classList.contains("btn-done"))
        {
            card.classList.toggle("completed");
        }
        else if(e.target.classList.contains("btn-urgent"))
        {
            card.classList.toggle("urgent");
        }
        return;
    });