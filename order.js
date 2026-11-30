
const orderForm = document.getElementById("orderForm");

function calculateTotal() {
    return getCart().reduce(
        (sum, product) => sum + product.price * product.quantity, 0
    );
}

document.addEventListener("DOMContentLoaded", function() {
    const total = calculateTotal();
    document.getElementById("orderTotal").textContent = total + " TND";

    const currentUser = JSON.parse(sessionStorage.getItem("currentUser"));

    if (currentUser) {
        document.getElementById("customerName").value = currentUser.name;
        document.getElementById("customerEmail").value = currentUser.email;
    }
});

if (orderForm) {
    orderForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const cart = getCart();
        const result = document.getElementById("orderResult");

        if (cart.length === 0) {
            result.textContent = "Your cart is empty!";
            result.className = "text-danger text-center";
            return;
        }

        const order = {
            id: Date.now(),
            customerName: document.getElementById("customerName").value.trim(),
            customerEmail: document.getElementById("customerEmail").value.trim(),
            phone: document.getElementById("customerPhone").value.trim(),
            address: document.getElementById("customerAddress").value.trim(),
            payment: document.getElementById("paymentMethod").value,
            products: cart,
            total: calculateTotal(),
            date: new Date().toLocaleString(),
            status: "Pending"
        };

        const orders = JSON.parse(localStorage.getItem("orders")) || [];

        orders.push(order);

        localStorage.setItem("orders", JSON.stringify(orders));

        saveCart([]);

        updateCartCount();

        result.textContent = "Order placed successfully! Order ID: " + order.id;
        result.className = "text-success text-center";

        orderForm.reset();

        document.getElementById("orderTotal").textContent = "0 TND";
    });
}
