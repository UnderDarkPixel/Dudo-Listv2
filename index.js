const taskListUl = document.getElementById('my_list');
const taskInput = document.getElementById('input_data');
const btnAdd = document.getElementById('add_btn');
const clearBtn = document.querySelector("#clearAllBtn");
const TypeInput = document.querySelector(".typeinput")

clearBtn.addEventListener("click", function() {
    taskListUl.innerHTML = "";
});

function getDate() {
    const today = new Date();
    const date_str = today.toLocaleString();
    return date_str;
}

var addTaskFunction = function() {
    let taskText = taskInput.value.trim();
    
    if ( taskText === "" ) {
        alert("Please enter name the task!");
        return;
    }

    let elForTask = document.createElement('li');
    elForTask.classList.add('task-thing');

    elForTask.innerHTML = `
        <div class="task-info-data">
            <span class="task-text">${taskText}</span>
            <span class="task-date">Added: ${getDate()}</span>
            <span class = "type">Type: ${TypeInput.value}</span>
        </div>
        <button class="del-btn">X</button>
    `;

    taskListUl.appendChild(elForTask);

    taskInput.value = '';
    
    const elForDelete = elForTask.querySelector('.del-btn');
    elForDelete.addEventListener('click', deleteThisTask);
};


const deleteThisTask = (e) => {
    let parentEl = e.target.parentNode; 
    
    parentEl.remove();
};

btnAdd.addEventListener('click', addTaskFunction);

taskInput.addEventListener('keypress', () => {
    if (key === 'Enter') {
        addTaskFunction(); 
    }
});

