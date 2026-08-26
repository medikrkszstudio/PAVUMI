const orderButton = document.getElementById("orderButton");
const openOrderFromSection = document.getElementById("openOrderFromSection");

const orderModal = document.getElementById("orderModal");
const cartModal = document.getElementById("cartModal");
const favoritesModal = document.getElementById("favoritesModal");
const successModal = document.getElementById("successModal");

const closeModal = document.getElementById("closeModal");
const openCartFromModal = document.getElementById("openCartFromModal");
const successClose = document.getElementById("successClose");

const cartButton = document.getElementById("cartButton");
const favoriteButton = document.getElementById("favoriteButton");

const menuCartButton = document.getElementById("menuCartButton");
const menuFavoriteButton = document.getElementById("menuFavoriteButton");

const cartItems = document.getElementById("cartItems");
const cartEmpty = document.getElementById("cartEmpty");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");
const checkoutButton = document.getElementById("checkoutButton");

const favoritesItems = document.getElementById("favoritesItems");
const favoritesEmpty = document.getElementById("favoritesEmpty");
const favoriteCount = document.getElementById("favoriteCount");

const menuSearch = document.getElementById("menuSearch");
const clearSearch = document.getElementById("clearSearch");

const filterButtons = document.querySelectorAll(".filter-btn");
const menuCategories = document.querySelectorAll(".menu-category");
const productCards = document.querySelectorAll(".product-card");

const noResults = document.getElementById("noResults");
const orderNumber = document.getElementById("orderNumber");
const toast = document.getElementById("toast");

let cart = [];
let favorites = [];


/* =========================
   PARA FORMAT
========================= */

function formatPrice(price) {
    return `₺${Number(price).toLocaleString("tr-TR")}`;
}


/* =========================
   TOAST
========================= */

function showToast(message) {
    if (!toast) return;

    toast.textContent = message;
    toast.classList.add("show");

    setTimeout(() => {
        toast.classList.remove("show");
    }, 2200);
}


/* =========================
   BODY KILIDI
========================= */

function lockBody() {
    document.body.classList.add("modal-open");
}


function unlockBody() {
    const activeModal = document.querySelector(".modal.active");

    if (!activeModal) {
        document.body.classList.remove("modal-open");
    }
}


/* =========================
   MODAL ISLEMLERI
========================= */

function openModal(modal) {
    if (!modal) return;

    modal.classList.add("active");
    lockBody();
}


function closeModalWindow(modal) {
    if (!modal) return;

    modal.classList.remove("active");

    setTimeout(() => {
        unlockBody();
    }, 250);
}


/* =========================
   SIPARIS MODALINI AC
========================= */

if (orderButton) {
    orderButton.addEventListener("click", () => {
        openModal(orderModal);
    });
}


if (openOrderFromSection) {
    openOrderFromSection.addEventListener("click", () => {
        openModal(orderModal);
    });
}


if (closeModal) {
    closeModal.addEventListener("click", () => {
        closeModalWindow(orderModal);
    });
}


if (openCartFromModal) {
    openCartFromModal.addEventListener("click", () => {
        closeModalWindow(orderModal);

        setTimeout(() => {
            openModal(cartModal);
        }, 250);
    });
}


/* =========================
   SEPETI AC
========================= */

if (cartButton) {
    cartButton.addEventListener("click", () => {
        openModal(cartModal);
    });
}


if (menuCartButton) {
    menuCartButton.addEventListener("click", () => {
        openModal(cartModal);
    });
}


/* =========================
   FAVORILERI AC
========================= */

if (favoriteButton) {
    favoriteButton.addEventListener("click", () => {
        openModal(favoritesModal);
    });
}


if (menuFavoriteButton) {
    menuFavoriteButton.addEventListener("click", () => {
        openModal(favoritesModal);
    });
}


/* =========================
   DATA-CLOSE ILE MODAL KAPAT
========================= */

document.querySelectorAll("[data-close]").forEach((button) => {
    button.addEventListener("click", () => {
        const modalId = button.dataset.close;
        const modal = document.getElementById(modalId);

        closeModalWindow(modal);
    });
});


