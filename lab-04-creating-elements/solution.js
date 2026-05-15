// ─── Lab 04: Creating Elements — SOLUTION ─────────────────────────────────────

const list = document.getElementById('shopping-list');
const input = document.getElementById('item-input');
const btn = document.getElementById('add-btn');

// TASK 1
const milkItem = document.createElement('li');
milkItem.textContent = '🥛 Milk';
list.appendChild(milkItem);

// TASK 4
const pinned = document.createElement('li');
pinned.textContent = '📌 Always buy eggs';
pinned.classList.add('pinned');
list.prepend(pinned);

// TASKS 2 & 3
btn.addEventListener('click', () => {
  const text = input.value.trim();
  if (!text) return;

  const li = document.createElement('li');
  li.textContent = text;
  list.appendChild(li);

  input.value = '';
  input.focus();
});
