const incrementButton = document.querySelector("#increment-button");
const resetButton = document.querySelector("#reset-button");
const counter = document.querySelector("#counter");

let count = 0;
incrementButton.addEventListener("click", () => {
  count += 1;
  counter.textContent = `${count}`;
});

resetButton.addEventListener("click", () => {
  count = 0;
  counter.textContent = `${count}`;
});