/* =========================
   MODAL DISINA TIKLAYINCA KAPAT
========================= */

document.querySelectorAll(".modal").forEach((modal) => {
    modal.addEventListener("click", (event) => {
        if (event.target === modal) {
            closeModalWindow(modal);
        }
    });
});


/* =========================
   ESC ILE KAPAT
========================= */

document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;

    document.querySelectorAll(".modal.active").forEach((modal) => {
        closeModalWindow(modal);
    });
});


/* =========================
   FAVORI SAYISI
========================= */

function updateFavoriteCount() {
    if (favoriteCount) {
        favoriteCount.textContent = favorites.length;
    }
}


/* =========================
   FAVORILERI GOSTER
========================= */

function renderFavorites() {
    if (!favoritesItems || !favoritesEmpty) return;

    favoritesItems.innerHTML = "";

    if (favorites.length === 0) {
        favoritesEmpty.style.display = "block";
        return;
    }

    favoritesEmpty.style.display = "none";

    favorites.forEach((favorite) => {
        const item = document.createElement("div");

        item.className = "panel-item";

        item.innerHTML = `
            <div class="panel-item-main">
                <h4>${favorite.icon || "♥"} ${favorite.name}</h4>

                <p>${favorite.description}</p>

                <div class="panel-item-price">
                    ${formatPrice(favorite.price)}
                </div>
            </div>

            <button
                class="remove-item"
                data-remove-favorite="${favorite.id}"
                type="button"
                aria-label="Favorilerden kaldır"
            >
                ×
            </button>
        `;

        favoritesItems.appendChild(item);
    });
}


/* =========================
   FAVORI EKLE / CIKAR
========================= */

function toggleFavorite(card) {
    if (!card) return;

    const name = card.dataset.name || "";
    const heart = card.querySelector(".favorite-card-btn");

    const index = favorites.findIndex(
        (favorite) => favorite.name === name
    );

    if (index !== -1) {
        favorites.splice(index, 1);

        if (heart) {
            heart.classList.remove("active");
            heart.textContent = "♡";
        }

        showToast("Favorilerden kaldırıldı.");
    } else {
        favorites.push({
            id: Date.now() + Math.random(),
            name: card.dataset.name || "Ürün",
            price: Number(card.dataset.price || 0),
            description: card.querySelector("p")
                ? card.querySelector("p").textContent.trim()
                : "",
            icon: card.dataset.icon || "☕"
        });

        if (heart) {
            heart.classList.add("active");
            heart.textContent = "♥";
        }

        showToast("Favorilere eklendi ♥");
    }

    updateFavoriteCount();
    renderFavorites();
}


document.querySelectorAll(".favorite-card-btn").forEach((button) => {
    button.addEventListener("click", () => {
        const card = button.closest(".product-card");

        toggleFavorite(card);
    });
});


/* =========================
   FAVORI SIL
========================= */

if (favoritesItems) {
    favoritesItems.addEventListener("click", (event) => {
        const button = event.target.closest("[data-remove-favorite]");

        if (!button) return;

        const id = Number(button.dataset.removeFavorite);

        const favorite = favorites.find(
            (item) => item.id === id
        );

        if (!favorite) return;

        favorites = favorites.filter(
            (item) => item.id !== id
        );

        productCards.forEach((card) => {
            if (card.dataset.name === favorite.name) {
                const heart = card.querySelector(".favorite-card-btn");

                if (heart) {
                    heart.classList.remove("active");
                    heart.textContent = "♡";
                }
            }
        });

        updateFavoriteCount();
        renderFavorites();

        showToast("Favorilerden kaldırıldı.");
    });
}


/* =========================
   URUN SECENEKLERINI AL
   Tum select kutularini otomatik algilar
========================= */

function getProductOptions(card) {
    if (!card) return "";

    const selects = card.querySelectorAll("select");

    const options = Array.from(selects)
        .map((select) => select.value.trim())
        .filter((value) => {
            return (
                value !== "" &&
                value.toLocaleLowerCase("tr-TR") !== "seçiniz" &&
                value.toLocaleLowerCase("tr-TR") !== "seciniz"
            );
        });

    return options.join(" • ");
}


