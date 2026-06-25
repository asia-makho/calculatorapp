let currentInput = '0';
let shouldResetDisplay = false;

function updateDisplay() {
    document.getElementById('display').textContent = currentInput;
    document.getElementById('value-input').value = currentInput;
}

function pushSymbol(symbol) {
    if (currentInput === '0' || shouldResetDisplay) {
        if (symbol === '.') {
            currentInput = '0.';
        } else if (symbol === 'π') {
            currentInput = Math.PI.toString();
        } else if (symbol === 'e') {
            currentInput = Math.E.toString();
        } else if (symbol === 'EXP') {
            currentInput += '*10^';
        } else {
            currentInput = symbol;
        }
        shouldResetDisplay = false;
    } else {
        if (symbol === 'π') {
            currentInput += Math.PI;
        } else if (symbol === 'e') {
            currentInput += Math.E;
        } else if (symbol === 'EXP') {
            currentInput += '*10^';
        } else {
            currentInput += symbol;
        }
    }
    updateDisplay();
}

function pushFunction(func) {
    if (currentInput === '0' || shouldResetDisplay) {
        currentInput = func;
        shouldResetDisplay = false;
    } else {
        currentInput += func;
    }
    updateDisplay();
}

function clearDisplay() {
    currentInput = '0';
    document.getElementById('history').innerHTML = '&nbsp;';
    updateDisplay();
}

function backspace() {
    if (shouldResetDisplay) {
        currentInput = '0';
        shouldResetDisplay = false;
    } else if (currentInput.length > 1) {
        currentInput = currentInput.slice(0, -1);
    } else {
        currentInput = '0';
    }
    updateDisplay();
}

function calculate() {
    if (!currentInput || currentInput === '0') return;

    try {
        let expr = currentInput
            .replace(/\^/g, '**')
            .replace(/sin\(/g, 'Math.sin(')
            .replace(/cos\(/g, 'Math.cos(')
            .replace(/tan\(/g, 'Math.tan(')
            .replace(/log\(/g, 'Math.log10(')
            .replace(/ln\(/g, 'Math.log(')
            .replace(/sqrt\(/g, 'Math.sqrt(')
            .replace(/%/g, '/100');

        let value = Function('"use strict"; return (' + expr + ')')();

        if (typeof value !== 'number' || !isFinite(value)) {
            throw new Error('Invalid result');
        }

        if (!Number.isInteger(value)) {
            value = Math.round(value * 1e10) / 1e10;
        }

        document.getElementById('history').textContent = currentInput + ' =';
        currentInput = value.toString();
        shouldResetDisplay = true;
        updateDisplay();
    } catch (e) {
        document.getElementById('display').textContent = 'Error';
        shouldResetDisplay = true;
    }
}

document.addEventListener('keydown', (e) => {
    if (/[0-9.+\-*/()%^]/.test(e.key)) {
        pushSymbol(e.key);
    } else if (e.key === 'Enter' || e.key === '=') {
        calculate();
    } else if (e.key === 'Backspace') {
        backspace();
    } else if (e.key === 'Escape') {
        clearDisplay();
    }
});