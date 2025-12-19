// Cart functionality
class Cart {
  constructor() {
    this.items = JSON.parse(localStorage.getItem('cart')) || {};
    this.updateCartCount();
  }

  addItem(productName, price) {
    if (this.items[productName]) {
      this.items[productName].quantity += 1;
    } else {
      this.items[productName] = { price: price, quantity: 1 };
    }
    this.save();
    this.updateCartCount();
  }

  removeItem(productName) {
    if (this.items[productName]) {
      this.items[productName].quantity -= 1;
      if (this.items[productName].quantity <= 0) {
        delete this.items[productName];
      }
    }
    this.save();
    this.updateCartCount();
  }

  getItems() {
    return this.items;
  }

  getTotal() {
    let total = 0;
    for (const item in this.items) {
      total += this.items[item].price * this.items[item].quantity;
    }
    return total;
  }

  save() {
    localStorage.setItem('cart', JSON.stringify(this.items));
  }

  updateCartCount() {
    const count = Object.values(this.items).reduce((sum, item) => sum + item.quantity, 0);
    const cartCountEl = document.querySelector('.cart .count');
    if (cartCountEl) {
      cartCountEl.textContent = count;
    }
  }
}

const cart = new Cart();

// Add to cart buttons
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.btn-add-cart').forEach(button => {
    button.addEventListener('click', (e) => {
      const card = e.target.closest('.product-card');
      const title = card.querySelector('.title').textContent;
      const priceText = card.querySelector('.price').textContent;
      const price = parseFloat(priceText.replace('$', ''));
      cart.addItem(title, price);
      // Optional: show feedback
      button.textContent = 'Added!';
      setTimeout(() => {
        button.textContent = 'Add to Cart';
      }, 1000);
    });
  });

  // Search functionality
  const searchInput = document.getElementById('search-input');
  if (searchInput) {
    searchInput.addEventListener('input', filterProducts);
  }

  // Filter functionality
  document.querySelectorAll('.chip').forEach(chip => {
    chip.addEventListener('click', (e) => {
      document.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
      e.target.classList.add('active');
      filterProducts();
    });
  });

  function filterProducts() {
    const searchTerm = searchInput ? searchInput.value.toLowerCase() : '';
    const activeFilter = document.querySelector('.chip.active')?.dataset.filter || 'all';

    document.querySelectorAll('.product-card').forEach(card => {
      const title = card.querySelector('.title').textContent.toLowerCase();
      const description = card.querySelector('.muted').textContent.toLowerCase();
      const matchesSearch = title.includes(searchTerm) || description.includes(searchTerm);

      let matchesFilter = true;
      if (activeFilter !== 'all') {
        // Simple category matching based on title or description keywords
        const categoryKeywords = {
          audio: ['headphones', 'speakers'],
          electronics: ['smartphone', 'laptop', 'tablet', 'monitor', 'printer', 'router'],
          watches: ['watch'],
          accessories: ['keyboard', 'mouse', 'tracker'],
          gaming: ['console', 'vr headset'],
          'smart-home': ['smart home device'],
          photography: ['camera', 'drone']
        };
        matchesFilter = categoryKeywords[activeFilter]?.some(keyword => 
          title.includes(keyword) || description.includes(keyword)
        ) || false;
      }

      if (matchesSearch && matchesFilter) {
        card.style.display = 'block';
      } else {
        card.style.display = 'none';
      }
    });
  }
});