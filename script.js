const display = document.getElementById('display');

function appendNumber(num) {
  if (display.innerText === "0" || display.innerText === "Error") {
    display.innerText = num;
  } else {
    display.innerText += num;
  }
}

function appendOperator(op) {
  const lastChar = display.innerText.slice(-1);
  if ("+-*/%".includes(lastChar)) {
    display.innerText = display.innerText.slice(0, -1) + op;
  } else {
    display.innerText += op;
  }
}

function appendDot() {
  const parts = display.innerText.split(/[\+\-\*\/]/);
  if (!parts[parts.length - 1].includes('.')) {
    display.innerText += '.';
  }
}

function clearDisplay() {
  display.innerText = "0";
}

function deleteLast() {
  display.innerText = display.innerText.length > 1
    ? display.innerText.slice(0, -1)
    : "0";
}

function calculate() {
  try {
    const result = eval(display.innerText.replace('÷', '/').replace('×', '*'));
    display.innerText = result;
  } catch {
    display.innerText = "Error";
  }
}

/* 🔥 Keyboard Support FIXED */
document.addEventListener('keydown', (event) => {
  const key = event.key;

  if (!isNaN(key)) {
    appendNumber(key);
  } else if ("+-*/%".includes(key)) {
    appendOperator(key);
  } else if (key === ".") {
    appendDot();
  } else if (key === "Enter") {
    calculate();
  } else if (key === "Backspace") {
    deleteLast();
  } else if (key === "Escape") {
    clearDisplay();
  }
});