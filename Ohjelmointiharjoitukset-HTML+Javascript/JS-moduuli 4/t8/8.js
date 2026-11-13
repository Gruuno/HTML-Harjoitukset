const num1 = document.getElementById("num1");
const num2 = document.getElementById("num2");
const operation = document.getElementById("operation");
const start = document.getElementById("start");
const result = document.getElementById("result");

// "EventListener" napin painallukselle
start.addEventListener("click", function() {

    // Kerää annetut numerot
    let a = Number(num1.value);
    let b = Number(num2.value);
    let answer;

    if (operation.value === "add") {
        answer = a + b; // Plussa lasku
    }
    else if (operation.value === "sub") {
        answer = a - b; // Miinus lasku
    }
    else if (operation.value === "multi") {
        answer = a * b; // Kerto lasku
    }
    else if (operation.value === "div") {
        if (b === 0) { // Varmistaa ettei jaeta 0
            result.textContent = "You cannot divide by zero.";
            return;
            }
        answer = a / b; // Jako lasku
    }
    // Tulostaa vastaukse
    result.textContent = answer;
});