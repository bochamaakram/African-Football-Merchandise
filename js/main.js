// Global variables
let cart = [];
let currentPage = 1;
const productsPerPage = 6;

// DOM Elements
const cartBtn = document.querySelector(".cart-btn");
const closeCartBtn = document.querySelector(".close-cart");
const overlay = document.getElementById("overlay");
const cartSidebar = document.getElementById("cart-sidebar");
const cartItemsContainer = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");
const cartCount = document.querySelector(".cart-count");

// Mock API data for news
const newsData = [
  {
    id: 1,
    title: "CAF Announces Host Cities for 2025 Africa Cup of Nations",
    date: "June 15, 2023",
    excerpt:
      "The Confederation of African Football has revealed the host cities for the upcoming 2025 AFCON tournament in Morocco.",
    image:
      "https://images.unsplash.com/photo-1599669454699-248893623440?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
  },
  {
    id: 2,
    title: "New CAF President Outlines Vision for African Football",
    date: "June 10, 2023",
    excerpt:
      "The newly elected CAF president shares ambitious plans to develop football across the continent.",
    image:
      "https://images.unsplash.com/photo-1575361204480-aadea25e6e68?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
  },
  {
    id: 3,
    title: "CAF Champions League Final Sets New Viewership Records",
    date: "June 5, 2023",
    excerpt:
      "This year's CAF Champions League final between Al Ahly and Wydad Casablanca broke viewership records across Africa.",
    image:
      "https://images.unsplash.com/photo-1529900748604-07564a03e7a6?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
  },
];

// Cart functionality
function initCart() {
  // Open cart
  if (cartBtn) {
    cartBtn.addEventListener("click", () => {
      cartSidebar.classList.add("active");
      overlay.classList.add("active");
    });
  }

  // Close cart
  if (closeCartBtn) {
    closeCartBtn.addEventListener("click", () => {
      cartSidebar.classList.remove("active");
      overlay.classList.remove("active");
    });
  }

  // Close cart when clicking overlay
  if (overlay) {
    overlay.addEventListener("click", () => {
      cartSidebar.classList.remove("active");
      overlay.classList.remove("active");
    });
  }
}

// Add to cart function
function addToCart(productId, quantity = 1) {
  const product = getProductById(productId);
  if (!product) return;

  const existingItem = cart.find((item) => item.id === productId);

  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    cart.push({
      id: product.id,
      title: product.title,
      price: product.price,
      image: product.image,
      quantity: quantity,
    });
  }

  updateCart();

  // Show cart sidebar if not already open
  if (cartSidebar && !cartSidebar.classList.contains("active")) {
    cartSidebar.classList.add("active");
    overlay.classList.add("active");
  }
}

// Remove from cart function
function removeFromCart(productId) {
  cart = cart.filter((item) => item.id !== productId);
  updateCart();
}

// Update quantity function
function updateQuantity(productId, change) {
  const item = cart.find((item) => item.id === productId);
  if (item) {
    item.quantity += change;
    if (item.quantity <= 0) {
      removeFromCart(productId);
    } else {
      updateCart();
    }
  }
}

// Update cart UI
function updateCart() {
  if (!cartItemsContainer) return;

  cartItemsContainer.innerHTML = "";
  let total = 0;
  let count = 0;

  cart.forEach((item) => {
    const itemTotal = item.price * item.quantity;
    total += itemTotal;
    count += item.quantity;

    const cartItem = document.createElement("div");
    cartItem.className = "cart-item";
    cartItem.innerHTML = `
            <div class="cart-item-image">
                <img src="${item.image}" alt="${item.title}">
            </div>
            <div class="cart-item-details">
                <div class="cart-item-title">${item.title}</div>
                <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                <div class="cart-item-quantity">
                    <button class="quantity-btn" onclick="updateQuantity(${
                      item.id
                    }, -1)">-</button>
                    <span>${item.quantity}</span>
                    <button class="quantity-btn" onclick="updateQuantity(${
                      item.id
                    }, 1)">+</button>
                </div>
                <button class="cart-item-remove" onclick="removeFromCart(${
                  item.id
                })">Remove</button>
            </div>
        `;
    cartItemsContainer.appendChild(cartItem);
  });

  if (cartTotal) cartTotal.textContent = `$${total.toFixed(2)}`;
  if (cartCount) cartCount.textContent = count;
}

// Display news
function displayNews() {
  const newsContainer = document.getElementById("news-container");
  if (!newsContainer) return;

  newsData.forEach((news) => {
    const newsCard = document.createElement("div");
    newsCard.className = "news-card";

    newsCard.innerHTML = `
            <div class="news-image">
                <img src="${news.image}" alt="${news.title}">
            </div>
            <div class="news-content">
                <div class="news-date">${news.date}</div>
                <h3>${news.title}</h3>
                <p>${news.excerpt}</p>
                <a href="#" class="read-more">Read More →</a>
            </div>
        `;

    newsContainer.appendChild(newsCard);
  });
}

// Initialize the page
document.addEventListener("DOMContentLoaded", () => {
  initCart();
  displayNews();
  updateCart(); // Initialize cart count
});
