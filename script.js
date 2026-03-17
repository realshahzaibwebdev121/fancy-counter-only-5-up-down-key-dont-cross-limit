const increaseButtonE1 = document.querySelector(".counter__button--increase");
const decreaseButtonE1 = document.querySelector(".counter__button--decrease");
const resetButtonE1 = document.querySelector(".counter__reset-button");
const counterValueE1 = document.querySelector(".counter__value");
const counterTitleE1 = document.querySelector(".counter__title");

const MAX_VALUE = 5;
const MIN_VALUE = 0;

// Function to update title
function updateTitle(value) {
  if (value === MAX_VALUE) {
    counterTitleE1.textContent = "Don't Cross Limit";
  } else {
    counterTitleE1.textContent = "Fancy Counter";
  }
}

// Reset
resetButtonE1.addEventListener("click", function () {
  counterValueE1.textContent = MIN_VALUE;
  updateTitle(MIN_VALUE);
});

// Decrease
decreaseButtonE1.addEventListener("click", function () {
  let currentValue = +counterValueE1.textContent;
  let newValue = currentValue - 1;

  if (newValue < MIN_VALUE) {
    newValue = MIN_VALUE;
  }

  counterValueE1.textContent = newValue;
  updateTitle(newValue);
});

// Increase
increaseButtonE1.addEventListener("click", function () {
  let currentValue = +counterValueE1.textContent;
  let newValue = currentValue + 1;

  if (newValue > MAX_VALUE) {
    newValue = MAX_VALUE;
  }

  counterValueE1.textContent = newValue;
  updateTitle(newValue);
});

// Keyboard control
document.addEventListener("keyup", function (e) {
  let currentValue = +counterValueE1.textContent;

  if (e.key === "ArrowUp" && currentValue < MAX_VALUE) {
    currentValue++;
  }

  if (e.key === "ArrowDown" && currentValue > MIN_VALUE) {
    currentValue--;
  }

  counterValueE1.textContent = currentValue;
  updateTitle(currentValue);
});