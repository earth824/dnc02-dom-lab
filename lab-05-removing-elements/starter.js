// ─── Lab 05: Removing Elements ────────────────────────────────────────────────

const list = document.getElementById("shopping-list");
const input = document.getElementById("item-input");
const addBtn = document.getElementById("add-btn");
const clearAllBtn = document.getElementById("clear-all-btn");
const filterInput = document.getElementById("filter-input");
const removeKwBtn = document.getElementById("remove-keyword-btn");

// Helper: create an <li> with the given text and a delete button, then append it
function createItem(text) {
  const li = document.createElement("li");
  const span = document.createElement("span");
  span.textContent = text;
  li.appendChild(span);

  // TASK 1: Create a <button> with class "delete-btn" and text "✕".
  //         When clicked, it should remove its parent <li>.
  //         Append the button to li, then append li to the list.
  // TODO: your code here
}

// Wire the Add button to call createItem, then clear + focus the input
addBtn.addEventListener("click", () => {
  const text = input.value.trim();
  if (!text) return;
  createItem(text);
  input.value = "";
  input.focus();
});

// TASK 2: Wire #clear-all-btn to empty the entire list (set list.innerHTML = '')
// TODO: your code here

// TASK 3: Wire #remove-keyword-btn.
//         Read filterInput.value, then remove every <li> whose text contains
//         that keyword (case-insensitive). Clear filterInput afterwards.
// TODO: your code here
