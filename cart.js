
function displayCart() {
    const cart = getCart();
    const container = document.getElementById("cart-items");
    const totalElement = document.getElementById("cart-total");

    if (!container) return;

    if (cart.length === 0) {
        container.innerHTML = '<p class="alert alert-info">Your cart is empty.</p>';
        totalElement.textContent = "0";
        return;
    }

    container.innerHTML = cart.map(product => `
        <div class="card p-3 mb-3">
            <div class="row align-items-center g-3">
                <div class="col-md-2 text-center">
                    <img src="${product.image}" alt="${product.name}"
                         class="cart-item-img rounded">
                </div>
                <div class="col-md-4">
                    <h5>${product.name}</h5>
                    <p class="mb-0">${product.price} TND / unit</p>
                </div>
                <div class="col-md-3">
                    <button class="btn btn-secondary"
                        onclick="changeQuantity(${product.id}, -1)">-</button>
                    <span class="mx-2">${product.quantity}</span>
                    <button class="btn btn-secondary"
                        onclick="changeQuantity(${product.id}, 1)">+</button>
                </div>
                <div class="col-md-3">
                    <strong>${product.price * product.quantity} TND</strong>
                    <button class="btn btn-danger btn-sm ms-2"
                        onclick="removeProduct(${product.id})">Remove</button>
                </div>
            </div>
        </div>
    `).join("");

    const total = cart.reduce(
        (sum, product) => sum + product.price * product.quantity, 0
    );

    totalElement.textContent = total;
}

function changeQuantity(id, amount) {
    let cart = getCart();
    const product = cart.find(p => p.id === id);

    if (!product) return;

    product.quantity += amount;

    if (product.quantity <= 0) {
        cart = cart.filter(p => p.id !== id);
    }

    saveCart(cart);
    displayCart();
    updateCartCount();
}

function removeProduct(id) {
    const cart = getCart().filter(p => p.id !== id);
    saveCart(cart);
    displayCart();
    updateCartCount();
}

document.addEventListener("DOMContentLoaded", displayCart);
