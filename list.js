let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

displayTasks();

function addTask(){

    let input = document.getElementById("taskInput");

    let task = input.value.trim();

    if(task===""){
        alert("Please enter a task.");
        return;
    }

    tasks.push({
        text:task,
        completed:false
    });

    localStorage.setItem("tasks",JSON.stringify(tasks));

    input.value="";

    displayTasks();
}

function displayTasks(){

    let list=document.getElementById("taskList");

    list.innerHTML="";

    tasks.forEach((task,index)=>{

        let li=document.createElement("li");

        if(task.completed){
            li.classList.add("completed");
        }

        li.innerHTML=`

        <span>${task.text}</span>

        <div class="task-buttons">

        <button class="complete" onclick="toggleTask(${index})">

        <i class="fa-solid fa-check"></i>

        </button>

        <button class="delete" onclick="deleteTask(${index})">

        <i class="fa-solid fa-trash"></i>

        </button>

        </div>

        `;

        list.appendChild(li);

    });

}

function toggleTask(index){

    tasks[index].completed=!tasks[index].completed;

    localStorage.setItem("tasks",JSON.stringify(tasks));

    displayTasks();

}

function deleteTask(index){

    tasks.splice(index,1);

    localStorage.setItem("tasks",JSON.stringify(tasks));

    displayTasks();

}