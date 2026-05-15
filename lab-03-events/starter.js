// ─── Lab 03: Events ───────────────────────────────────────────────────────────

// Grab the elements you will need
const container = document.getElementById("swatch-container");
const preview = document.getElementById("preview-box");
const tooltip = document.getElementById("tooltip");

// TASK 1: Add a single 'click' listener on #swatch-container (event delegation).
//         When a .swatch is clicked, set preview's background to e.target.dataset.color
//         and clear preview's textContent.
// TODO: your code here

// TASK 2: Add a 'mouseover' listener on #swatch-container (still delegated).
//         When hovering a .swatch, show its data-color value in #tooltip.
// TODO: your code here

// TASK 3: Add a 'keydown' listener on document.
//         When the user presses the "r" key, reset the preview background to "white"
//         and restore the original placeholder text in both preview and tooltip.
// TODO: your code here
