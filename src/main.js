const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');

// Функція для додавання нового завдання
function addTask() {
  const taskText = taskInput.value.trim();
  
  // Перевірка, щоб користувач не додавав порожні рядки
  if (taskText === '') {
    alert('Будь ласка, введіть текст завдання!');
    return;
  }

  // Створюємо елемент списку (li)
  const li = document.createElement('li');
  li.className = 'task-item';

  // Створюємо контейнер для тексту завдання всередині списку
  const textSpan = document.createElement('span');
  textSpan.className = 'task-text';
  textSpan.textContent = taskText;

  // Створюємо кнопку видалення завдання
  const deleteBtn = document.createElement('button');
  deleteBtn.className = 'delete-btn';
  deleteBtn.textContent = 'Видалити';

  // Збираємо елемент li докупи
  li.appendChild(textSpan);
  li.appendChild(deleteBtn);

  // ПУНКТ 6 ТЗ: При кліку на текст завдання — воно позначається як виконане (і навпаки)
  textSpan.addEventListener('click', () => {
    li.classList.toggle('completed');
  });

  // ПУНКТ 6 ТЗ: При кліку на кнопку "Видалити" — завдання видаляється зі списку
  deleteBtn.addEventListener('click', () => {
    li.remove();
  });

  // Додаємо готове завдання в кінець нашого списку ul
  taskList.appendChild(li);

  // Очищаємо поле введення та повертаємо на нього фокус
  taskInput.value = '';
  taskInput.focus();
}

// Обробник події для кнопки "Додати"
addTaskBtn.addEventListener('click', addTask);

// Додаткова зручність: додавання завдання при натисканні клавіші Enter
taskInput.addEventListener('keypress', (event) => {
  if (event.key === 'Enter') {
    addTask();
  }
});