# 💖 Compatibility Tester

A fun, interactive web app built with **HTML**, **CSS**, and **JavaScript** that calculates a compatibility percentage between two names. This was my **first time working with HTML Forms and DOM manipulation**, and I learned a lot along the way! 🚀

---

## 🛠️ Technologies Used
* **HTML5** – Form structure, labels, and text inputs (`#boy` and `#girl`)
* **CSS3** – Styling and layout
* **JavaScript (ES6)** – Form submission handling, input reading, math logic, and dynamic DOM updates

---

## 🧠 What I Learned (Form, DOM & Math Concepts)
* **Selecting the `<form>` & Adding the Event Listener:** Since this was my first time working with forms, I didn't initially realize that we select the `<form>` element first and attach the `"submit"` event listener directly to the form (rather than just targeting the inputs or button on their own).
* **Preventing Page Reload (`e.preventDefault()`):** Learned why forms automatically refresh the page when submitted, and how calling `e.preventDefault()` stops that default behavior so the calculated result stays visible on screen.
* **Selecting Inputs (`querySelector`):** Used CSS selectors like `document.querySelector("#boy")` inside the submit handler to grab the input elements cleanly.
* **Reading Input Values (`.value` & `.length`):** Extracted the text entered by the user using `.value` and measured character counts with `.length`.
* **Keeping Numbers in a `0–100` Range (`% 101`):** Learned a neat modulo math trick—dividing any positive number by `101` (`% 101`) guarantees the remainder will always land between **`0` and `100`** (inclusive), which makes it ideal for percentage scores!
* **Updating Text Dynamically (`textContent`):** Displayed the calculated compatibility result inside an `<h2>` element using template literals.

---

## ⚙️ How the Logic Works
1. Selects the `<form>` and listens for the `"submit"` event.
2. Calls `e.preventDefault()` to stop the browser from refreshing.
3. Reads the character length of both names (`l1` and `l2`) from the input fields.
4. Adds them together and squares the sum: `(l1 + l2) ** 2`.
5. Applies `% 101` so the remainder is always between `0` and `100`.
6. Displays the result dynamically on the page.

---

## ⚠️ Mistakes I Made (And How to Fix Them)

### Mistake 1: Mixing up `getElementById` and `querySelector` syntax
* **What I did wrong:** I originally wrote `document.getElementById("#boy")` with a `#` symbol inside the quotes. Because `getElementById` expects only the plain ID name, passing `#boy` returned `null` and prevented the result from showing up.
* **The Fix:** Switched to **`document.querySelector("#boy")`** (which accepts CSS `#` selectors), and it worked right away!

```javascript
// ❌ WRONG: Returns null because getElementById doesn't accept '#'
let boy = document.getElementById("#boy");

// ✅ RIGHT: Using querySelector with the CSS '#' selector
let boy = document.querySelector("#boy");
```

### Mistake 2: Forgetting `.value` when reading Form Inputs
* **What I did wrong:** I tried checking `.length` directly on the input element (`boy.length`) instead of reading what the user typed inside it. Since `boy` refers to the HTML `<input>` tag itself and not a string, `boy.length` returned `undefined` (which broke the math calculation and gave `NaN`).
* **The Fix:** Added **`.value`** first (`boy.value.length`) to extract the actual text string entered into the input box before counting its characters.

```javascript
// ❌ WRONG: Checks length on the HTML element itself (returns undefined)
let l1 = boy.length;

// ✅ RIGHT: Extracts the typed text string first with .value, then gets .length
let l1 = boy.value.length;
```

---

## 💻 How to Run Locally
1. Clone or download this repository.
2. Open the `projects/compatibility-tester/` folder.
3. Double-click `index.html` to open it in your browser (or launch with **Live Server** in VS Code).
