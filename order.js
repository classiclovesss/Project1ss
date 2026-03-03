function placeOrder() {

    let name = document.getElementById("customer").value;
    let dish = document.getElementById("dish").value;
    let quantity = parseInt(document.getElementById("quantity").value);

    if (name === "") {
        alert("Please enter customer name.");
        return;
    }

    let prices = {
        "Adobo": 150,
        "Sinigang": 180,
        "Kare-Kare": 200,
        "Lechon": 300
    };

    let total = prices[dish] * quantity;

    let order = {
        customer: name,
        dish: dish,
        quantity: quantity,
        total: total,
        date: new Date().toLocaleString()
    };

    let orders = JSON.parse(localStorage.getItem("orders")) || [];
    orders.push(order);
    localStorage.setItem("orders", JSON.stringify(orders));

    document.getElementById("summary").innerHTML =
        "<strong>Name:</strong> " + name + "<br>" +
        "<strong>Dish:</strong> " + dish + "<br>" +
        "<strong>Quantity:</strong> " + quantity + "<br>" +
        "<strong>Total Price:</strong> ₱" + total;

    displayReceipts();
}

function displayReceipts() {

    let receiptDiv = document.getElementById("receiptList");
    let orders = JSON.parse(localStorage.getItem("orders")) || [];

    receiptDiv.innerHTML = "";

    for (let i = orders.length - 1; i >= 0; i--) {

        let order = orders[i];

        receiptDiv.innerHTML += 
            "<div class='receipt'>" +
            "<strong>Receipt #" + (i + 1) + "</strong><br>" +
            "Customer: " + order.customer + "<br>" +
            "Dish: " + order.dish + "<br>" +
            "Quantity: " + order.quantity + "<br>" +
            "Total: ₱" + order.total + "<br>" +
            "Date: " + order.date +
            "</div>";
    }
}

window.onload = function() {
    displayReceipts();
};