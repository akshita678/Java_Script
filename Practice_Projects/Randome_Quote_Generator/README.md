# Random Quote Generator

A simple, beginner-friendly web app built with **HTML**, **CSS**, and **JavaScript** that displays a new random quote every time the user clicks a button. 

---

## 🛠️ Technologies Used
* **HTML5** – Structure for the quote display box  and button 
* **CSS3** – Layout and styling 
* **JavaScript ** – DOM manipulation, event handling, and random index generation

---

## 🧠 Concepts Practiced
* **Arrays:** Storing a collection of quotes in a javascript list.
* **`Math.random()` & `Math.floor()`:** Generating a random whole number to pick a quote index from the array.
* **DOM Manipulation:** Selecting HTML elements (`querySelector` / `getElementById`) and updating the page content using **`innerHTML`**.
* **Event Handling:** Using `addEventListener("click", ...)` to trigger a new quote when the button is clicked.

---

## ⚙️ How It Works
1. All quotes are stored inside a JavaScript array.
2. When the user clicks the **Generate Quote** button, an event listener runs a function.
3. `Math.floor(Math.random() * quotes.length)` picks a valid random index from the array.
4. The selected quote is displayed on the screen using **`innerHTML`**.

