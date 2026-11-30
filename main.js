
// NOVA SHOP - MAIN JAVASCRIPT

// Base de données des produits (6 produits : Electronics & Fashion)
const products = [
    {
        id: 1,
        name: "Wireless Headphones",
        category: "Electronics",
        price: 120,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600"
    },
    {
        id: 2,
        name: "Smart Watch",
        category: "Electronics",
        price: 180,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600"
    },
    {
        id: 3,
        name: "Sport Shoes",
        category: "Fashion",
        price: 150,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600"
    },
    {
        id: 4,
        name: "Studio Headphones Pro",
        category: "Electronics",
        price: 210,
        image: "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=600"
    },
    {
        id: 5,
        name: "Classic Sunglasses",
        category: "Fashion",
        price: 85,
        image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600"
    },
    {
        id: 6,
        name: "Urban Backpack",
        category: "Fashion",
        price: 110,
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600"
    }
];

// Récupérer le panier depuis localStorage
function getCart() {
    return JSON.parse(localStorage.getItem("cart")) || [];
}

// Sauvegarder le panier dans localStorage
function saveCart(cart) {
    localStorage.setItem("cart", JSON.stringify(cart));
}

// Ajouter un produit au panier
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    let cart = getCart();
    const existingProduct = cart.find(p => p.id === productId);

    if (existingProduct) {
        existingProduct.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    saveCart(cart);
    updateCartCount();
    alert(product.name + " added to your cart!");
}

// Mettre à jour le compteur du panier
function updateCartCount() {
    const cart = getCart();
    const total = cart.reduce((sum, product) => sum + product.quantity, 0);
    const counter = document.getElementById("cart-count");

    if (counter) {
        counter.textContent = total;
    }
}

// Afficher le nom du client connecté dans la Navbar (si connecté)
function updateNavbarUser() {
    const currentUser = JSON.parse(sessionStorage.getItem("currentUser"));
    const loginLink = document.querySelector('a[href="login.html"]');
    const registerLink = document.querySelector('a[href="register.html"]');

    if (currentUser && loginLink && registerLink) {
        registerLink.textContent = "Hi, " + currentUser.name;
        registerLink.href = "#";
        registerLink.classList.add("text-warning", "fw-bold");

        loginLink.textContent = "Logout";
        loginLink.href = "#";
        loginLink.addEventListener("click", function(e) {
            e.preventDefault();
            sessionStorage.removeItem("currentUser");
            window.location.reload();
        });
    }
}

// Exécution au chargement de la page
document.addEventListener("DOMContentLoaded", function() {
    updateCartCount();
    updateNavbarUser();
});
