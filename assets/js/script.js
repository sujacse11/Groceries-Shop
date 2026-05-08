const products = [
  { id: 1, name: "Onion", price: 4.999, image: "./assets/images/grocery img11.png" },
  { id: 2, name: "Orange", price: 4.999, image: "./assets/images/groceryimg32.png" },
  { id: 3, name: "Carrot", price: 4.999, image: "./assets/images/groceryimg28.png" },
  { id: 4, name: "Green Apple", price: 4.999, image: "./assets/images/greenapple.jpg" },
  { id: 5, name: "Watermelon", price: 4.999, image: "./assets/images/watermelon.jpg" },
  { id: 6, name: "Brinjal", price: 4.999, image: "./assets/images/brinjal.jpg" }
];

let cart = JSON.parse(localStorage.getItem("grocery-cart")) || [];

function saveCart() {
  localStorage.setItem("grocery-cart", JSON.stringify(cart));
}

function updateCartCount() {
  const cartCount = document.getElementById("cartCount");
  if (!cartCount) return;
  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  cartCount.textContent = count;
}

function addToCart(id) {
  const existing = cart.find(item => item.id === id);

  if (existing) {
    existing.qty += 1;
  } else {
    const product = products.find(item => item.id === id);
    cart.push({ ...product, qty: 1 });
  }

  saveCart();
  updateCartCount();
  window.location.href = "cart.html";
}

function renderProducts() {
  const productList = document.getElementById("productList");
  if (!productList) return;

  productList.innerHTML = products.map(product => `
    <div class="col-12 col-md-6 col-lg-4 d-flex justify-content-center">
      <div class="product-card">
        <div class="product-inner">
          <div class="product-img">
            <img src="${product.image}" alt="${product.name}">
          </div>
          <h4 class="product-title">Fresh ${product.name}</h4>
          <p class="product-price">$4.99 - $10.99</p>
          <div class="product-stars">★★★★★</div>
          <button class="cart-btn" onclick="addToCart(${product.id})">Add to Cart</button>
        </div>
      </div>
    </div>
  `).join("");
}

function removeItem(id) {
  cart = cart.filter(item => item.id !== id);
  saveCart();
  renderCartItems();
}

function renderCartItems() {
  const cartItems = document.getElementById("cartItems");
  const cartTotal = document.getElementById("cartTotal");

  if (!cartItems || !cartTotal) return;

  if (cart.length === 0) {
    cartItems.innerHTML = `<p class="empty-cart">Your cart is empty.</p>`;
    cartTotal.textContent = "$0.000";
    updateCartCount();
    return;
  }

  cartItems.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div class="cart-image-box">
        <img src="${item.image}" alt="${item.name}">
      </div>

      <div class="cart-info">
        <h4>${item.name}</h4>
        <p>$${item.price.toFixed(3)}</p>
      </div>

      <div class="cart-qty">Qty:${item.qty}</div>

      <button class="delete-btn" onclick="removeItem(${item.id})">
        <i class="bi bi-trash"></i>
      </button>
    </div>
  `).join("");

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  cartTotal.textContent = `$${total.toFixed(3)}`;
  updateCartCount();
}

renderProducts();
renderCartItems();
updateCartCount();


