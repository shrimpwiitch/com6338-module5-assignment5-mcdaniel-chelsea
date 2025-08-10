const form = document.getElementById('add-todo');
const input = form.querySelector('input');
const toDoList = document.getElementById('todo-list');

form.addEventListener('submit', function (event) {
    event.preventDefault();

    const text = input.value.trim();
    if (text === '') return;

    const li = document.createElement('li');
    const btn = document.createElement('button');
    btn.textContent = text;

    btn.addEventListener('click', function () {
        if (btn.style.textDecoration === 'line-through') {
            li.remove();
        } else {
            btn.style.textDecoration = 'line-through';
        }
    });

    li.appendChild(btn);
    toDoList.appendChild(li);

    input.value = '';
});