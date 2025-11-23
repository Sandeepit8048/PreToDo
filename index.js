let todo=[];  
let edittodo =null;
const taskInput = document.getElementById('taskInput');
const addButton = document.getElementById('addButton');
const taskList = document.getElementById('taskList');   
addButton.addEventListener('click', function() {  
    const Text = taskInput.value.trim();  
    if (Text !== '') {
        if (edittodo) {
            todo = todo.map(function(item) {
                if (item.id === edittodo) {
                    return { id: item.id, text: Text };
                }
                return item;
            }
            );
            edittodo = null;
            addButton.textContent = 'Add Task';
        }
        else {
            const newTask = {
                id: Date.now(),
                text:   Text
            };
            todo.push(newTask);
        }
        taskInput.value = '';
        renderTasks();
    }
});

function renderTasks() {
    taskList.innerHTML = '';
    todo.forEach(function(item) {
        const message = document.createElement('message');
        message.textContent = item.text;
        const editButton = document.createElement('button');
        editButton.textContent = 'Update';
        editButton.addEventListener('click', function() {
            taskInput.value = item.text;
            edittodo = item.id;
            addButton.textContent = 'Edit';
        });
        const deleteButton = document.createElement('button');
        deleteButton.textContent = 'Delete';
        deleteButton.addEventListener('click', function() {
            todo = todo.filter(function(task) {
                return task.id !== item.id;
            });
            renderTasks();
        });
        message.appendChild(editButton);
        message.appendChild(deleteButton);
        taskList.appendChild(message);
    });
}

renderTasks();


    