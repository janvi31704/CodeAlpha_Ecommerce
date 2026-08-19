const API_URL = "http://localhost:5000/api/products";

// ===============================
// GLOBAL DATA
// ===============================

let products = [];
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// ===============================
// DOM ELEMENTS
// ===============================

const productContainer = document.getElementById("productContainer");
const cartCount = document.getElementById("cartCount");

const cartModal = document.getElementById("cartModal");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");

const authModal = document.getElementById("authModal");
const authBtn = document.getElementById("authBtn");

const loginSection = document.getElementById("loginSection");
const registerSection = document.getElementById("registerSection");

const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");

const checkoutBtn = document.getElementById("checkoutBtn");

const ordersBtn = document.getElementById("ordersBtn");
const ordersModal = document.getElementById("ordersModal");
const ordersContainer = document.getElementById("ordersContainer");

// ===============================
// PRODUCTS
// ===============================

async function loadProducts() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Failed to load products");
        }

        products = await response.json();

        displayProducts();

    } catch (error) {
        console.error("Product loading error:", error);

        productContainer.innerHTML =
            "<p>Unable to load products. Make sure the backend is running.</p>";
    }
}

function displayProducts() {

    if (products.length === 0) {
        productContainer.innerHTML = "<p>No products available.</p>";
        return;
    }

    productContainer.innerHTML = products.map(product => `
        <div class="product-card">

            <img
                src="${product.image}"
                alt="${product.name}"
            >

            <div class="product-info">

                <h3>${product.name}</h3>

                <p class="category">
                    ${product.category}
                </p>

                <p>
                    ${product.description}
                </p>

                <div class="price">
                    ₹${product.price}
                </div>

                <button
                    class="add-cart"
                    onclick="addToCart('${product._id}')"
                >
                    Add to Cart
                </button>

            </div>

        </div>
    `).join("");
}

// ===============================
// CART
// ===============================

function addToCart(productId) {

    const product = products.find(
        product => product._id === productId
    );

    if (!product) {
        return;
    }

    const existing = cart.find(
        item => item._id === productId
    );

    if (existing) {

        existing.quantity++;

    } else {

        cart.push({
            ...product,
            quantity: 1
        });

    }

    saveCart();

    alert(`${product.name} added to cart!`);
}

function saveCart() {

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

    updateCartCount();
}

function updateCartCount() {

    const count = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

    cartCount.textContent = count;
}

