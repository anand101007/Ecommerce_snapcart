// ----------------------------
// GLOBAL DATA
// ----------------------------
const products = [
    {
        id: 1,
        name: "RGB Gaming Keyboard",
        price: 1999,
        category: "electronics",
        image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8"
    },
    {
          id: 2,
          name: "Wireless Bass Headphones",
          price: 1899,
          category: "electronics",
          image: "https://images.pexels.com/photos/374777/pexels-photo-374777.jpeg"
    },
    {
        id: 3,
        name: "Futuristic Smartwatch",
        price: 3999,
        category: "electronics",
        image: "https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b"
    },
    {
        id: 4,
        name: "Streetwear Neon Jacket",
        price: 2999,
        category: "fashion",
        image: "https://images.pexels.com/photos/7691091/pexels-photo-7691091.jpeg"
    },
    {
        id: 5,
        name: "Comfort Running Shoes",
        price: 2499,
        category: "fashion",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff"
    },
    {
        id: 6,
        name: "Urban Hoodie",
        price: 1499,
        category: "fashion",
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab"
    }
];


let cart = [];

// ----------------------------
// PAGE NAVIGATION
// ----------------------------
function showPage(pageId) {
    document.querySelectorAll(".page").forEach(p => p.style.display = "none");
    document.getElementById(pageId).style.display = "block";

    window.scrollTo(0, 0);
}

document.querySelectorAll("[data-page]").forEach(btn => {
    btn.addEventListener("click", () => {
        const page = btn.getAttribute("data-page");
        showPage(page);
    });
});

// ----------------------------
// THEME TOGGLE
// ----------------------------
const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("light-mode");

    themeToggle.innerText = 
        document.body.classList.contains("light-mode")
        ? "☀ Light Mode"
        : "🌙 Dark Mode";
});

// ----------------------------
// LOAD PRODUCTS ON HOME PAGE
// ----------------------------
function loadProducts() {
    const container = document.getElementById("productList");
    container.innerHTML = "";

    products.forEach(item => {
        container.innerHTML += `
            <div class="product-card" onclick="openProduct(${item.id})">
                <img src="${item.image}" alt="${item.name}">
                <h3>${item.name}</h3>
                <p>₹${item.price}</p>
            </div>
        `;
    });
}

loadProducts();

// ----------------------------
// CATEGORY FILTER
// ----------------------------
function filterCategory(cat) {
    const container = document.getElementById("productList");
    container.innerHTML = "";

    products
        .filter(p => p.category === cat || cat === "all")
        .forEach(item => {
            container.innerHTML += `
                <div class="product-card" onclick="openProduct(${item.id})">
                    <img src="${item.image}">
                    <h3>${item.name}</h3>
                    <p>₹${item.price}</p>
                </div>
            `;
        });
}

// ----------------------------
// PRODUCT DETAILS PAGE
// ----------------------------
function openProduct(id) {
    const product = products.find(p => p.id === id);

    document.getElementById("detailImage").src = product.image;
    document.getElementById("detailName").innerText = product.name;
    document.getElementById("detailPrice").innerText = "₹" + product.price;

    document.getElementById("addToCartBtn").onclick = () => addToCart(id);

    showPage("productDetails");
}

// ----------------------------
// ADD TO CART
// ----------------------------
function addToCart(id) {
    const item = products.find(p => p.id === id);
    cart.push(item);

    alert("Added to cart!");
    updateCartUI();
}

// ----------------------------
// UPDATE CART PAGE
// ----------------------------
function updateCartUI() {
    const container = document.getElementById("cartItems");
    container.innerHTML = "";

    if (cart.length === 0) {
        container.innerHTML = "<p>Your cart is empty.</p>";
        document.getElementById("checkoutBtn").style.display = "none";
        return;
    }

    let total = 0;

    cart.forEach((item, index) => {
        total += item.price;

        container.innerHTML += `
            <div class="cart-item">
                <img src="${item.image}">
                <div>
                    <h3>${item.name}</h3>
                    <p>₹${item.price}</p>
                </div>
                <button onclick="removeFromCart(${index})">❌</button>
            </div>
        `;
    });

    document.getElementById("cartTotal").innerText = "Total: ₹" + total;
    document.getElementById("checkoutBtn").style.display = "block";
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartUI();
}

// ----------------------------
// CHECKOUT
// ----------------------------
document.getElementById("checkoutBtn").addEventListener("click", () => {
    showPage("checkoutPage");
});

// ----------------------------
// PAYMENT PAGE
// ----------------------------
document.getElementById("payNowBtn").addEventListener("click", () => {
    showPage("paymentPage");
});

// ----------------------------
// LOGIN / REGISTER
// ----------------------------
document.getElementById("goToRegister").addEventListener("click", () => {
    showPage("registerPage");
});

document.getElementById("goToLogin").addEventListener("click", () => {
    showPage("loginPage");
});
