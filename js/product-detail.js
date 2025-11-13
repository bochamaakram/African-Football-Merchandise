// Product detail functionality
function loadProductDetail() {
  const urlParams = new URLSearchParams(window.location.search);
  const productId = parseInt(urlParams.get("id"));

  if (!productId) {
    window.location.href = "index.html";
    return;
  }

  const product = getProductById(productId);
  if (!product) {
    window.location.href = "index.html";
    return;
  }

  displayProductDetail(product);
  displayRelatedProducts(product);
}

function displayProductDetail(product) {
  const productDetail = document.getElementById("product-detail");
  if (!productDetail) return;

  let badgeHtml = "";
  if (product.badge) {
    badgeHtml = `<div class="product-badge">${product.badge}</div>`;
  }

  let originalPriceHtml = "";
  if (product.originalPrice) {
    originalPriceHtml = `<span class="original-price-detail">$${product.originalPrice.toFixed(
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

  let sizeOptionsHtml = "";
  product.sizes.forEach((size) => {
    sizeOptionsHtml += `<div class="size-option">${size}</div>`;
  });

  let colorOptionsHtml = "";
  product.colors.forEach((color) => {
    colorOptionsHtml += `<div class="color-option">${color}</div>`;
  });

  let thumbnailImagesHtml = "";
  product.images.forEach((image, index) => {
    const activeClass = index === 0 ? "active" : "";
    thumbnailImagesHtml += `
            <div class="thumbnail ${activeClass}" onclick="changeMainImage(${index})">
                <img src="${image}" alt="${product.title}">
            </div>
        `;
  });

  productDetail.innerHTML = `
        <div class="product-gallery">
            <div class="main-image">
                <img src="${product.images[0]}" alt="${
    product.title
  }" id="main-image">
                ${badgeHtml}
            </div>
            <div class="thumbnail-images">
                ${thumbnailImagesHtml}
            </div>
        </div>
        <div class="product-info-detail">
            <div class="product-category-detail">${
              product.category.charAt(0).toUpperCase() +
              product.category.slice(1)
            }</div>
            <div class="product-title-detail">${product.title}</div>
            <div class="product-rating-detail">
                ${ratingHtml}
                <span>${product.rating} (${product.reviews} reviews)</span>
            </div>
            <div class="product-price-detail">
                <span class="current-price-detail">$${product.price.toFixed(
                  2
                )}</span>
                ${originalPriceHtml}
            </div>
            <div class="product-description">
                ${product.description}
            </div>
            <div class="product-options">
                <div class="option-title">Size</div>
                <div class="size-options">
                    ${sizeOptionsHtml}
                </div>
                <div class="option-title">Color</div>
                <div class="color-options">
                    ${colorOptionsHtml}
                </div>
            </div>
            <div class="quantity-selector">
                <div class="option-title">Quantity</div>
                <div style="display: flex; align-items: center; gap: 15px;">
                    <button class="quantity-btn" onclick="updateQuantityDetail(-1)">-</button>
                    <span class="quantity-value" id="quantity-value">1</span>
                    <button class="quantity-btn" onclick="updateQuantityDetail(1)">+</button>
                </div>
            </div>
            <div class="action-buttons">
                <button class="buy-now" onclick="buyNow(${
                  product.id
                })">Buy Now</button>
                <button class="add-to-cart-detail" onclick="addToCartFromDetail(${
                  product.id
                })">Add to Cart</button>
            </div>
        </div>
    `;

  // Add event listeners for size and color options
  setTimeout(() => {
    const sizeOptions = document.querySelectorAll(".size-option");
    sizeOptions.forEach((option) => {
      option.addEventListener("click", () => {
        sizeOptions.forEach((o) => o.classList.remove("active"));
        option.classList.add("active");
      });
    });

    const colorOptions = document.querySelectorAll(".color-option");
    colorOptions.forEach((option) => {
      option.addEventListener("click", () => {
        colorOptions.forEach((o) => o.classList.remove("active"));
        option.classList.add("active");
      });
    });
  }, 100);
}

function changeMainImage(imageIndex) {
  const productId = parseInt(
    new URLSearchParams(window.location.search).get("id")
  );
  const product = getProductById(productId);
  const mainImage = document.getElementById("main-image");
  mainImage.src = product.images[imageIndex];

  // Update active thumbnail
  const thumbnails = document.querySelectorAll(".thumbnail");
  thumbnails.forEach((thumb, index) => {
    if (index === imageIndex) {
      thumb.classList.add("active");
    } else {
      thumb.classList.remove("active");
    }
  });
}

function updateQuantityDetail(change) {
  const quantityValue = document.getElementById("quantity-value");
  let quantity = parseInt(quantityValue.textContent);
  quantity += change;
  if (quantity < 1) quantity = 1;
  quantityValue.textContent = quantity;
}

function addToCartFromDetail(productId) {
  const quantityValue = document.getElementById("quantity-value");
  const quantity = parseInt(quantityValue.textContent);
  addToCart(productId, quantity);
}

function buyNow(productId) {
  const quantityValue = document.getElementById("quantity-value");
  const quantity = parseInt(quantityValue.textContent);
  addToCart(productId, quantity);
  // In a real application, this would redirect to checkout
  alert("Proceeding to checkout with selected product!");
}

function displayRelatedProducts(currentProduct) {
  const relatedContainer = document.getElementById("related-products");
  if (!relatedContainer) return;

  const relatedProducts = productsData
    .filter(
      (product) =>
        product.id !== currentProduct.id &&
        product.category === currentProduct.category
    )
    .slice(0, 4);

  relatedProducts.forEach((product) => {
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

    relatedContainer.appendChild(productCard);
  });
}

// Initialize product detail page
document.addEventListener("DOMContentLoaded", () => {
  loadProductDetail();
});
