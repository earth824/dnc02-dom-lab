// ─── Lab 06: Forms & Input ────────────────────────────────────────────────────

const form = document.getElementById("signup-form");
const nameInput = document.getElementById("name-input");
const nameCount = document.getElementById("name-count");
const emailInput = document.getElementById("email-input");
const emailHint = document.getElementById("email-hint");
const passwordInput = document.getElementById("password-input");
const passwordHint = document.getElementById("password-hint");
const successBanner = document.getElementById("success-banner");

// TASK 1: Add an 'input' listener to nameInput.
//         Update nameCount to show "<length> / 30 characters" on every keystroke.
// TODO: your code here

// TASK 2: Add an 'input' listener to emailInput.
//         If the value does NOT contain "@":
//           - add class "error" to emailInput, remove "valid"
//           - set emailHint.textContent to an error message
//           - set emailHint.className to "field-hint error"
//         If it DOES contain "@":
//           - add class "valid", remove "error"
//           - show a success message in emailHint
// TODO: your code here

// TASK 3: Add an 'input' listener to passwordInput.
//         If length < 8: show error styling/message
//         If length >= 8: show success styling/message ("Strong password!")
// TODO: your code here

// TASK 4: Add a 'submit' listener to the form.
//         Call e.preventDefault().
//         Check that name is non-empty, email is valid, password is valid.
//         If all ok: show successBanner, reset the form, and clear hint text.
//         If not: leave the errors visible so the user can fix them.
// TODO: your code here
