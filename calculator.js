
/* while I did refer to the slides, I also made some use of W3school for reference */
function getNumbers() {
    let a = parseFloat(document.getElementById("first-number").value);
    let b = parseFloat(document.getElementById("second-number").value);
    return [a, b];
}

function displayResult(result) {
    let output = document.getElementById("output");
    output.innerHTML = String(result);

    if (result < 0) {
        output.style.color = "red";
    } else {
        output.style.color = "black";
    }
}

function addition() {
    let [a, b] = getNumbers();
    displayResult(a + b);
}

function subtraction() {
    let [a, b] = getNumbers();
    displayResult(a - b);
}

function multiplication() {
    let [a, b] = getNumbers();
    displayResult(a * b);
}

function division() {
    let [a, b] = getNumbers();
    displayResult(a / b);
}

function power() {
    let [a, b] = getNumbers();
    let result = 1;

    for (let i = 0; i < b; i++) {
        result *= a;
    }

    displayResult(result);
}

/* CLEAR */
function clearCalc() {
    document.getElementById("first-number").value = "";
    document.getElementById("second-number").value = "";
    document.getElementById("output").innerHTML = "";
}
