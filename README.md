# DOM Lab

A set of 7 hands-on exercises for learning how to manipulate the browser DOM using plain JavaScript — no frameworks, no build tools, just HTML, CSS, and JS.

---

## Prerequisites

Before starting, you should be comfortable with:

- Basic HTML & CSS (elements, classes, IDs)
- JavaScript fundamentals (variables, functions, loops, conditionals)

You will need:

- A modern browser — Chrome, Firefox, or Edge
- A code editor — [VS Code](https://code.visualstudio.com/) is recommended
- No installs or package managers required

---

## Getting Started

**Option A — Clone the repo:**

```bash
git clone <repo-url>
```

Then open `dom-lab/index.html` in your browser.

**Option B — Download & open directly:**

Download the zip, unzip it, and double-click `index.html` — or drag it into your browser.

---

## How Each Lab is Structured

Every lab page follows the same layout:

| Section | What it does |
|---|---|
| **Concept** | Explains the key DOM API with working code examples |
| **Challenge** | A numbered list of tasks to complete |
| **Playground** | A live HTML sandbox — this is what your JS will affect |
| **Hint** | A collapsible nudge if you get stuck |

---

## How to Work Through a Lab

1. **Open the hub** — `index.html` in your browser. Click a lab card to start.
2. **Read the Concept panel** — understand the API before writing any code.
3. **Open `starter.js`** in VS Code — it's inside the lab folder (e.g. `lab-01-selecting-elements/starter.js`).
4. **Write your code** — each task has a `// TODO: your code here` comment showing exactly where to write.
5. **Refresh the browser** to see your changes take effect in the Playground.
6. **Open DevTools** (`F12` → Console) to check `console.log()` output and errors.
7. **Expand the Hint** if you're stuck — it gives a one-line nudge without spoiling the answer.
8. **Click Mark as Complete** when all tasks work — your progress is saved and shown on the hub.

> **Rule:** Only edit `starter.js`. Do not modify `index.html`.

---

## Labs

| # | Topic | What you'll build | Key APIs |
|---|---|---|---|
| 01 | **Selecting Elements** | Find and highlight elements on a page | `querySelector`, `getElementById`, `querySelectorAll`, `classList` |
| 02 | **Modifying Content & Style** | Build a live Profile Card editor | `textContent`, `innerHTML`, `classList.toggle`, `style` |
| 03 | **Events** | Build a Color Mixer with swatches | `addEventListener`, event delegation, `event.target`, `keydown` |
| 04 | **Creating Elements** | Build a dynamic Shopping List | `createElement`, `appendChild`, `prepend` |
| 05 | **Removing Elements** | Add delete & clear-all to the Shopping List | `element.remove()`, `removeChild`, `innerHTML = ''` |
| 06 | **Forms & Input** | Build a Sign-Up form with live validation | `input` event, `submit` event, `preventDefault`, `.value` |
| 07 | **Capstone: Notes App** | Build a full Mini Notes App combining all skills | All of the above + `localStorage` |

---

## Branch Info

This repo has two branches:

```
main      — exercise only
            starter.js files with TODO comments, no answers shown

solution  — full answers
            solution.js files + a "Show Solution" panel in each lab
```

Students work on **`main`**. Switch to `solution` to check answers:

```bash
git checkout solution
```

---

## Tips

- Keep **DevTools open** the whole time (`F12` or `Ctrl+Shift+I`).
- Use `console.log()` liberally — log what you select, not just what you expect.
- If nothing changes when you refresh, check the Console for a red error message first.
- Progress (checkmarks) is stored in `localStorage` — clearing your browser data will reset it.
- Labs build on each other — Lab 05 extends Lab 04, and Lab 07 uses skills from all previous labs.
