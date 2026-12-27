const section = document.getElementById("tickets-section");
const pages = document.querySelectorAll(".tickets-form-wrapper");
const navButtons = document.querySelectorAll(".form-button-wrapper");

const pageButtons = {
    1: ["button-page-1-next"],
    2: ["button-page-2-return", "button-page-2-next"],
    3: ["button-page-3-cancel", "button-page-3-next"],
    4: ["button-page-4-restart"]
};


function ShowButtons(ids) {
    navButtons.forEach(button => button.hidden = !ids.includes(button.id));
}

function SwitchPage(page) {
    // Hide/Show Page
    pages.forEach((element, i) => element.style.display = (i + 1 === page) ? "grid" : "none");
    ShowButtons(pageButtons[page]);
}

function RestartOrder() {
    ResetOrder();
    SwitchPage(1);
}

function OnClick(id, action) {
    document.querySelector(`#${id} button`).addEventListener("click", action);
}


SwitchPage(1);
ShowButtons(["button-show-form"]);

OnClick("button-show-form", function() {
    section.classList.add("tickets-expanded");
    ShowButtons(pageButtons[1]);
});

OnClick("button-page-1-next", function() {
    if (RenderResults()) SwitchPage(2);
});

OnClick("button-page-2-return", RestartOrder);

OnClick("button-page-2-next", function() {
    SwitchPage(3);
});

OnClick("button-page-3-cancel", function() {
    RestartOrder()
});

OnClick("button-page-3-next", function() {
    if (ConfirmOrder()) SwitchPage(4);
});

OnClick("button-page-4-restart", RestartOrder);
