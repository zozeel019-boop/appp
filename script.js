const products = [
  {
    id: 1,
    name: 'هاتف ذكي',
    price: 3200,
    description: 'شاشة عالية الجودة وسعة تخزين كبيرة',
    icon: '📱',
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 2,
    name: 'سماعة بلوتوث',
    price: 450,
    description: 'صوت واضح ومريح للاستخدام اليومي',
    icon: '🎧',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 3,
    name: 'ساعة ذكية',
    price: 980,
    description: 'تتبع النشاط ومناسب للياقة',
    icon: '⌚',
    image: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 4,
    name: 'دفتر ملاحظات',
    price: 75,
    description: 'مناسب للكتابة والمهام اليومية',
    icon: '📓',
    image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=900&q=80'
  }
];

const state = {
  cart: []
};

const productList = document.getElementById('product-list');
const cartItems = document.getElementById('cart-items');
const cartTotal = document.getElementById('cart-total');
const checkoutBtn = document.getElementById('checkout-btn');
const cartBadge = document.getElementById('cart-badge');
const authForm = document.getElementById('auth-form');
const authName = document.getElementById('auth-name');
const authEmail = document.getElementById('auth-email');
const authPassword = document.getElementById('auth-password');
const authMessage = document.getElementById('auth-message');
const authTabs = document.querySelectorAll('.auth-tab');
const authSubmit = document.querySelector('.auth-submit');
let authMode = 'login';

function setAuthMode(mode) {
  authMode = mode;
  authTabs.forEach((tab) => tab.classList.toggle('active', tab.dataset.mode === mode));
  authName.style.display = mode === 'signup' ? 'block' : 'none';
  authSubmit.textContent = mode === 'signup' ? 'إنشاء الحساب' : 'تسجيل الدخول';
}

function renderProducts() {
  productList.innerHTML = products
    .map(
      (product) => `
        <article class="product-card">
          <img class="product-image" src="${product.image}" alt="${product.name}" loading="lazy" />
          <span class="product-badge">مميز</span>
          <h3>${product.name}</h3>
          <p>${product.description}</p>
          <div class="product-footer">
            <div>
              <strong>${product.price} ر.س</strong>
              <div class="product-meta">شحن مجاني</div>
            </div>
            <button class="btn add-button" data-add="${product.id}">أضف للسلة</button>
          </div>
        </article>
      `
    )
    .join('');
}

function renderCart() {
  const totalItems = state.cart.reduce((sum, item) => sum + item.quantity, 0);
  cartBadge.textContent = totalItems;

  if (state.cart.length === 0) {
    cartItems.innerHTML = '<div class="empty">السلة فارغة حالياً</div>';
    cartTotal.textContent = '0 ر.س';
    return;
  }

  cartItems.innerHTML = state.cart
    .map(
      (item) => `
        <div class="cart-item">
          <div class="cart-item-top">
            <strong>${item.name}</strong>
            <span>${item.price * item.quantity} ر.س</span>
          </div>
          <div class="qty-controls">
            <button data-qty="-${item.id}">−</button>
            <span>${item.quantity}</span>
            <button data-qty="+${item.id}">+</button>
          </div>
        </div>
      `
    )
    .join('');

  const total = state.cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  cartTotal.textContent = `${total} ر.س`;
}

function addToCart(productId) {
  const product = products.find((item) => item.id === productId);
  if (!product) return;

  const existingItem = state.cart.find((item) => item.id === productId);
  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    state.cart.push({ ...product, quantity: 1 });
  }

  renderCart();
}

function updateQuantity(productId, delta) {
  const item = state.cart.find((entry) => entry.id === productId);
  if (!item) return;

  item.quantity += delta;
  if (item.quantity <= 0) {
    state.cart = state.cart.filter((entry) => entry.id !== productId);
  }

  renderCart();
}

function checkout() {
  if (state.cart.length === 0) {
    alert('السلة فارغة، أضف منتجات أولاً');
    return;
  }

  alert('تمت عملية الطلب بنجاح!');
  state.cart = [];
  renderCart();
}

authTabs.forEach((tab) => {
  tab.addEventListener('click', () => setAuthMode(tab.dataset.mode));
});

authForm.addEventListener('submit', (event) => {
  event.preventDefault();

  if (!authEmail.value || !authPassword.value) {
    authMessage.textContent = 'يرجى إدخال البريد وكلمة المرور';
    return;
  }

  if (authMode === 'signup' && !authName.value) {
    authMessage.textContent = 'يرجى إدخال الاسم الكامل';
    return;
  }

  const userName = authMode === 'signup' ? authName.value : 'عميل';
  authMessage.textContent = `${authMode === 'signup' ? 'تم إنشاء الحساب بنجاح' : 'تم تسجيل الدخول بنجاح'}، مرحبا ${userName}`;
  authForm.reset();
});

document.addEventListener('click', (event) => {
  const addBtn = event.target.closest('[data-add]');
  if (addBtn) {
    addToCart(Number(addBtn.getAttribute('data-add')));
    return;
  }

  const qtyBtn = event.target.closest('[data-qty]');
  if (qtyBtn) {
    const value = qtyBtn.getAttribute('data-qty');
    const sign = value.startsWith('+') ? 1 : -1;
    const id = Number(value.slice(1));
    updateQuantity(id, sign);
  }
});

checkoutBtn.addEventListener('click', checkout);

setAuthMode('login');
renderProducts();
renderCart();
