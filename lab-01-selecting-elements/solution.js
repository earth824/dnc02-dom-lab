// ─── Lab 01: Selecting Elements — SOLUTION ────────────────────────────────────

// TASK 1
const title = document.getElementById('hero-title');
title.style.color = 'royalblue';

// TASK 2
const cards = document.querySelectorAll('.card');
console.log('Card count:', cards.length);

// TASK 3
const firstPara = document.querySelector('.content p');
firstPara.style.textDecoration = 'underline';

// TASK 4
const buttons = document.querySelectorAll('button');
for (const btn of buttons) {
  btn.classList.add('selected');
}
