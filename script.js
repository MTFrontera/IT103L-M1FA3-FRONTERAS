function displayGreeting() {
    const nameInput = document.getElementById("userInput");
    const resultDisplay = document.getElementById("result");
    const name = nameInput.value.trim();

    if (name !== "") {
        resultDisplay.textContent = "Hello, " + name + "! Welcome to JavaScript Programming.";
        resultDisplay.style.color = "#2563eb";
    } else {
        resultDisplay.textContent = "Error: Please enter a name.";
        resultDisplay.style.color = "red";
    }
}