const cartIcon = document.getElementById("cart-icon");
const cartModal = document.getElementById("cart-modal");
const checkoutModal = document.getElementById("checkout-modal");
const cartItemsDiv = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");
const cartCount = document.getElementById("cart-count");
let cart = [];

document.querySelectorAll(".add-cart-btn").forEach(btn => {
  btn.addEventListener("click", e => {
    const card = e.target.closest(".product-card");
    const id = card.dataset.id;
    const name = card.dataset.name;
    const price = parseFloat(card.dataset.price);
    const item = cart.find(i => i.id === id);
    if (item) {
      item.qty++;
    } else {
      cart.push({id, name, price, qty: 1});
    }
    updateCart();
  });
});
function updateCart() {
  cartItemsDiv.innerHTML = "";
  let total = 0;
  let count = 0;
  cart.forEach(item => {
    total += item.price * item.qty;
    count += item.qty;
    cartItemsDiv.innerHTML += `
      <div>
        <span>${item.name} x${item.qty}</span>
        <span>€${(item.price * item.qty).toFixed(2)}</span>
      </div>
    `;
  });
  cartTotal.textContent = `Total: €${total.toFixed(2)}`;
  cartCount.textContent = count;
}
cartIcon.addEventListener("click", () => {
  cartModal.style.display = "block";
});
document.querySelectorAll(".modal .close").forEach(c => {
  c.addEventListener("click", () => {
    cartModal.style.display = "none";
    checkoutModal.style.display = "none";
  });
});
document.getElementById("checkout-btn").addEventListener("click", () => {
  cartModal.style.display = "none";
  checkoutModal.style.display = "block";
});
document.getElementById("checkout-form").addEventListener("submit", e => {
  e.preventDefault();
  alert("Payment successful! Thank you for your purchase.");
  cart = [];
  updateCart();
  checkoutModal.style.display = "none";
});
// Close modal when clicking outside of modal-content
window.addEventListener("click", e => {
  if (e.target === cartModal) {
    cartModal.style.display = "none";
  }
  if (e.target === checkoutModal) {
    checkoutModal.style.display = "none";
  }
});
// Add and remove items from cart modal
function updateCart() {
  cartItemsDiv.innerHTML = "";
  let total = 0;
  let count = 0;
  cart.forEach(item => {
    total += item.price * item.qty;
    count += item.qty;
    const productCard = document.querySelector(`.product-card[data-id="${item.id}"]`);
    const imgSrc = productCard.querySelector("img").src;
    const cartItem = document.createElement("div");
    cartItem.classList.add("cart-item");
    cartItem.innerHTML = `
      <img src="${imgSrc}" alt="${item.name}">
      <div class="cart-info">
        <span class="cart-name">${item.name}</span>
        <span class="cart-price">€${(item.price * item.qty).toFixed(2)} (${item.qty}x)</span>
      </div>
      <button class="remove-btn">❌</button>
    `;
    // remove button event
    cartItem.querySelector(".remove-btn").addEventListener("click", () => {
      cart = cart.filter(i => i.id !== item.id);
      updateCart();
    });
    cartItemsDiv.appendChild(cartItem);
  });
  cartTotal.textContent = `Total: €${total.toFixed(2)}`;
  cartCount.textContent = count;
}