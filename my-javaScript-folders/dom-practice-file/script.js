// Selecting and changin text

const main_title = document.getElementById("main-title");
main_title.textContent = "Welcome Coder 💖"

// event listener
const btn = document.querySelector("#power-btn")

btn.addEventListener("click", function(){
   const status = document.getElementById("status");
    status.textContent = "System Online"
});

// toggle turn


const togglebtn = document.querySelector("#toggleBtn");
 togglebtn.addEventListener("click", function(){
    const para = document.querySelector("#systemStatus");

    if(para.textContent === "System online"){
       para.textContent = "System offline"
       togglebtn.textContent = "Turn on"
    } else if(para.textContent === "System offline"){
        para.textContent = "System online"
        togglebtn.textContent = "Turn off"
    };
 })


 // Reading user input

 const input = document.querySelector("#greet-btn");
 input.addEventListener("click", function(){
    const user = document.querySelector("#username-input");
    if(user.value === ""){
        document.getElementById("greeting-output").innerText = `Please enter your name..`;
    } else{
        
        document.getElementById("greeting-output").innerText = `Hi ${user.value}`
        user.value = "" 
    }
 })

// intractive task tracker or mini to do list creatwer

const addBtn = document.querySelector("#add-task-btn");
const taskList = document.querySelector("#task-list");
const taskInput = document.querySelector("#task");

addBtn.addEventListener("click", function(){
    if(taskInput.value.trim() === ""){
        return;
    }

    const li = document.createElement("li");
    li.textContent = taskInput.value;

    li.addEventListener("click", function(){
        li.classList.toggle("completed");

    });

    const deleteBtn = document.createElement("button");

    deleteBtn.textContent = "Delete";
    deleteBtn.addEventListener("click", function(event){
      event.stopPropagation();

      li.remove();
    });

    li.appendChild(deleteBtn);
    taskList.appendChild(li);
    taskInput.value = "";
});



