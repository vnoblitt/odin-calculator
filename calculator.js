const oneButton = document.getElementById("one");
const twoButton = document.getElementById("two");
const threeButton = document.getElementById("three");
const fourButton = document.getElementById("four");
const fiveButton = document.getElementById("five");
const sixButton = document.getElementById("six");
const sevenButton = document.getElementById("seven");
const eightButton = document.getElementById("eight");
const nineButton = document.getElementById("nine");
const zeroButton = document.getElementById("zero");

const plusButton = document.getElementById("plus");
const minusButton = document.getElementById("minus");
const multiplyButton = document.getElementById("multiply");
const divideButton = document.getElementById("divide");
const equalsButton = document.getElementById("equals");
const backspaceButton = document.getElementById("backspace");
const dotButton = document.getElementById("dot");

const display = document.getElementById("display")
const clearButton = document.getElementById("clear");
const ARITHMETIC = ['+','-','*','/'];
let evaluated = false;

// NUMBERS -----------------------------------------------
oneButton.addEventListener("click", () => {
    if (evaluated) {
        display.textContent = '';
        evaluated = false;
    }
    display.textContent += "1";
});
twoButton.addEventListener("click", () => {
    if (evaluated) {
        display.textContent = '';
        evaluated = false;
    }
    display.textContent += "2";
});
threeButton.addEventListener("click", () => {
    if (evaluated) {
        display.textContent = '';
        evaluated = false;
    }
    display.textContent += "3";
});
fourButton.addEventListener("click", () => {
    if (evaluated) {
        display.textContent = '';
        evaluated = false;
    }
    display.textContent += "4";
});
fiveButton.addEventListener("click", () => {
    if (evaluated) {
        display.textContent = '';
        evaluated = false;
    }
    display.textContent += "5";
});
sixButton.addEventListener("click", () => {
    if (evaluated) {
        display.textContent = '';
        evaluated = false;
    }
    display.textContent += "6";
});
sevenButton.addEventListener("click", () => {
    if (evaluated) {
        display.textContent = '';
        evaluated = false;
    }
    display.textContent += "7";
});
eightButton.addEventListener("click", () => {
    if (evaluated) {
        display.textContent = '';
        evaluated = false;
    }
    display.textContent += "8";
});
nineButton.addEventListener("click", () => {
    if (evaluated) {
        display.textContent = '';
        evaluated = false;
    }
    display.textContent += "9";
});
zeroButton.addEventListener("click", () => {
    if (evaluated) {
        display.textContent = '';
        evaluated = false;
    }
    display.textContent += "0";
});
dotButton.addEventListener("click", () => {
    if (evaluated) {
        display.textContent = '';
        evaluated = false;
    }
    if (!display.textContent.includes('.')) display.textContent += ".";
});

// ARITHMETIC ---------------------------------------------------
plusButton.addEventListener("click", () => {
    if (checkExpression(display.textContent)) {
        display.textContent = evaluate(display.textContent);
    }
    display.textContent += " + ";
    if (display.textContent[1] === '+') {
        display.textContent = ''
    }
    if (evaluated) {
        display.textContent = '';
        evaluated = false;
    }
});
minusButton.addEventListener("click", () => {
    if (checkExpression(display.textContent)) {
        display.textContent = evaluate(display.textContent);
    }
    display.textContent += " - ";
    if (display.textContent[1] === '-') {
        display.textContent = ''
    }
    if (evaluated) {
        display.textContent = '';
        evaluated = false;
    }
});
multiplyButton.addEventListener("click", () => {
    if (checkExpression(display.textContent)) {
        display.textContent = evaluate(display.textContent);
    }
    display.textContent += " * ";
    if (display.textContent[1] === '*') {
        display.textContent = ''
    }
    if (evaluated) {
        display.textContent = '';
        evaluated = false;
    }
});
divideButton.addEventListener("click", () => {
    if (checkExpression(display.textContent)) {
        display.textContent = evaluate(display.textContent);
    }
    display.textContent += " / ";
    if (display.textContent[1] === '/') {
        display.textContent = ''
    }
    if (evaluated) {
        display.textContent = '';
        evaluated = false;
    }
});

// OTHER -----------------------------------------------------
clearButton.addEventListener("click", () => {
    display.textContent = "";
});
equalsButton.addEventListener("click", () => {
    display.textContent = evaluate(display.textContent);
    evaluated = true;
});
backspaceButton.addEventListener("click", () => {
    display.textContent = display.textContent.slice(0,display.textContent.length-1);          
});

