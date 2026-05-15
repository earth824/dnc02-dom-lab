// ─── Lab 07: Capstone — Mini Notes App ────────────────────────────────────────
// This is your final challenge. Build each feature step by step.

const grid = document.getElementById("notes-grid");
const noteInput = document.getElementById("note-input");
const addBtn = document.getElementById("add-note-btn");
const searchInput = document.getElementById("search-input");
const emptyState = document.getElementById("empty-state");

// Helper: show/hide the empty-state message based on how many cards exist
function updateEmptyState() {
  // TODO: if grid has no children, show emptyState; otherwise hide it
}

// Helper: build and return a complete .note-card element for the given text.
// The card must include:
//   - a div.note-text with contentEditable="true"
//   - a delete button that removes the card when clicked
// TASK 1 & 2 live inside this function.
function createNoteCard(text) {
  // TODO: your code here
}

// TASK 1: Wire #add-note-btn.
//         On click, call createNoteCard, append to grid, clear input, focus it,
//         then call updateEmptyState (and saveNotes if you do Task 5).
// TODO: your code here

// TASK 4: Wire #search-input 'input' event.
//         For each .note-card in the grid, toggle class "hidden" based on whether
//         the note text includes the search term (case-insensitive).
// TODO: your code here

// TASK 5 (stretch): Persist notes to localStorage.
//   saveNotes() — collect all .note-text textContent values → JSON → localStorage
//   On page load, read from localStorage and recreate cards with createNoteCard.
// TODO: your code here
