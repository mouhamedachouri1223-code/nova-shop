
// NOVA SHOP - PRODUCTS & FILTERING

function displayProducts(list) {
    const container = document.getElementById("products-list");
    if (!container) return;

    if (list.length === 0) {
        container.innerHTML = '<p class="text-center text-muted my-4">No products found.</p>';
        return;
    }

    container.innerHTML = list.map(product => `
        <div class="col-md-4">
            <div class="product-card">
                <img src="${product.image}" alt="${product.name}">
                <div class="p-3">
                    <span class="badge bg-secondary mb-2">${product.category}</span>
                    <h5>${product.name}</h5>
                    <h5 class="text-warning">${product.price} TND</h5>
                    <button class="btn btn-dark w-100 mt-2"
                        onclick="addToCart(${product.id})">
                        Add to Cart
                    </button>
                </div>
            </div>
        </div>
    `).join("");
}

function filterProducts() {
    const search = document.getElementById("search").value.toLowerCase();
    const category = document.getElementById("category").value;

    const filtered = products.filter(product => {
        const matchesName = product.name.toLowerCase().includes(search);
        const matchesCategory = category === "all" || product.category === category;
        return matchesName && matchesCategory;
    });

    displayProducts(filtered);
}

document.addEventListener("DOMContentLoaded", () => {
    displayProducts(products);

    document.getElementById("search").addEventListener("input", filterProducts);
    document.getElementById("category").addEventListener("change", filterProducts);
});
