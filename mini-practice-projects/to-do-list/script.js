function addTask(){
    let input = document.getElementById("taskInput");
    let text = input.value.trim();
    if(text === ""){
        alert("Please enter your task")
        return;
    }

    createTaskCard(text, "todo-list");
    input.value = "";
};

function createTaskCard(text, targetListId){
    let card = document.createElement("div");
    card.className = "task-card";

    if(targetListId === "working-list") card.style.borderLeft = "2px solid #3498db";
    if(targetListId === "done-list") card.style.borderLeft = "2px solid #2ecc71";

    let moveBtn = "";
    if(targetListId === "todo-list"){
        moveBtn = `<button class="btn-move" onclick="moveTask(this, working-list)">➡️</button>`
    } else if(targetListId === "working-list"){
        moveBtn = `<button class="btn-move">⬅️</button>
        <button class="btn-move">➡️</button>
        `

    } else if(targetListId === done-list){
        buttonsHTML = `<button class="btn-move" onclick="moveTask(this, 'working-list')">⬅️ Working</button>`;
    }


}

