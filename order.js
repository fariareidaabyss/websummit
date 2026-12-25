const ticketPrices = {
    Standard: { weekday: 30, weekend: 45 },
    VIP: { weekday: 50, weekend: 70 }
};
const workshopPrice = 25;

const eventStart = "2027-03-15";
const eventEnd = "2027-03-21";

const cartGrid = document.getElementById("cart-grid");
const totalText = document.getElementById("total-text");
const orderError = document.getElementById("order-error");

let orderTotal = 0;


function ParseDate(value) {
    return new Date(value);
}

function FormatDay(date) {
    return date.toLocaleDateString("en-GB", { day: "numeric", month: "short" });
}

function FormatPrice(value) {
    return value.toFixed(2).replace(".", ",") + "€";
}

function ShowError(element, message) {
    element.textContent = message;
    element.hidden = message === "";
}


function GetOrder() {
    return {
        type: document.querySelector('input[name="ticketType"]:checked').value,
        quantity: Number(document.getElementById("tickets-quantity").value),
        start: document.getElementById("startDate").value,
        end: document.getElementById("endDate").value,
        workshop: document.getElementById("workshop-checkbox").checked
    };
}

function ValidateOrder(order) {
    if (order.start === "" || order.end === "") return "Please choose the start and end dates.";
    if (order.start < eventStart || order.end > eventEnd) return "The event runs from 15 to 21 March 2027.";
    if (order.end < order.start) return "The end date can't be before the start date.";
    return "";
}

function CalculatePrice(order) {
    const prices = ticketPrices[order.type];
    const end = ParseDate(order.end);
    let weekdays = 0;
    let weekendDays = 0;

    for (let day = ParseDate(order.start); day <= end; day.setDate(day.getDate() + 1)) {
        const weekDay = day.getDay();

        if (weekDay === 0 || weekDay === 6) weekendDays++;
        else weekdays++;
    }

    const days = weekdays + weekendDays;
    const weekdayTotal = weekdays * prices.weekday * order.quantity;
    const weekendTotal = weekendDays * prices.weekend * order.quantity;

    let discountPercent = 0;
    if (days >= 3) discountPercent = 20;
    else if (days === 2) discountPercent = 10;

    const discount = (weekdayTotal + weekendTotal) * discountPercent / 100;
    const workshop = order.workshop ? workshopPrice * order.quantity : 0;

    return {
        prices, days, weekdays, weekendDays,
        weekdayTotal, weekendTotal, discountPercent, discount, workshop,
        total: weekdayTotal + weekendTotal - discount + workshop
    };
}


function RenderCart(order) {
    const start = ParseDate(order.start);
    const end = ParseDate(order.end);
    const dates = order.start === order.end ? FormatDay(start) : start.getDate() + "-" + FormatDay(end);

    let html = "";
    for (let i = 1; i <= order.quantity; i++) {
        html += `
            <div class="tickets-cart-item-wrapper">
                <h4>${order.type}-${i}</h4>
                <time datetime="${order.start}">${dates}</time>
            </div>`;
    }

    cartGrid.innerHTML = html;
}

function UpdateContinueButton() {
    const continueButton = document.getElementById("button-page-1-next");
    continueButton.classList.toggle("ready", ValidateOrder(GetOrder()) === "");
}

document.getElementById("tickets-form").addEventListener("input", UpdateContinueButton);

function RenderResults() {
    const order = GetOrder();
    const error = ValidateOrder(order);

    ShowError(orderError, error);
    if (error !== "") return false;

    const price = CalculatePrice(order);
    orderTotal = price.total;

    RenderSchedule(order);
    RenderCart(order);
    RenderSummary(order, price);
    totalText.textContent = "Total: " + FormatPrice(price.total);

    return true;
}

function ResetOrder() {
    document.getElementById("tickets-form").reset();
    SetQuantity(1);

    ShowError(orderError, "");
    ShowError(checkoutError, "");
    HideSummary();

    cartGrid.innerHTML = "";
    totalText.textContent = "";
    scheduleGrid.innerHTML = "";
    orderTotal = 0;

    UpdateContinueButton();
    UpdateConfirmButton();
}
