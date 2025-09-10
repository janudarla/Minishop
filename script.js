// Dummy product data
const products = [
  { id: 1, name: "Laptop", price: 50000, img: "https://via.placeholder.com/150" },
  { id: 2, name: "Headphones", price: 2000, img: "https://via.placeholder.com/150" },
  { id: 3, name: "Smartphone", price: 30000, img: "https://via.placeholder.com/150" },
  { id: 4, name: "Shoes", price: 1500, img: "https://via.placeholder.com/150" }
];

// Display products
if (document.getElementById("product-list")) {
  const productList = document.getElementById("product-list");
  products.forEach(p => {
    const div = document.createElement("div");
    div.classList.add("product");
    div.innerHTML = `
      <img src="${p.img}" width="150">
      <h3>${p.name}</h3>
      <p>₹${p.price}</p>
      <button onclick="addToCart(${p.id})">Add to Cart</button>
    `;
    productList.appendChild(div);
  });
}

// Add to cart
function addToCart(id) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  let item = products.find(p => p.id === id);
  let existing = cart.find(c => c.id === id);

  if (existing) {
    existing.qty++;
  } else {
    cart.push({ ...item, qty: 1 });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  alert(item.name + " added to cart!");
}

// Display cart
if (document.getElementById("cart-items")) {
  const cartItems = document.getElementById("cart-items");
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  let total = 0;

  cart.forEach(item => {
    total += item.price * item.qty;
    const div = document.createElement("div");
    div.classList.add("cart-item");
    div.innerHTML = `
      <span>${item.name} (x${item.qty})</span>
      <span>₹${item.price * item.qty}</span>
    `;
    cartItems.appendChild(div);
  });

  document.getElementById("total-price").innerText = total;
}

// Checkout
function checkout() {
  alert("Checkout successful! (Dummy checkout)");
  localStorage.removeItem("cart");
  location.reload();
}
