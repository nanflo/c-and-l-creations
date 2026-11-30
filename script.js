// Product listings intentionally remain empty until the owner supplies real card designs and prices.
const products = [];

// Clear any placeholder products saved during earlier prototype testing.
localStorage.removeItem('cl-creations-cart');
let cart = [];
const grid = document.getElementById('productGrid');
const cartCount = document.getElementById('cartCount');
const cartDrawer = document.getElementById('cartDrawer');
const overlay = document.getElementById('overlay');
const modal = document.getElementById('modalBackdrop');
const money = value => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value);

function renderProducts() {
  document.querySelector('.filters').hidden = true;
  grid.innerHTML = '<div class="catalog-empty"><span aria-hidden="true">✦</span><h3>The collection is being prepared</h3><p>No cards are listed yet. Real Christmas and birthday designs will appear here once they’re ready.</p></div>';
}
function cartTotal() { return 0; }
function renderCart() {
  cart = [];
  cartCount.textContent = '0';
  cartCount.setAttribute('aria-label', '0 items');
  document.getElementById('cartItems').innerHTML = '<div class="empty-cart">Your cart is empty.<br>The shop isn’t taking orders yet.</div>';
  document.getElementById('subtotal').textContent = money(0);
  document.getElementById('modalTotal').textContent = money(0);
}
function openCart() {
  cartDrawer.classList.add('open'); overlay.classList.add('open');
  cartDrawer.setAttribute('aria-hidden', 'false'); document.body.classList.add('no-scroll');
  document.getElementById('closeCart').focus();
}
function closeCart() {
  cartDrawer.classList.remove('open'); overlay.classList.remove('open');
  cartDrawer.setAttribute('aria-hidden', 'true'); document.body.classList.remove('no-scroll');
}
let toastTimer;
function showToast(message) {
  const toast = document.getElementById('toast'); toast.textContent = message; toast.classList.add('show');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
}
function openModal() { showToast('Checkout will be available when the real shop is ready'); }
function closeModal() { modal.classList.remove('open'); document.body.classList.remove('no-scroll'); }
document.getElementById('cartButton').addEventListener('click', openCart);
document.getElementById('closeCart').addEventListener('click', closeCart);
overlay.addEventListener('click', closeCart);
document.getElementById('checkoutButton').addEventListener('click', openModal);
document.getElementById('closeModal').addEventListener('click', closeModal);
document.getElementById('continueShopping').addEventListener('click', closeModal);
modal.addEventListener('click', event => { if (event.target === modal) closeModal(); });
document.addEventListener('keydown', event => { if (event.key === 'Escape') { closeModal(); closeCart(); } });
renderProducts();
renderCart();
