// ─── Lab 06: Forms & Input — SOLUTION ─────────────────────────────────────────

const form = document.getElementById('signup-form');
const nameInput = document.getElementById('name-input');
const nameCount = document.getElementById('name-count');
const emailInput = document.getElementById('email-input');
const emailHint = document.getElementById('email-hint');
const passwordInput = document.getElementById('password-input');
const passwordHint = document.getElementById('password-hint');
const successBanner = document.getElementById('success-banner');

// TASK 1
nameInput.addEventListener('input', () => {
  nameCount.textContent = nameInput.value.length + ' / 30 characters';
});

// TASK 2
emailInput.addEventListener('input', () => {
  if (!emailInput.value.includes('@')) {
    emailInput.classList.add('error');
    emailInput.classList.remove('valid');
    emailHint.textContent = 'Please enter a valid email address.';
    emailHint.className = 'field-hint error';
  } else {
    emailInput.classList.remove('error');
    emailInput.classList.add('valid');
    emailHint.textContent = 'Looks good!';
    emailHint.className = 'field-hint valid';
  }
});

// TASK 3
passwordInput.addEventListener('input', () => {
  if (passwordInput.value.length < 8) {
    passwordInput.classList.add('error');
    passwordInput.classList.remove('valid');
    passwordHint.textContent = 'Password must be at least 8 characters.';
    passwordHint.className = 'field-hint error';
  } else {
    passwordInput.classList.remove('error');
    passwordInput.classList.add('valid');
    passwordHint.textContent = 'Strong password!';
    passwordHint.className = 'field-hint valid';
  }
});

// TASK 4
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const emailOk = emailInput.classList.contains('valid');
  const passwordOk = passwordInput.classList.contains('valid');
  const nameOk = nameInput.value.trim().length > 0;

  if (emailOk && passwordOk && nameOk) {
    successBanner.style.display = 'block';
    form.reset();
    nameCount.textContent = '0 / 30 characters';
    emailHint.textContent = '';
    emailHint.className = 'field-hint';
    passwordHint.textContent = '';
    passwordHint.className = 'field-hint';
    emailInput.className = '';
    passwordInput.className = '';
  }
});
