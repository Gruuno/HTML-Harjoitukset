const calculation = document.getElementById("calculation");
const start = document.getElementById("start");
const result = document.getElementById("result");

// "EventListener" napin clikkaukselle.
start.addEventListener("click", function() {

    let input = calculation.value;
    let answer;

    if (input.includes("+")) {
        let numbers = input.split("+");
        answer = Number(numbers[0]) + Number(numbers[1]); // If on + = plussa lasku
    }
    else if (input.includes("-")) {
        let numbers = input.split("-");
        answer = Number(numbers[0]) - Number(numbers[1]); // If on - = miinus lasku
    }
    else if (input.includes("*")) {
        let numbers = input.split("*");
        answer = Number(numbers[0]) * Number(numbers[1]); // If on * = kerto lasku
    }
    else if (input.includes("/")) {
        let numbers = input.split("/");
        answer = Number(numbers[0]) / Number(numbers[1]); // If on / = jako lasku
    }

    result.textContent = answer; // tulostaa ulos vastaukse ylemmän koodin perusteella
});