function displayCart() {

    if (cart.length === 0) {

        cartItems.innerHTML =
            "<p>Your cart is empty.</p>";

        cartTotal.textContent = "0";

        return;
    }

    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">

            <div>

                <strong>
                    ${item.name}
                </strong>

                <p>
                    ₹${item.price} × ${item.quantity}
                </p>

            </div>

            <button
                onclick="removeFromCart('${item._id}')"
            >
                Remove
            </button>

        </div>
    `).join("");

    const total = cart.reduce(
        (sum, item) =>
            sum + item.price * item.quantity,
        0
    );

    cartTotal.textContent = total;
}

function removeFromCart(productId) {

    cart = cart.filter(
        item => item._id !== productId
    );

    saveCart();

    displayCart();
}

// ===============================
// CART MODAL
// ===============================

document
    .getElementById("cartBtn")
    .addEventListener("click", () => {

        displayCart();

        cartModal.style.display = "block";
    });

document
    .getElementById("closeCart")
    .addEventListener("click", () => {

        cartModal.style.display = "none";
    });

// ===============================
// AUTH MODAL
// ===============================

authBtn.addEventListener("click", () => {

    authModal.style.display = "block";
});

document
    .getElementById("closeAuth")
    .addEventListener("click", () => {

        authModal.style.display = "none";
    });

document
    .getElementById("showRegister")
    .addEventListener("click", () => {

        loginSection.style.display = "none";

        registerSection.style.display = "block";
    });

document
    .getElementById("showLogin")
    .addEventListener("click", () => {

        registerSection.style.display = "none";

        loginSection.style.display = "block";
    });

// ===============================
// REGISTER
// ===============================

registerForm.addEventListener(
    "submit",
    async (event) => {

        event.preventDefault();

        const name =
            document.getElementById(
                "registerName"
            ).value;

        const email =
            document.getElementById(
                "registerEmail"
            ).value;

        const password =
            document.getElementById(
                "registerPassword"
            ).value;

        try {

            const response = await fetch(
                "http://localhost:5000/api/auth/register",
                {
                    method: "POST",

                    headers: {
                        "Content-Type":
                            "application/json"
                    },

                    body: JSON.stringify({
                        name,
                        email,
                        password
                    })
                }
            );

            const data = await response.json();

            if (!response.ok) {

                alert(data.message);

                return;
            }

            alert(
                "Registration successful! Please login."
            );

            registerForm.reset();

            registerSection.style.display =
                "none";

            loginSection.style.display =
                "block";

        } catch (error) {

            console.error(
                "Registration error:",
                error
            );

            alert(
                "Registration failed."
            );
        }
    }
);

// ===============================
// LOGIN
// ===============================

loginForm.addEventListener(
    "submit",
    async (event) => {

        event.preventDefault();

        const email =
            document.getElementById(
                "loginEmail"
            ).value;

        const password =
            document.getElementById(
                "loginPassword"
            ).value;

        try {

            const response = await fetch(
                "http://localhost:5000/api/auth/login",
                {
                    method: "POST",

                    headers: {
                        "Content-Type":
                            "application/json"
                    },

                    body: JSON.stringify({
                        email,
                        password
                    })
                }
            );

            const data = await response.json();

            if (!response.ok) {

                alert(data.message);

                return;
            }

            localStorage.setItem(
                "token",
                data.token
            );

            localStorage.setItem(
                "user",
                JSON.stringify(data.user)
            );

            alert(
                `Welcome, ${data.user.name}!`
            );

            authModal.style.display = "none";

            authBtn.textContent =
                `Hi, ${data.user.name}`;

            loginForm.reset();

        } catch (error) {

            console.error(
                "Login error:",
                error
            );

            alert(
                "Login failed."
            );
        }
    }
);

// ===============================
// CHECKOUT / CREATE ORDER
// ===============================

checkoutBtn.addEventListener(
    "click",
    async () => {

        console.log("Checkout button clicked");

        if (cart.length === 0) {

            alert(
                "Your cart is empty."
            );

            return;
        }

        const token =
            localStorage.getItem("token");

        if (!token) {

            alert(
                "Please login before placing an order."
            );

            authModal.style.display =
                "block";

            return;
        }

        const items = cart.map(item => ({
            product: item._id,
            name: item.name,
            price: item.price,
            quantity: item.quantity
        }));

        const totalAmount = cart.reduce(
            (sum, item) =>
                sum + item.price * item.quantity,
            0
        );

        try {

            console.log(
                "Sending order:",
                {
                    items,
                    totalAmount
                }
            );

            const response = await fetch(
                "http://localhost:5000/api/orders",
                {
                    method: "POST",

                    headers: {
                        "Content-Type":
                            "application/json",

                        "Authorization":
                            `Bearer ${token}`
                    },

                    body: JSON.stringify({
                        items,
                        totalAmount
                    })
                }
            );

            const data = await response.json();

            console.log(
                "Order response:",
                data
            );

            if (!response.ok) {

                alert(
                    data.message ||
                    "Failed to place order."
                );

                return;
            }

            alert(
                `Order placed successfully!\nOrder ID: ${data.order._id}`
            );

            cart = [];

            saveCart();

            displayCart();

            cartModal.style.display =
                "none";

        } catch (error) {

            console.error(
                "Order error:",
                error
            );

            alert(
                "Unable to place order."
            );
        }
    }
);

// ===============================
// CLOSE MODALS WHEN CLICKING OUTSIDE
// ===============================

window.addEventListener(
    "click",
    (event) => {

        if (event.target === cartModal) {

            cartModal.style.display =
                "none";
        }

        if (event.target === authModal) {

            authModal.style.display =
                "none";
        }
    }
);

// ===============================
// MY ORDERS
// ===============================

ordersBtn.addEventListener("click", async () => {

    const token = localStorage.getItem("token");

    if (!token) {
        alert("Please login to view your orders.");
        authModal.style.display = "block";
        return;
    }

    ordersModal.style.display = "block";

    ordersContainer.innerHTML =
        "<p>Loading orders...</p>";

    try {

        const response = await fetch(
            "http://localhost:5000/api/orders/my-orders",
            {
                method: "GET",
                headers: {
                    "Authorization": `Bearer ${token}`
                }
            }
        );

        const orders = await response.json();

        if (!response.ok) {
            ordersContainer.innerHTML =
                `<p>${orders.message || "Unable to load orders."}</p>`;
            return;
        }

        if (orders.length === 0) {
            ordersContainer.innerHTML =
                "<p>You haven't placed any orders yet.</p>";
            return;
        }

        ordersContainer.innerHTML = orders.map(order => `
            <div class="order-card">

                <h3>Order #${order._id.slice(-6)}</h3>

                <p>
                    <strong>Date:</strong>
                    ${new Date(order.createdAt).toLocaleDateString()}
                </p>

                <p>
                    <strong>Status:</strong>
                    <span class="order-status">
                        ${order.status}
                    </span>
                </p>

                <div class="order-items">
                    ${order.items.map(item => `
                        <div class="order-item">
                            <span>
                                ${item.name} × ${item.quantity}
                            </span>

                            <span>
                                ₹${item.price * item.quantity}
                            </span>
                        </div>
                    `).join("")}
                </div>

                <div class="order-total">
                    Total: ₹${order.totalAmount}
                </div>

            </div>
        `).join("");

    } catch (error) {

        console.error("Orders error:", error);

        ordersContainer.innerHTML =
            "<p>Unable to load orders.</p>";
    }
});

document
    .getElementById("closeOrders")
    .addEventListener("click", () => {

        ordersModal.style.display = "none";
    });

// ===============================
// INITIALIZE
// ===============================

updateCartCount();

loadProducts();