/* =========================
   SEPETE EKLE
========================= */

function addToCart(card) {
    if (!card) return;

    const name = card.dataset.name || "Ürün";
    const price = Number(card.dataset.price || 0);
    const options = getProductOptions(card);
    const icon = card.dataset.icon || "☕";

    const cartKey = `${name}-${options}`;

    const existingItem = cart.find(
        (item) => item.cartKey === cartKey
    );

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: Date.now() + Math.random(),
            cartKey,
            name,
            price,
            options,
            icon,
            quantity: 1
        });
    }

    updateCart();

    const button = card.querySelector(".add-cart-btn");

    if (button) {
        const originalText =
            button.dataset.originalText || button.textContent;

        button.dataset.originalText = originalText;
        button.textContent = "Eklendi ✓";
        button.disabled = true;

        setTimeout(() => {
            button.textContent = originalText;
            button.disabled = false;
        }, 900);
    }

    showToast(`${name} sepete eklendi.`);
}


document.querySelectorAll(".add-cart-btn").forEach((button) => {
    button.addEventListener("click", () => {
        const card = button.closest(".product-card");

        addToCart(card);
    });
});


/* =========================
   SEPETI GUNCELLE
========================= */

function updateCart() {
    const totalQuantity = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

    const totalPrice = cart.reduce(
        (total, item) => {
            return total + item.price * item.quantity;
        },
        0
    );

    if (cartCount) {
        cartCount.textContent = totalQuantity;
    }

    if (cartTotal) {
        cartTotal.textContent = formatPrice(totalPrice);
    }

    if (checkoutButton) {
        checkoutButton.disabled = cart.length === 0;
    }

    renderCart();
}


/* =========================
   SEPETI CIZ
========================= */

function renderCart() {
    if (!cartItems || !cartEmpty) return;

    cartItems.innerHTML = "";

    if (cart.length === 0) {
        cartEmpty.style.display = "block";
        return;
    }

    cartEmpty.style.display = "none";

    cart.forEach((item) => {
        const itemElement = document.createElement("div");

        itemElement.className = "panel-item";

        itemElement.innerHTML = `
            <div class="panel-item-main">
                <h4>${item.icon || "☕"} ${item.name}</h4>

                ${
                    item.options
                        ? `<p>${item.options}</p>`
                        : ""
                }

                <div class="panel-item-price">
                    ${formatPrice(item.price * item.quantity)}
                </div>

                <div class="quantity-controls">
                    <button
                        type="button"
                        data-decrease="${item.id}"
                        aria-label="Adet azalt"
                    >
                        −
                    </button>

                    <strong>${item.quantity}</strong>

                    <button
                        type="button"
                        data-increase="${item.id}"
                        aria-label="Adet artır"
                    >
                        +
                    </button>
                </div>
            </div>

            <button
                class="remove-item"
                data-remove-cart="${item.id}"
                type="button"
                aria-label="Ürünü sepetten kaldır"
            >
                ×
            </button>
        `;

        cartItems.appendChild(itemElement);
    });
}


/* =========================
   SEPET KONTROLLERI
========================= */

if (cartItems) {
    cartItems.addEventListener("click", (event) => {
        const increaseButton =
            event.target.closest("[data-increase]");

        const decreaseButton =
            event.target.closest("[data-decrease]");

        const removeButton =
            event.target.closest("[data-remove-cart]");


        /* ADET ARTIR */

        if (increaseButton) {
            const id = Number(
                increaseButton.dataset.increase
            );

            const item = cart.find(
                (cartItem) => cartItem.id === id
            );

            if (item) {
                item.quantity += 1;
                updateCart();
            }

            return;
        }


        /* ADET AZALT */

        if (decreaseButton) {
            const id = Number(
                decreaseButton.dataset.decrease
            );

            const item = cart.find(
                (cartItem) => cartItem.id === id
            );

            if (item) {
                item.quantity -= 1;

                if (item.quantity <= 0) {
                    cart = cart.filter(
                        (cartItem) => cartItem.id !== id
                    );
                }

                updateCart();
            }

            return;
        }


        /* URUNU SIL */

        if (removeButton) {
            const id = Number(
                removeButton.dataset.removeCart
            );

            cart = cart.filter(
                (cartItem) => cartItem.id !== id
            );

            updateCart();

            showToast("Ürün sepetten kaldırıldı.");
        }
    });
}


