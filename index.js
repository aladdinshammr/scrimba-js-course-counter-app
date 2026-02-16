const counterEl = document.getElementById("counter-el");
const saveEl = document.getElementById("save-el");

let counter = 0;

function increment() {
  counter++;
  counterEl.textContent = counter;
}

function save() {
  saveEl.textContent += counter + " - ";
  counter = 0;
  counterEl.textContent = counter;
}
