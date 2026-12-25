const toggleBtn = document.getElementById("total-details-toggle");
const details = document.getElementById("total-details");


function SummaryRow(name, calculation, value) {
    return `
        <div class="details-entry-wrapper">
            <div class="entry-type">
                <span class="entry-type-name">${name}</span>
                <span class="entry-type-amount">${calculation}</span>
            </div>
            <span class="details-entry-price">${value}</span>
        </div>`;
}

function RenderSummary(order, price) {
    const tickets = order.quantity + (order.quantity === 1 ? " ticket" : " tickets");
    let html = "";

    if (price.weekdays > 0) {
        html += SummaryRow(order.type + " (Mon-Fri)", `${tickets} × ${price.weekdays} day(s) × ${price.prices.weekday}€`, FormatPrice(price.weekdayTotal));
    }
    if (price.weekendDays > 0) {
        html += SummaryRow(order.type + " (Sat-Sun)", `${tickets} × ${price.weekendDays} day(s) × ${price.prices.weekend}€`, FormatPrice(price.weekendTotal));
    }
    if (price.discount > 0) {
        html += SummaryRow(`Discount (${price.days} days)`, price.discountPercent + "%", "-" + FormatPrice(price.discount));
    }
    if (price.workshop > 0) {
        html += SummaryRow("Workshop", `${tickets} × ${workshopPrice}€`, FormatPrice(price.workshop));
    }

    details.innerHTML = html;
    HideSummary();
}

function HideSummary() {
    details.hidden = true;
    toggleBtn.textContent = "(show summary)";
}

toggleBtn.addEventListener("click", function() {
    details.hidden = !details.hidden;
    toggleBtn.textContent = details.hidden ? "(show summary)" : "(hide summary)";
});
