// Mock API data for products
const productsData = [
  {
    id: 1,
    title: "Egypt National Team Home Jersey 2023",
    category: "jerseys",
    team: "egypt",
    price: 49.99,
    originalPrice: 59.99,
    image:
      "https://images.unsplash.com/photo-1529900748604-07564a03e7a6?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    images: [
      "https://images.unsplash.com/photo-1529900748604-07564a03e7a6?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1575361204480-aadea25e6e68?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    ],
    rating: 4.8,
    reviews: 124,
    badge: "Bestseller",
    description:
      "Official Egypt National Team home jersey for the 2023 season. Made with high-quality breathable fabric to keep you comfortable during the game. Features the team's traditional colors and logo.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Red", "White", "Black"],
  },
  {
    id: 2,
    title: "Senegal National Team Away Jersey",
    category: "jerseys",
    team: "senegal",
    price: 44.99,
    originalPrice: 54.99,
    image:
      "https://images.unsplash.com/photo-1575361204480-aadea25e6e68?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    images: [
      "https://images.unsplash.com/photo-1575361204480-aadea25e6e68?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1529900748604-07564a03e7a6?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    ],
    rating: 4.7,
    reviews: 89,
    badge: "New",
    description:
      "Official Senegal National Team away jersey. Features the team's vibrant colors and modern design. Made with moisture-wicking technology to keep you dry and comfortable.",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Green", "White", "Yellow"],
  },
  {
    id: 3,
    title: "CAF African Nations Championship T-Shirt",
    category: "t-shirts",
    team: "caf",
    price: 24.99,
    originalPrice: 29.99,
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    images: [
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1575361204480-aadea25e6e68?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1529900748604-07564a03e7a6?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    ],
    rating: 4.5,
    reviews: 67,
    description:
      "Commemorative T-shirt for the CAF African Nations Championship. Features the tournament logo and vibrant African-inspired design. Made from 100% cotton for maximum comfort.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Black", "White", "Navy Blue"],
  },
  {
    id: 4,
    title: "Morocco National Team Flag",
    category: "flags",
    team: "morocco",
    price: 14.99,
    originalPrice: 19.99,
    image:
      "https://images.unsplash.com/photo-1600250635743-5f5c8d0d8c58?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    images: [
      "https://images.unsplash.com/photo-1600250635743-5f5c8d0d8c58?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1575361204480-aadea25e6e68?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    ],
    rating: 4.6,
    reviews: 42,
    description:
      "Official Morocco National Team flag. Perfect for showing your support during matches and tournaments. Made from durable polyester with vibrant, fade-resistant colors.",
    sizes: ["Small", "Medium", "Large"],
    colors: ["Red", "Green"],
  },
  {
    id: 5,
    title: "Nigeria National Team Scarf",
    category: "accessories",
    team: "nigeria",
    price: 19.99,
    originalPrice: 24.99,
    image:
      "https://images.unsplash.com/photo-1594736797933-d0e02164bf56?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    images: [
      "https://images.unsplash.com/photo-1594736797933-d0e02164bf56?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1575361204480-aadea25e6e68?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    ],
    rating: 4.4,
    reviews: 38,
    badge: "Sale",
    description:
      "Official Nigeria National Team scarf. Made from soft, warm acrylic material. Features the team's colors and logo. Perfect for cold match days or as a fashion accessory.",
    sizes: ["One Size"],
    colors: ["Green", "White"],
  },
  {
    id: 6,
    title: "Algeria National Team Cap",
    category: "accessories",
    team: "algeria",
    price: 22.99,
    originalPrice: 27.99,
    image:
      "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    images: [
      "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1575361204480-aadea25e6e68?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    ],
    rating: 4.3,
    reviews: 51,
    description:
      "Official Algeria National Team cap. Features an adjustable strap for perfect fit. Made from durable cotton twill with embroidered team logo. Perfect for sunny match days.",
    sizes: ["One Size"],
    colors: ["Green", "White", "Red"],
  },
  {
    id: 7,
    title: "Ghana National Team Hoodie",
    category: "t-shirts",
    team: "ghana",
    price: 39.99,
    originalPrice: 49.99,
    image:
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    images: [
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1575361204480-aadea25e6e68?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    ],
    rating: 4.7,
    reviews: 73,
    badge: "Popular",
    description:
      "Official Ghana National Team hoodie. Made from soft, comfortable cotton blend. Features a front pocket and adjustable drawstring hood. Perfect for cooler weather or casual wear.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Black", "Yellow", "Green"],
  },
  {
    id: 8,
    title: "Cameroon National Team Soccer Ball",
    category: "accessories",
    team: "cameroon",
    price: 29.99,
    originalPrice: 34.99,
    image:
      "https://images.unsplash.com/photo-1614632537197-38a17061c2bd?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    images: [
      "https://images.unsplash.com/photo-1614632537197-38a17061c2bd?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1575361204480-aadea25e6e68?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    ],
    rating: 4.9,
    reviews: 96,
    description:
      "Official Cameroon National Team soccer ball. Features the team's colors and logo. Made with durable synthetic leather for optimal performance and longevity.",
    sizes: ["Size 5"],
    colors: ["Green", "Red", "Yellow"],
  },
];

