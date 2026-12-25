const firstNameInput = document.getElementById("tickets-user-first-name");
const lastNameInput = document.getElementById("tickets-user-last-name");
const emailInput = document.getElementById("tickets-email");
const checkoutError = document.getElementById("checkout-error");

const emailFormat = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


function ValidateBuyer(firstName, lastName, email) {
    if (firstName === "" || lastName === "" || email === "") return "Please fill in all the fields.";
    if (!emailFormat.test(email)) return "Please enter a valid email address.";
    return "";
}

function ConfirmOrder() {
    const firstName = firstNameInput.value.trim();
    const lastName = lastNameInput.value.trim();
    const email = emailInput.value.trim();
    const error = ValidateBuyer(firstName, lastName, email);

    ShowError(checkoutError, error);
    if (error !== "") return false;

    document.getElementById("confirmation-message").textContent = `Thank you, ${firstName}! Your purchase of ${FormatPrice(orderTotal)} has been registered.`;

    return true;
}

function UpdateConfirmButton() {
    const confirmButton = document.getElementById("button-page-3-next");
    const error = ValidateBuyer(firstNameInput.value.trim(), lastNameInput.value.trim(), emailInput.value.trim());

    confirmButton.classList.toggle("ready", error === "");
}

document.getElementById("tickets-form").addEventListener("input", UpdateConfirmButton);
