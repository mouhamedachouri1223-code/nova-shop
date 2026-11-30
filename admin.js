
const adminLoginForm = document.getElementById("adminLoginForm");

function addCell(row, value) {
    const cell = document.createElement("td");
    cell.textContent = value ?? "";
    row.appendChild(cell);
}

function loadDashboard() {

    const users = JSON.parse(localStorage.getItem("users")) || [];
    const messages = JSON.parse(localStorage.getItem("messages")) || [];
    const orders = JSON.parse(localStorage.getItem("orders")) || [];

    document.getElementById("userCount").textContent = users.length;
    document.getElementById("messageCount").textContent = messages.length;
    document.getElementById("orderCount").textContent = orders.length;

    // MESSAGES TABLE
    const messagesTable = document.getElementById("messagesTable");
    messagesTable.replaceChildren();

    messages.forEach(message => {
        const row = document.createElement("tr");

        addCell(row, message.name);
        addCell(row, message.email);
        addCell(row, message.subject);
        addCell(row, message.message);
        addCell(row, message.date);

        messagesTable.appendChild(row);
    });

    // ORDERS TABLE
    const ordersTable = document.getElementById("ordersTable");
    ordersTable.replaceChildren();

    orders.forEach(order => {
        const row = document.createElement("tr");

        addCell(row, order.id);
        addCell(row, order.customerName);
        addCell(row, order.customerEmail);
        addCell(row, order.total + " TND");
        addCell(row, order.payment);
        addCell(row, order.date);
        addCell(row, order.status);

        ordersTable.appendChild(row);
    });

    // USERS TABLE
    const usersTable = document.getElementById("usersTable");
    usersTable.replaceChildren();

    users.forEach(user => {
        const row = document.createElement("tr");

        addCell(row, user.name);
        addCell(row, user.email);

        usersTable.appendChild(row);
    });
}

// ADMIN LOGIN
if (adminLoginForm) {
    adminLoginForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const username = document.getElementById("adminUsername").value;
        const password = document.getElementById("adminPassword").value;
        const message = document.getElementById("adminMessage");

        if (username === "admin" && password === "admin") {

            document.getElementById("adminLogin").hidden = true;
            document.getElementById("dashboard").hidden = false;

            sessionStorage.setItem("adminConnected", "true");

            loadDashboard();

        } else {
            message.textContent = "Incorrect username or password!";
            message.className = "text-danger text-center";
        }
    });
}

// ADMIN LOGOUT
document.getElementById("logoutAdmin").addEventListener("click", function() {
    sessionStorage.removeItem("adminConnected");
    location.reload();
});
