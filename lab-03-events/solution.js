// ─── Lab 03: Events — SOLUTION ────────────────────────────────────────────────

const container = document.getElementById("swatch-container");
const preview = document.getElementById("preview-box");
const tooltip = document.getElementById("tooltip");

// TASK 1 — delegated click
container.addEventListener("click", (e) => {
  if (!e.target.classList.contains("swatch")) return;
  preview.style.background = e.target.dataset.color;
  preview.textContent = "";
});

// TASK 2 — delegated mouseover
container.addEventListener("mouseover", (e) => {
  if (!e.target.classList.contains("swatch")) return;
  tooltip.textContent = e.target.dataset.color;
});

// TASK 3 — keyboard reset
document.addEventListener("keydown", (e) => {
  if (e.key !== "r") return;
  preview.style.background = "white";
  preview.textContent = "Click a color swatch below";
  tooltip.textContent = "Hover a swatch to see its hex code";
});
