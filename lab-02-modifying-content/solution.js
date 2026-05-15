// ─── Lab 02: Modifying Content & Style — SOLUTION ─────────────────────────────

// TASK 1
document.getElementById('profile-name').textContent = 'Ada Lovelace';

// TASK 2
document.getElementById('profile-bio').innerHTML =
  'Pioneered <strong>computer programming</strong> in the 1840s.';

// TASK 3
document.getElementById('btn-dark').addEventListener('click', () => {
  document.querySelector('.profile-card').classList.toggle('dark-mode');
});

// TASK 4
document.getElementById('btn-color').addEventListener('click', () => {
  document.getElementById('avatar').style.background = '#f59e0b';
});
