const scrollBehaviour = {
    behavior: "smooth",
    block: "center"
}

const drinks = ["none", "latte", "cappuccino", "dry_cappuccino", "americano", "espresso", "cortado"];
function noDrinkOrder() {
    return sessionStorage.getItem("drinkOrder") === "none" || sessionStorage.getItem("drinkOrder") === null;
}

function setDrink(di) {
    if (!noDrinkOrder()) {
        document.getElementById(getDrinkOrder()).classList.remove("selected");
    }
    sessionStorage.setItem("drinkOrder", drinks[di]);
    document.getElementById(getDrinkOrder()).classList.add("selected");
    updateSelectionMessage();
    document.getElementById("whole").scrollIntoView(scrollBehaviour);
}

function getDrinkOrder() {
    return sessionStorage.getItem("drinkOrder");
}

const milks = ["none", "whole", "oat", "almond", "soy"];
function noMilkOrder() {
    return sessionStorage.getItem("milkOrder") === "none" || sessionStorage.getItem("milkOrder") === null;
}

function setMilk(mi) {
    if (!noMilkOrder()) {
        document.getElementById(getMilkOrder()).classList.remove("selected");
    }
    sessionStorage.setItem("milkOrder", milks[mi]);
    document.getElementById(getMilkOrder()).classList.add("selected");
    updateSelectionMessage();
    document.getElementById("light").scrollIntoView(scrollBehaviour);
}

function getMilkOrder() {
    return sessionStorage.getItem("milkOrder");
}

const roasts = ["none", "light", "medium", "dark"];
function noRoastOrder() {
    return sessionStorage.getItem("roastOrder") === "none" || sessionStorage.getItem("roastOrder") === null;
}

function setRoast(ri) {
    if (!noRoastOrder()) {
        document.getElementById(getRoastOrder()).classList.remove("selected");
    }
    sessionStorage.setItem("roastOrder", roasts[ri]);
    document.getElementById(getRoastOrder()).classList.add("selected");
    updateSelectionMessage();
    document.getElementById("brew").scrollIntoView(scrollBehaviour);
}

function getRoastOrder() {
    return sessionStorage.getItem("roastOrder");
}

function resetOrder() {
    sessionStorage.setItem("drinkOrder", "none");
    sessionStorage.setItem("milkOrder", "none");
    sessionStorage.setItem("roastOrder", "none");
}

function updateSelectionMessage() {
    const selectionMessage = document.getElementById("selectionMessage");

    let messageList = [];
    if (noDrinkOrder()) {
        messageList.push("drink");
    }
    if (noMilkOrder()) {
        messageList.push("milk");
    }
    if (noRoastOrder()) {
        messageList.push("roast");
    }

    let message = "Please select a ";
    if (messageList.length > 0) {
        message += messageList.join(", ");
    } else {
        message = "Ready to brew!";
    }

    selectionMessage.textContent = message;
}

function highlightNotSelected() {
    const drink = document.getElementById("drink");
    const milk = document.getElementById("milk");
    const roast = document.getElementById("roast");

    drink.classList.remove("unselected");
    milk.classList.remove("unselected");
    roast.classList.remove("unselected");

    if (noDrinkOrder()) {
        drink.classList.add("unselected");
    }
    if (noMilkOrder()) {
        milk.classList.add("unselected");
    }
    if (noRoastOrder()) {
        roast.classList.add("unselected");
    }
}

function brewCoffee() {
    highlightNotSelected();
    updateSelectionMessage();

    if (noDrinkOrder() || noMilkOrder() || noRoastOrder()) {
        return;
    }

    window.location.href = "animation.html";
}

function animation() {
    setTimeout(() => {window.location.href = "results.html"}, 5000);
}

function results() {
    document.getElementById("ratio").src = `${getDrinkOrder()}_ratio.png`;
    document.getElementById("weight").src = `${getRoastOrder()}.png`;
    document.getElementById("temprature").src = `${getMilkOrder()}.png`
}

