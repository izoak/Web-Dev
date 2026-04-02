const form = document.getElementById('todo-form');
const input = document.getElementById('todo-input');
const todoList = document.getElementById('todo-list');

form.addEventListener('submit', (e) => {
    e.preventDefault();

    const taskText = input.value;

 
    const li = document.createElement('li');
    li.innerHTML = `
        <input type="checkbox">
        <span class="todo-text">${taskText}</span>
        <button class="delete-btn">🗑️</button>
    `;


    todoList.appendChild(li);


    input.value = '';

  
    li.querySelector('.delete-btn').addEventListener('click', () => {
        li.remove();
    });
});