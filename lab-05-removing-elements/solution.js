// ─── Lab 05: Removing Elements — SOLUTION ─────────────────────────────────────

const list = document.getElementById('shopping-list');
const input = document.getElementById('item-input');
const addBtn = document.getElementById('add-btn');
const clearAllBtn = document.getElementById('clear-all-btn');
const filterInput = document.getElementById('filter-input');
const removeKwBtn = document.getElementById('remove-keyword-btn');

function createItem(text) {
  const li = document.createElement('li');
  const span = document.createElement('span');
  span.textContent = text;

  // TASK 1
  const deleteBtn = document.createElement('button');
  deleteBtn.textContent = '✕';
  deleteBtn.className = 'delete-btn';
  deleteBtn.addEventListener('click', () => li.remove());

  li.appendChild(span);
  li.appendChild(deleteBtn);
  list.appendChild(li);
}

addBtn.addEventListener('click', () => {
  const text = input.value.trim();
  if (!text) return;
  createItem(text);
  input.value = '';
  input.focus();
});

// TASK 2
clearAllBtn.addEventListener('click', () => {
  list.innerHTML = '';
});

// TASK 3
removeKwBtn.addEventListener('click', () => {
  const kw = filterInput.value.trim().toLowerCase();
  if (!kw) return;
  const items = list.querySelectorAll('li');
  for (const item of items) {
    if (item.textContent.toLowerCase().includes(kw)) item.remove();
  }
  filterInput.value = '';
});