/* =========================
   SIPARISI TAMAMLA
========================= */

if (checkoutButton) {
    checkoutButton.addEventListener("click", () => {
        if (cart.length === 0) {
            showToast(
                "Önce sepete en az bir ürün eklemelisin."
            );

            return;
        }

        const number = Math.floor(
            1000 + Math.random() * 9000
        );

        if (orderNumber) {
            orderNumber.textContent =
                `Sipariş No: PAV-${number}`;
        }

        closeModalWindow(cartModal);

        setTimeout(() => {
            openModal(successModal);
        }, 300);

        cart = [];

        updateCart();
    });
}


/* =========================
   BASARI MODALINI KAPAT
========================= */

if (successClose) {
    successClose.addEventListener("click", () => {
        closeModalWindow(successModal);
    });
}


/* =========================
   KATEGORI FILTRELERI
========================= */

filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
        filterButtons.forEach((item) => {
            item.classList.remove("active");
        });

        button.classList.add("active");

        searchProducts();
    });
});


/* =========================
   ARAMA + KATEGORI FILTRELEME
========================= */

function searchProducts() {
    const searchValue = menuSearch
        ? menuSearch.value
            .trim()
            .toLocaleLowerCase("tr-TR")
        : "";

    const activeFilterButton =
        document.querySelector(".filter-btn.active");

    const currentFilter = activeFilterButton
        ? activeFilterButton.dataset.filter
        : "all";

    let visibleCount = 0;


    productCards.forEach((card) => {
        const text = card.textContent
            .toLocaleLowerCase("tr-TR");

        const name = (card.dataset.name || "")
            .toLocaleLowerCase("tr-TR");

        const matchesSearch =
            text.includes(searchValue) ||
            name.includes(searchValue);

        const matchesCategory =
            currentFilter === "all" ||
            card.dataset.category === currentFilter;


        if (matchesSearch && matchesCategory) {
            card.style.display = "flex";
            visibleCount += 1;
        } else {
            card.style.display = "none";
        }
    });


    menuCategories.forEach((category) => {
        const cards = category.querySelectorAll(
            ".product-card"
        );

        const visibleCards = Array.from(cards).filter(
            (card) => card.style.display !== "none"
        );

        if (visibleCards.length === 0) {
            category.classList.add("hidden");
        } else {
            category.classList.remove("hidden");
        }
    });


    if (noResults) {
        noResults.classList.toggle(
            "active",
            visibleCount === 0
        );
    }
}


/* =========================
   ARAMA INPUT
========================= */

if (menuSearch) {
    menuSearch.addEventListener("input", () => {
        searchProducts();
    });
}


/* =========================
   ARAMAYI TEMIZLE
========================= */

if (clearSearch) {
    clearSearch.addEventListener("click", () => {
        if (!menuSearch) return;

        menuSearch.value = "";

        searchProducts();

        menuSearch.focus();
    });
}


/* =========================
   MENU SLIDER OKLARI
========================= */

document.querySelectorAll(".slider-arrow").forEach((button) => {
    button.addEventListener("click", () => {
        const sliderId = button.dataset.slider;

        const direction = Number(
            button.dataset.direction
        );

        const slider =
            document.getElementById(sliderId);

        if (!slider) return;

        slider.scrollBy({
            left: direction * 500,
            behavior: "smooth"
        });
    });
});


/* =========================
   SAYFA ICI YUMUSAK GECIS
========================= */

document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
        const targetId = link.getAttribute("href");

        if (!targetId || targetId === "#") {
            return;
        }

        const target =
            document.querySelector(targetId);

        if (!target) return;

        event.preventDefault();

        target.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    });
});


/* =========================
   SAYFA ILK ACILIS
========================= */

updateCart();
updateFavoriteCount();
renderFavorites();
searchProducts();