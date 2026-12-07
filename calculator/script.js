const display = document.getElementById('display');
const historyBlock = document.getElementById('history');
const buttons = document.querySelectorAll('.btn');
const equalsBtn = document.getElementById('equals');
const clearBtn = document.getElementById('clear');

buttons.forEach((btn) => {
  btn.addEventListener('click', () => {
    display.value += btn.dataset.val;
  });
});

clearBtn.addEventListener('click', () => {
  display.value = '';
});

function calculate(expression) {
  const match = expression.replace(/\s+/g, '').match(/^(-?\d+(?:\.\d+)?)([+\-*/])(\d+(?:\.\d+)?)$/);

  if (!match) {
    return 'Ошибка ввода';
  }

  const num1 = parseFloat(match[1]);
  const operator = match[2];
  const num2 = parseFloat(match[3]);

  switch (operator) {
    case '+':
      return num1 + num2;
    case '-':
      return num1 - num2;
    case '*':
      return num1 * num2;
    case '/':
      return num2 === 0 ? 'На 0 делить нельзя' : num1 / num2;
    default:
      return 'Ошибка';
  }
}

function addToHistory(expression, result) {
  const record = document.createElement('div');
  record.textContent = `${expression} = ${result}`;
  historyBlock.append(record);
}

equalsBtn.addEventListener('click', () => {
  const expression = display.value;
  if (!expression) return;

  const result = calculate(expression);
  addToHistory(expression, result);

  if (typeof result === 'number') {
    display.value = result;
  }
});
