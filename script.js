let cart = [];

function addToCart(bookName, bookPrice) {
  cart.push({
    name: bookName,
    price: bookPrice
  });
  updateCartUI();
}

function removeFromCart(index) {
  cart.splice(index, 1);
  updateCartUI();
}

function clearCart() {
  cart = [];
  updateCartUI();
}

function updateCartUI() {
  const cartList = document.getElementById('cartList');
  const totalPriceElement = document.getElementById('totalPrice');

  cartList.innerHTML = '';

  if (cart.length === 0) {
    cartList.innerHTML = '<li class="empty-msg">No books added yet.</li>';
    totalPriceElement.textContent = '0';
    return;
  }

  let total = 0;

  cart.forEach((item, index) => {
    total += item.price;

    const li = document.createElement('li');
    li.className = 'cart-item';
    li.innerHTML = `
      <div class="cart-item-info">
        <strong>${item.name}</strong>
        <span>₹${item.price}</span>
      </div>
      <button class="remove-btn" onclick="removeFromCart(${index})">Remove</button>
    `;

    cartList.appendChild(li);
  });

  totalPriceElement.textContent = total;
}