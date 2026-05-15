// ─── Lab 07: Capstone — Mini Notes App — SOLUTION ─────────────────────────────

const grid = document.getElementById("notes-grid");
const noteInput = document.getElementById("note-input");
const addBtn = document.getElementById("add-note-btn");
const searchInput = document.getElementById("search-input");
const emptyState = document.getElementById("empty-state");

function saveNotes() {
  const texts = [...grid.querySelectorAll(".note-text")].map(
    (el) => el.textContent,
  );
  localStorage.setItem("dom-lab-notes", JSON.stringify(texts));
}

function updateEmptyState() {
  emptyState.style.display = grid.children.length === 0 ? "block" : "none";
}

function createNoteCard(text) {
  const card = document.createElement("div");
  card.className = "note-card";

  const noteText = document.createElement("div");
  noteText.className = "note-text";
  noteText.contentEditable = "true";
  noteText.textContent = text;
  noteText.addEventListener("blur", saveNotes);

  const footer = document.createElement("div");
  footer.className = "note-footer";

  const deleteBtn = document.createElement("button");
  deleteBtn.className = "note-delete";
  deleteBtn.textContent = "Delete";
  deleteBtn.addEventListener("click", () => {
    card.remove();
    saveNotes();
    updateEmptyState();
  });

  footer.appendChild(deleteBtn);
  card.appendChild(noteText);
  card.appendChild(footer);
  return card;
}

// TASK 1
addBtn.addEventListener("click", () => {
  const text = noteInput.value.trim();
  if (!text) return;
  grid.appendChild(createNoteCard(text));
  noteInput.value = "";
  noteInput.focus();
  saveNotes();
  updateEmptyState();
});

// TASK 4
searchInput.addEventListener("input", () => {
  const term = searchInput.value.toLowerCase();
  for (const card of grid.querySelectorAll(".note-card")) {
    const match = card
      .querySelector(".note-text")
      .textContent.toLowerCase()
      .includes(term);
    card.classList.toggle("hidden", !match);
  }
});

// TASK 5 — load persisted notes on startup
const saved = JSON.parse(localStorage.getItem("dom-lab-notes") || "[]");
for (const text of saved) grid.appendChild(createNoteCard(text));
updateEmptyState();
