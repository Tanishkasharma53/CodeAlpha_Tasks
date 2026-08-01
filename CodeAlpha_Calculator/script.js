const display = document.getElementById("display");

function appendValue(value) {
    display.value += value;
}

function clearDisplay() {
    display.value = "";
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
}

function calculate() {
    try {
        if (display.value === "") {
            return;
        }

        const result = eval(display.value);

        if (!isFinite(result)) {
            display.value = "Error";
            return;
        }

        display.value = result;
    } catch (error) {
        display.value = "Error";
    }
}


function percentage() {
    if (display.value !== "" && display.value !== "Error") {
        try {
            display.value = eval(display.value) / 100;
        } catch (error) {
            display.value = "Error";
        }
    }
}

function toggleSign() {
    if (display.value !== "" && display.value !== "Error") {
        try {
            display.value = -eval(display.value);
        } catch (error) {
            display.value = "Error";
        }
    }
}
// Keyboard Support
document.addEventListener("keydown", function (event) {
    const key = event.key;

    // Numbers
    if (key >= "0" && key <= "9") {
        appendValue(key);
    }

    // Operators
    else if (key === "+" || key === "-" || key === "*" || key === "/") {
        appendValue(key);
    }

    // Decimal point
    else if (key === ".") {
        appendValue(".");
    }

    else if (key === "%") {
    percentage();
}

    // Enter or = for calculation
    else if (key === "Enter" || key === "=") {
        event.preventDefault();
        calculate();
    }

    // Backspace for deleting one character
    else if (key === "Backspace") {
        deleteLast();
    }

    // Escape for clearing everything
    else if (key === "Escape") {
        clearDisplay();
    }
});