// Get product by ID
function getProductById(id) {
  return productsData.find((product) => product.id === id);
}

// Filter products
function initProductFilters() {
  const filterBtns = document.querySelectorAll(".filter-btn");
  const productsContainer = document.getElementById("products-container");
  const paginationContainer = document.getElementById("pagination");

  if (!filterBtns.length || !productsContainer) return;

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      // Remove active class from all buttons
      filterBtns.forEach((b) => b.classList.remove("active"));
      // Add active class to clicked button
      btn.classList.add("active");

      const filter = btn.getAttribute("data-filter");
      currentPage = 1;
      displayProducts(filter);
    });
  });

  // Initial display
  displayProducts("all");
}

// Display products with pagination
function displayProducts(filter = "all") {
  const productsContainer = document.getElementById("products-container");
  const paginationContainer = document.getElementById("pagination");

  if (!productsContainer) return;

  productsContainer.innerHTML = "";

  const filteredProducts =
    filter === "all"
      ? productsData
      : productsData.filter((product) => product.category === filter);

  // Calculate pagination
  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);
  const startIndex = (currentPage - 1) * productsPerPage;
  const endIndex = startIndex + productsPerPage;
  const paginatedProducts = filteredProducts.slice(startIndex, endIndex);

  // Display products
  paginatedProducts.forEach((product) => {
    const productCard = document.createElement("div");
    productCard.className = "product-card";

    let badgeHtml = "";
    if (product.badge) {
      badgeHtml = `<div class="product-badge">${product.badge}</div>`;
    }

    let originalPriceHtml = "";
    if (product.originalPrice) {
      originalPriceHtml = `<span class="original-price">$${product.originalPrice.toFixed(
        2
      )}</span>`;
    }

    let ratingHtml = "";
    for (let i = 1; i <= 5; i++) {
      if (i <= Math.floor(product.rating)) {
        ratingHtml += '<i class="fas fa-star"></i>';
      } else if (
        i === Math.ceil(product.rating) &&
        !Number.isInteger(product.rating)
      ) {
        ratingHtml += '<i class="fas fa-star-half-alt"></i>';
      } else {
        ratingHtml += '<i class="far fa-star"></i>';
      }
    }

    productCard.innerHTML = `
            ${badgeHtml}
            <div class="product-image">
                <img src="${product.image}" alt="${product.title}">
                <div class="product-actions">
                    <button onclick="viewProduct(${
                      product.id
                    })"><i class="fas fa-eye"></i></button>
                    <button><i class="far fa-heart"></i></button>
                    <button><i class="fas fa-sync-alt"></i></button>
                </div>
            </div>
            <div class="product-info">
                <div class="product-category">${
                  product.category.charAt(0).toUpperCase() +
                  product.category.slice(1)
                }</div>
                <div class="product-title">${product.title}</div>
                <div class="product-price">
                    <span class="current-price">$${product.price.toFixed(
                      2
                    )}</span>
                    ${originalPriceHtml}
                </div>
                <div class="product-rating">${ratingHtml} (${
      product.rating
    })</div>
                <button class="add-to-cart" onclick="addToCart(${
                  product.id
                })">Add to Cart</button>
            </div>
        `;

    productsContainer.appendChild(productCard);
  });

  // Display pagination
  if (paginationContainer) {
    displayPagination(totalPages, paginationContainer);
  }
}

// Display pagination buttons
function displayPagination(totalPages, container) {
  container.innerHTML = "";

  // Previous button
  if (currentPage > 1) {
    const prevButton = document.createElement("button");
    prevButton.innerHTML = '<i class="fas fa-chevron-left"></i>';
    prevButton.addEventListener("click", () => {
      currentPage--;
      displayProducts(
        document.querySelector(".filter-btn.active").getAttribute("data-filter")
      );
    });
    container.appendChild(prevButton);
  }

  // Page buttons
  for (let i = 1; i <= totalPages; i++) {
    const pageButton = document.createElement("button");
    pageButton.textContent = i;
    if (i === currentPage) {
      pageButton.classList.add("active");
    }
    pageButton.addEventListener("click", () => {
      currentPage = i;
      displayProducts(
        document.querySelector(".filter-btn.active").getAttribute("data-filter")
      );
    });
    container.appendChild(pageButton);
  }

  // Next button
  if (currentPage < totalPages) {
    const nextButton = document.createElement("button");
    nextButton.innerHTML = '<i class="fas fa-chevron-right"></i>';
    nextButton.addEventListener("click", () => {
      currentPage++;
      displayProducts(
        document.querySelector(".filter-btn.active").getAttribute("data-filter")
      );
    });
    container.appendChild(nextButton);
  }
}

// View product detail (redirect to product page)
function viewProduct(productId) {
  window.location.href = `product.html?id=${productId}`;
}

// Initialize products on page load
document.addEventListener("DOMContentLoaded", () => {
  initProductFilters();
});
