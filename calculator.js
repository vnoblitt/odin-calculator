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

const display = document.getElementById("display")
const clearButton = document.getElementById("clear");
const ARITHMETIC = "+-*/";

// NUMBERS -----------------------------------------------
oneButton.addEventListener("click", () => {
    display.textContent += "1";
});
twoButton.addEventListener("click", () => {
    display.textContent += "2";
});
threeButton.addEventListener("click", () => {
    display.textContent += "3";
});
fourButton.addEventListener("click", () => {
    display.textContent += "4";
});
fiveButton.addEventListener("click", () => {
    display.textContent += "5";
});
sixButton.addEventListener("click", () => {
    display.textContent += "6";
});
sevenButton.addEventListener("click", () => {
    display.textContent += "7";
});
eightButton.addEventListener("click", () => {
    display.textContent += "8";
});
nineButton.addEventListener("click", () => {
    display.textContent += "9";
});
zeroButton.addEventListener("click", () => {
    display.textContent += "0";
});

// ARITHMETIC ---------------------------------------------------
plusButton.addEventListener("click", () => {
    display.textContent += " + ";
});
minusButton.addEventListener("click", () => {
    display.textContent += " - ";
});
multiplyButton.addEventListener("click", () => {
    display.textContent += " * ";
});
divideButton.addEventListener("click", () => {
    display.textContent += " / ";
});

// OTHER -----------------------------------------------------
clearButton.addEventListener("click", () => {
    display.textContent = "";
});
equalsButton.addEventListener("click", () => {
    display.textContent = evaluate(display.textContent);
});

function evaluate(expression) {
    display.textContent = "";
    let splitEval = expression.split(" ");
    let num = splitEval[0];
    for (let i = 0; i < splitEval.length; i++) {
        if (splitEval[i] == "+") {
            num += add(splitEval[i-1], splitEval[i+1]);
        } else if (splitEval[i] == "-") {
            num += subtract(splitEval[i-1], splitEval[i+1]);
        } else if (splitEval[i] == "*") {
            num += multiply(splitEval[i-1], splitEval[i+1]);
        } else if (splitEval[i] == "/") {
            num += divide(splitEval[i-1], splitEval[i+1]);
        }

    }
    return num;
}

function add(x,y) {
    return +x + +y;
}

function subtract(x,y) {
    return +x - +y;
}

function multiply(x,y) {
    return +x * +y;
}

function divide(x,y) {
    return +x / +y;
}