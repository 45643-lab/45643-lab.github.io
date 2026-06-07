const sheetURL = "YOUR_GOOGLE_SHEET_API_LINK";

let products = [];
let cart = [];

fetch(sheetURL)
.then(res => res.json())
.then(data => {
  products = data;
  renderMenu(data);
});

function renderMenu(items) {
  let html = "";

  items.forEach(p => {
    html += `
      <div class="card">
        <img src="${p.image}">
        <h3>${p.name}</h3>
        <p>Rs ${p.price}</p>
        <button onclick="addToCart(${p.id})">Add to Cart</button>
      </div>
    `;
  });

  document.getElementById("menu").innerHTML = html;
}

function addToCart(id) {
  let item = products.find(p => p.id == id);
  cart.push(item);
  updateCart();
}

function updateCart() {
  let total = 0;
  let html = "";

  cart.forEach(item => {
    total += Number(item.price);
    html += `<p>${item.name} - Rs ${item.price}</p>`;
  });

  document.getElementById("cartItems").innerHTML = html;
  document.getElementById("total").innerText = total;
}

function checkout() {
  let message = "Hello, I want to order:%0A";

  cart.forEach(item => {
    message += `- ${item.name} Rs ${item.price}%0A`;
  });

  let url = `https://wa.me/92XXXXXXXXXX?text=${message}`;
  window.open(url, "_blank");
}

function filterCategory(cat) {
  if (cat === "All") renderMenu(products);
  else renderMenu(products.filter(p => p.category === cat));
}