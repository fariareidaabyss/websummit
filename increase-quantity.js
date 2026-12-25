const inputField = document.getElementById("tickets-quantity");
const valueLabel = document.getElementById("tickets-quantity-label");
const decreaseButton = document.getElementById("tickets-quantity-decrease")
const increaseButton = document.getElementById("tickets-quantity-increase")

function SetQuantity(newValue) {
    inputField.value = newValue;
    valueLabel.textContent = newValue;
}

function DecreaseValue(){
    const currentValue = Number(inputField.value);

    if (currentValue > 1) SetQuantity(currentValue - 1);
}

function IncreaseValue(){
    const currentValue = Number(inputField.value);

    if (currentValue < 6) SetQuantity(currentValue + 1);
}


decreaseButton.addEventListener("click", DecreaseValue);
increaseButton.addEventListener("click", IncreaseValue);