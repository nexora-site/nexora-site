
let cart = JSON.parse(localStorage.getItem("nexoraCart")) || [];

function addToCart(name, price) {
    cart.push({ name, price });
    updateCart();
    showToast(name + " добавлен в корзину");
}

function showToast(message) {
    let toast = document.getElementById("toast-notification");

    if (!toast) {
        toast = document.createElement("div");
        toast.id = "toast-notification";
        toast.className = "toast-notification";
        document.body.appendChild(toast);
    }

    toast.textContent = "✓ " + message;
    toast.classList.add("show");

    clearTimeout(window.toastTimer);

    window.toastTimer = setTimeout(() => {
        toast.classList.remove("show");
    }, 2500);
}

function updateCart() {
        localStorage.setItem("nexoraCart", JSON.stringify(cart));
    document.getElementById("cart-count").textContent = cart.length;

    const items = document.getElementById("cart-items");
    const totalElement = document.getElementById("cart-total");

    items.innerHTML = "";

    cart.forEach((item, index) => {
        items.innerHTML += `
            <div class="cart-item">
                <div>
                    <strong>${item.name}</strong>
                    <p>${item.price.toLocaleString("ru-RU")} ₽</p>
                </div>
                <button onclick="removeFromCart(${index})">Удалить</button>
            </div>
        `;
    });

    const total = cart.reduce((sum, item) => sum + item.price, 0);

    totalElement.textContent =
        total.toLocaleString("ru-RU") + " ₽";
}

function showCart() {
    document.getElementById("cart-modal").style.display = "flex";
    updateCart();
}

function closeCart() {
    document.getElementById("cart-modal").style.display = "none";
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCart();
}

function checkout() {
    if (cart.length === 0) {
        alert("Корзина пуста!");
        return;
    }

    alert("Это демонстрационный магазин. Реальное оформление заказов пока не подключено.");
}
function searchProducts() {
    const query = document
        .getElementById("product-search")
        .value.toLowerCase()
        .trim();

    const products = document.querySelectorAll(".product");

    products.forEach(product => {
        const name = product
            .querySelector("h3")
            .textContent.toLowerCase();

        const description = product
            .querySelector("p")
            .textContent.toLowerCase();

     const matches = name.includes(query) || description.includes(query);

product.style.display = matches ? "" : "none";

if (matches) {
    product.style.animation = "none";
    void product.offsetWidth;
    product.style.animation = "productAppear 0.4s ease both";
}
    });
}
function filterCategory(category, button) {
    const products = document.querySelectorAll(".product");

    products.forEach(product => {
        const productCategory = product
            .querySelector(".product-category")
            .textContent.toLowerCase();

        let show = category === "all";

        if (category === "audio" && productCategory === "audio") {
            show = true;
        }

        if (category === "phone" && productCategory === "smartphone") {
            show = true;
        }

        if (category === "watch" && productCategory === "smart watch") {
            show = true;
        }

        product.style.display = show ? "" : "none";

if (show) {
    product.style.animation = "none";
    void product.offsetWidth;
    product.style.animation = "productAppear 0.4s ease both";
}
    });

    document.querySelectorAll(".category").forEach(btn => {
        btn.classList.remove("active");
    });

    button.classList.add("active");

    document.getElementById("product-search").value = "";
}
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("active");
            revealObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15
});

function initReveal() {
    document.querySelectorAll(".reveal").forEach(element => {
        revealObserver.observe(element);
    });
}

initReveal();