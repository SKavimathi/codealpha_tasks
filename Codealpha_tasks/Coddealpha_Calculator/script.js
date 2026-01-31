let currentNumber = '';
let previousNumber = '';
let operator = '';

const display = document.getElementById('display');

function showNumber(number) {
    if (number === '.' && currentNumber.includes('.')) return;
    currentNumber += number;
    updateDisplay();
}

function setOperator(op) {
    if (!currentNumber) return;
    if (previousNumber) calculate();
    operator = op;
    previousNumber = currentNumber;
    currentNumber = '';
}

function calculate() {
    if (!previousNumber || !currentNumber || !operator) return;
    let result;
    const prev = parseFloat(previousNumber);
    const curr = parseFloat(currentNumber);

    switch (operator) {
        case '+': result = prev + curr; break;
        case '-': result = prev - curr; break;
        case '*': result = prev * curr; break;
        case '/': result = curr === 0 ? 'Error' : prev / curr; break;
    }

    currentNumber = result.toString();
    previousNumber = '';
    operator = '';
    updateDisplay();
}

function clearDisplay() {
    currentNumber = '';
    previousNumber = '';
    operator = '';
    updateDisplay();
}

function toggleSign() {
    if (!currentNumber) return;
    currentNumber = (parseFloat(currentNumber) * -1).toString();
    updateDisplay();
}

function updateDisplay() {
    display.innerText = currentNumber || '0';
}

// Keyboard support
document.addEventListener('keydown', (e) => {
    if (!isNaN(e.key)) showNumber(e.key);
    if (e.key === '.') showNumber('.');
    if (['+', '-', '*', '/'].includes(e.key)) setOperator(e.key);
    if (e.key === 'Enter' || e.key === '=') calculate();
    if (e.key === 'Backspace') currentNumber = currentNumber.slice(0, -1);
    if (e.key.toLowerCase() === 'c') clearDisplay();
    updateDisplay();
});
