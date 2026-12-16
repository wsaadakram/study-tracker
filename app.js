import { addTask, toggleTask, removeTask, percentDone } from './tasks.js';

const $ = id => document.getElementById(id);
let tasks = [];
try { tasks = JSON.parse(localStorage.getItem('tasks')) || []; } catch {}

function update(next) {
  tasks = next;
  try { localStorage.setItem('tasks', JSON.stringify(tasks)); } catch {}
  render();
}

function render() {
  const done = tasks.filter(t => t.done).length;
  $('summary').textContent = tasks.length
    ? `${done} of ${tasks.length} tasks done`
    : 'No tasks yet. Add your first one below.';
  $('progress').value = percentDone(tasks);
  $('list').replaceChildren(...tasks.map(task => {
    const li = document.createElement('li');
    li.className = task.done ? 'done' : '';
    const box = document.createElement('input');
    box.type = 'checkbox';
    box.checked = task.done;
    box.setAttribute('aria-label', `Mark "${task.title}" done`);
    box.onchange = () => update(toggleTask(tasks, task.id));
    const span = document.createElement('span');
    span.textContent = task.title;
    const del = document.createElement('button');
    del.textContent = 'Delete';
    del.onclick = () => update(removeTask(tasks, task.id));
    li.append(box, span, del);
    return li;
  }));
}

$('form').onsubmit = e => {
  e.preventDefault();
  update(addTask(tasks, $('input').value));
  $('input').value = '';
};
render();
