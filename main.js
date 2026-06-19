import './style.css'

const taskInput = document.getElementById('taskInput');
const addButton = document.getElementById('addButton');
const taskList = document.getElementById('taskList');

function addTask() {
  const taskText = taskInput.value.trim();
  
  // Перевірка на порожнє поле введення
  if (taskText === '') return;

  // Створення елемента списку
  const li = document.createElement('li');
  li.className = 'task-item';

  // Створення тексту завдання
  const span = document.createElement('span');
  span.textContent = taskText;

  // Створення кнопки видалення
  const deleteBtn = document.createElement('button');
  deleteBtn.className = 'delete-btn';
  deleteBtn.textContent = 'Видалити';

  // Додавання елементів всередину li
  li.appendChild(span);
  li.appendChild(deleteBtn);

  // Взаємодія: викреслювання при кліку на текст завдання
  span.addEventListener('click', () => {
    li.classList.toggle('completed');
  });

  // Взаємодія: видалення завдання при кліку на кнопку
  deleteBtn.addEventListener('click', () => {
    li.remove();
  });

  // Додавання нового завдання до загального списку
  taskList.appendChild(li);

  // Очищення інпуту
  taskInput.value = '';
  taskInput.focus();
}

// Подія кліку на кнопку "Додати"
addButton.addEventListener('click', addTask);

// Додавання завдання при натисканні клавіші Enter
taskInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    addTask();
  }
});