const products = [
  { id: 1,  name: "Fresh Milk",  sub: "Avain milk", price: "$8.99", category: "dairy",
    img: "./assets/images/groceryimg16.png" },
  { id: 2,  name: "Orange",      sub: "Avain milk", price: "$8.99", category: "fruits",
    img: "./assets/images/groceryimg32.png" },
  { id: 3,  name: "Green Chilli",      sub: "Avain milk", price: "$8.99", category: "vegetables",
    img: "./assets/images/grocery img9.png" },
  { id: 4,  name: "Red Meat",    sub: "Avain milk", price: "$8.99", category: "meat",
    img: "./assets/images/redmeat.jpg" },
  { id: 5,  name: "Potato",      sub: "Avain milk", price: "$8.99", category: "vegetables",
    img: "./assets/images/groceryimg4.png" },
  { id: 6,  name: "Watermelon",  sub: "Avain milk", price: "$8.99", category: "fruits",
    img: "./assets/images/watermelon.jpg" },
  { id: 7,  name: "Carrot",      sub: "Avain milk", price: "$8.99", category: "vegetables",
    img: "./assets/images/groceryimg28.png" },
  { id: 8,  name: "Cheese",      sub: "Avain milk", price: "$8.99", category: "dairy",
    img: "./assets/images/groceryimg13.png" },
  { id: 9,  name: "Chicken",     sub: "Avain milk", price: "$8.99", category: "meat",
    img: "./assets/images/chicken.jpg" },
];

let favorites = {};
let currentFiltered = [...products];

// Toggle dropdown open/close
function toggleDropdown() {
  document.getElementById('dropdownMenu').classList.toggle('open');
}

// Filter products by category
function filterProducts(category, el) {
  document.querySelectorAll('.drop-item').forEach(i => i.classList.remove('active'));
  if (el) el.classList.add('active');
  currentFiltered = category === 'all' ? products : products.filter(p => p.category === category);
  renderProducts(currentFiltered);
  document.getElementById('dropdownMenu').classList.remove('open');
}

// Toggle favourite heart
function toggleFav(id) {
  favorites[id] = !favorites[id];
  renderProducts(currentFiltered);
}

// Render product cards
function renderProducts(list) {
  const grid = document.getElementById('productGrid');
  if (list.length === 0) {
    grid.innerHTML = '<div class="no-products">No products found in this category.</div>';
    return;
  }
grid.innerHTML = list.map(p => `
  <div class="col">
    <div class="card shadow-sm">
      <span class="heart" onclick="toggleFav(${p.id})">${favorites[p.id] ? '❤️' : '🤍'}</span>
      <img src="${p.img}" alt="${p.name}" onerror="this.src=''"/>
      <div class="price">${p.price}</div>
      <div class="prod-name">${p.name}</div>
      <div class="prod-sub">${p.sub}</div>
      <button class="buy-btn" onclick="buyNow(${p.id})">Buy Now</button>
    </div>
  </div>
`).join('');
}

// Close dropdown when clicking outside
document.addEventListener('click', function (e) {
  const menu = document.getElementById('dropdownMenu');
  const btn  = document.getElementById('catToggleBtn');
  if (!menu.contains(e.target) && !btn.contains(e.target)) {
    menu.classList.remove('open');
  }
});

// Initial render
renderProducts(products);



function buyNow(id) {
  const selectedProduct = products.find(p => p.id === id);
  localStorage.setItem("checkoutProduct", JSON.stringify(selectedProduct));
  window.location.href = "checkout.html";
}