// NIGHTMARE NIGHTMARE NIGHTMARE -----------------------------
// I didn't originally build this with keyboard support
// so this cobbled together mess is my implementation
window.addEventListener('keydown', (event) => {
    switch (event.key) {
        case '0': 
            if (evaluated) {
                display.textContent = '';
                evaluated = false;
            }
        display.textContent += "0";
        break;
        case '1': 
            if (evaluated) {
                display.textContent = '';
                evaluated = false;
            }
        display.textContent += "1";
        break;
        case '2': 
            if (evaluated) {
                display.textContent = '';
                evaluated = false;
            }
        display.textContent += "2";
        break;
        case '3': 
            if (evaluated) {
                display.textContent = '';
                evaluated = false;
            }
        display.textContent += "3";
        break;
        case '4': 
            if (evaluated) {
                display.textContent = '';
                evaluated = false;
            }
        display.textContent += "4";
        break;
        case '5': 
            if (evaluated) {
                display.textContent = '';
                evaluated = false;
            }
        display.textContent += "5";
        break;
        case '6': 
            if (evaluated) {
                display.textContent = '';
                evaluated = false;
            }
        display.textContent += "6";
        break;
        case '7': 
            if (evaluated) {
                display.textContent = '';
                evaluated = false;
            }
        display.textContent += "7";
        break;
        case '8': 
            if (evaluated) {
                display.textContent = '';
                evaluated = false;
            }
        display.textContent += "8";
        break;
        case '9': 
            if (evaluated) {
                display.textContent = '';
                evaluated = false;
            }
        display.textContent += "9";
        break;
        case '+':
            if (checkExpression(display.textContent)) {
                display.textContent = evaluate(display.textContent);
            }
            display.textContent += " + ";
            if (display.textContent[1] === '+') {
                display.textContent = ''
            }
            if (evaluated) {
                display.textContent = '';
                evaluated = false;
            }
            break;
        case '-':
            if (checkExpression(display.textContent)) {
                display.textContent = evaluate(display.textContent);
            }
            display.textContent += " - ";
            if (display.textContent[1] === '-') {
                display.textContent = ''
            }
            if (evaluated) {
                display.textContent = '';
                evaluated = false;
            }
            break;
        case '*':
            if (checkExpression(display.textContent)) {
                display.textContent = evaluate(display.textContent);
            }
            display.textContent += " * ";
            if (display.textContent[1] === '*') {
                display.textContent = ''
            }
            if (evaluated) {
                display.textContent = '';
                evaluated = false;
            }
            break;
        case '/':
            if (checkExpression(display.textContent)) {
                display.textContent = evaluate(display.textContent);
            }
            display.textContent += " / ";
            if (display.textContent[1] === '/') {
                display.textContent = ''
            }
            if (evaluated) {
                display.textContent = '';
                evaluated = false;
            }
            break;
        case '.':
            if (evaluated) {
                display.textContent = '';
                evaluated = false;
            }
            if (!display.textContent.includes('.')) display.textContent += ".";
            break;
        case 'Enter':
            display.textContent = evaluate(display.textContent);
            evaluated = true;
            break;
        case 'Backspace': 
            display.textContent = display.textContent.slice(0,display.textContent.length-1);
            break
    }
})
// check if the display already has an operator in it
function checkExpression(expression) { 
    let splitExpression = expression.split(' ');
    if (ARITHMETIC.some((element) => element === splitExpression[1])) {
        return true;
    } else return false;
}



function evaluate(expression) {
    let splitEval = expression.split(' ');
    let num = +0;
    for (let i = 0; i < splitEval.length; i++) {
        if (splitEval.length === 1) {
            num += +splitEval[i]
        } if (ARITHMETIC.some((element) => element === splitEval[i])) {
            num += operate(splitEval[i], splitEval[i-1], splitEval[i+1]);
        }
    }
    try {
        if (num.includes('div')) {
            return 'DIVIDE BY ZERO: INPUT REJECTED'
        }
    } catch (error) {}
    return num;
}

function add(num1,num2) {
    let x = +num1 + +num2;
    return +x.toFixed(5)
}

function subtract(num1,num2) {
    let x = +num1 - +num2;
    return +x.toFixed(5)
}

function multiply(num1,num2) {
    let x = +num1 * +num2;
    return +x.toFixed(5)
}

function divide(num1,num2) {
    console.log(num2)
    if (num2 === '0'){
        return 'div0'
    }
    let x = +num1 / +num2;
    return +x.toFixed(5)
}

function operate(operator, num1, num2) {
    switch (operator) {
        case '+':
            return add(num1,num2);
        case '-':
            return subtract(num1,num2);
        case '*':
            return multiply(num1,num2);
        case '/':
            return divide(num1,num2);
    }
}