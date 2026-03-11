/* ========================================
   NUBI MUEBLES - JavaScript
======================================== */

// Datos de productos
const products = [
  {
    id: 1,
    name: "Sofa L Moderno Gris",
    category: "sofas-l",
    price: 2499,
    image: "/images/sofa-l-gris.jpg",
    description: "Elegante sofa en L con tela premium, perfecto para espacios amplios.",
    badge: "Mas Vendido"
  },
  {
    id: 2,
    name: "Sofa Modular Nube",
    category: "modulares",
    price: 3299,
    image: "/images/sofa-modular.jpg",
    description: "Sistema modular configurable, adapta tu sofa a cualquier espacio.",
    badge: "Nuevo"
  },
  {
    id: 3,
    name: "Sillon Individual Oliva",
    category: "sillones",
    price: 899,
    image: "/images/sillon-individual.jpg",
    description: "Sillon acento en terciopelo verde oliva con patas de madera."
  },
  {
    id: 4,
    name: "Sofa Cama Convertible",
    category: "sofa-camas",
    price: 1899,
    image: "/images/sofa-cama.jpg",
    description: "Sofa de 3 plazas que se convierte en cama matrimonial."
  },
  {
    id: 5,
    name: "Sofa Esquinero Blanco",
    category: "sofas-l",
    price: 2799,
    image: "/images/sofa-esquinero.jpg",
    description: "Sofa esquinero en piel sintetica blanca, estilo minimalista."
  },
  {
    id: 6,
    name: "Sillon Reclinable Premium",
    category: "sillones",
    price: 1299,
    image: "/images/sillon-reclinable.jpg",
    description: "Sillon reclinable en piel genuina marron con reposapies."
  },
  {
    id: 7,
    name: "Sofa 3 Plazas Clasico",
    category: "sofas",
    price: 1599,
    image: "/images/sofa-3-plazas.jpg",
    description: "Sofa clasico de 3 plazas en tela azul cielo con patas de madera.",
    badge: "Oferta"
  },
  {
    id: 8,
    name: "Puf Gigante Natural",
    category: "complementos",
    price: 399,
    image: "/images/puf-gigante.jpg",
    description: "Puf de algodon tejido, perfecto como asiento extra o reposapies."
  },
  {
    id: 9,
    name: "Sofa L con Almacenaje",
    category: "sofas-l",
    price: 3499,
    image: "/images/sofa-l-almacenaje.jpg",
    description: "Amplio sofa en L con compartimentos de almacenamiento ocultos."
  },
  {
    id: 10,
    name: "Butaca Velvet Esmeralda",
    category: "sillones",
    price: 799,
    image: "/images/butaca-velvet.jpg",
    description: "Butaca de respaldo alto en terciopelo verde esmeralda."
  },
  {
    id: 11,
    name: "Sofa Curvo Boucle",
    category: "sofas",
    price: 4299,
    image: "/images/sofa-curvo.jpg",
    description: "Sofa semicircular en tela boucle blanca, diseno escultorico.",
    badge: "Premium"
  },
  {
    id: 12,
    name: "Set Sala Completo",
    category: "sets",
    price: 4999,
    image: "/images/set-sala.jpg",
    description: "Set completo: sofa 3 plazas + 2 sillones individuales a juego."
  }
];

// Estado de la aplicacion
let cart = JSON.parse(localStorage.getItem('nubiCart')) || [];
let currentFilter = 'todos';

// Inicializacion
document.addEventListener('DOMContentLoaded', () => {
  renderProducts();
  setupFilters();
  setupCart();
  setupChatbot();
  updateCartBadge();
});

// ========================================
// PRODUCTOS
// ========================================
function renderProducts(filter = 'todos') {
  const grid = document.getElementById('products-grid');
  const filteredProducts = filter === 'todos' 
    ? products 
    : products.filter(p => p.category === filter);
  
  grid.innerHTML = filteredProducts.map(product => `
    <article class="product-card" data-id="${product.id}">
      ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
      <img src="${product.image}" alt="${product.name}" class="product-image" loading="lazy">
      <div class="product-info">
        <span class="product-category">${getCategoryName(product.category)}</span>
        <h3 class="product-name">${product.name}</h3>
        <p class="product-description">${product.description}</p>
        <div class="product-footer">
          <span class="product-price">
            <span class="currency">$</span>${product.price.toLocaleString('es-MX')}
          </span>
          <button class="add-to-cart-btn" onclick="addToCart(${product.id})" aria-label="Agregar al carrito">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M12 4v16m8-8H4" />
            </svg>
          </button>
        </div>
      </div>
    </article>
  `).join('');
}

function getCategoryName(category) {
  const names = {
    'sofas-l': 'Sofas en L',
    'modulares': 'Modulares',
    'sillones': 'Sillones',
    'sofa-camas': 'Sofa Camas',
    'sofas': 'Sofas',
    'complementos': 'Complementos',
    'sets': 'Sets'
  };
  return names[category] || category;
}

function setupFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentFilter = btn.dataset.filter;
      renderProducts(currentFilter);
    });
  });
}

// ========================================
// CARRITO
// ========================================
function setupCart() {
  const cartBtn = document.getElementById('cart-btn');
  const cartOverlay = document.getElementById('cart-overlay');
  const cartModal = document.getElementById('cart-modal');
  const closeCartBtn = document.getElementById('close-cart');

  cartBtn.addEventListener('click', () => {
    cartOverlay.classList.add('active');
    cartModal.classList.add('active');
    renderCartItems();
  });

  cartOverlay.addEventListener('click', closeCart);
  closeCartBtn.addEventListener('click', closeCart);
}

function closeCart() {
  document.getElementById('cart-overlay').classList.remove('active');
  document.getElementById('cart-modal').classList.remove('active');
}

function addToCart(productId) {
  const product = products.find(p => p.id === productId);
  const existingItem = cart.find(item => item.id === productId);
  
  if (existingItem) {
    existingItem.quantity++;
  } else {
    cart.push({ ...product, quantity: 1 });
  }
  
  saveCart();
  updateCartBadge();
  showNotification(`${product.name} agregado al carrito`);
}

function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  saveCart();
  updateCartBadge();
  renderCartItems();
}

function updateQuantity(productId, change) {
  const item = cart.find(item => item.id === productId);
  if (item) {
    item.quantity += change;
    if (item.quantity <= 0) {
      removeFromCart(productId);
    } else {
      saveCart();
      renderCartItems();
    }
  }
}

function saveCart() {
  localStorage.setItem('nubiCart', JSON.stringify(cart));
}

function updateCartBadge() {
  const badge = document.getElementById('cart-badge');
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  badge.textContent = totalItems;
  badge.style.display = totalItems > 0 ? 'flex' : 'none';
}

function renderCartItems() {
  const cartItemsContainer = document.getElementById('cart-items');
  const cartTotal = document.getElementById('cart-total');
  const checkoutBtn = document.getElementById('checkout-btn');
  
  if (cart.length === 0) {
    cartItemsContainer.innerHTML = `
      <div class="cart-empty">
        <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" fill="none" viewBox="0 0 24 24" stroke="currentColor" style="margin: 0 auto 1rem; display: block; opacity: 0.5;">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
        </svg>
        <p>Tu carrito esta vacio</p>
      </div>
    `;
    cartTotal.textContent = '$0';
    checkoutBtn.disabled = true;
    return;
  }
  
  cartItemsContainer.innerHTML = cart.map(item => `
    <div class="cart-item">
      <img src="${item.image}" alt="${item.name}" class="cart-item-image">
      <div class="cart-item-info">
        <h4 class="cart-item-name">${item.name}</h4>
        <span class="cart-item-price">$${item.price.toLocaleString('es-MX')}</span>
        <div class="cart-item-controls">
          <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
          <span class="cart-item-qty">${item.quantity}</span>
          <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
          <button class="remove-item-btn" onclick="removeFromCart(${item.id})">Eliminar</button>
        </div>
      </div>
    </div>
  `).join('');
  
  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  cartTotal.textContent = `$${total.toLocaleString('es-MX')}`;
  checkoutBtn.disabled = false;
}

// ========================================
// CHATBOT
// ========================================
let chatMessages = [];
let isTyping = false;

function setupChatbot() {
  const chatBtn = document.getElementById('chatbot-btn');
  const chatWindow = document.getElementById('chatbot-window');
  const chatClose = document.getElementById('chatbot-close');
  const chatForm = document.getElementById('chat-form');
  const chatInput = document.getElementById('chat-input');

  chatBtn.addEventListener('click', () => {
    chatWindow.classList.toggle('active');
    if (chatWindow.classList.contains('active') && chatMessages.length === 0) {
      addBotMessage("Hola! Soy Nubi, tu asistente de ventas. Estoy aqui para ayudarte a encontrar el mueble perfecto. Puedes preguntarme sobre sofas, precios, materiales o cualquier duda que tengas. Como puedo ayudarte hoy?");
    }
  });

  chatClose.addEventListener('click', () => {
    chatWindow.classList.remove('active');
  });

  chatForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const message = chatInput.value.trim();
    if (!message || isTyping) return;
    
    addUserMessage(message);
    chatInput.value = '';
    
    await processMessage(message);
  });
}

function addUserMessage(text) {
  chatMessages.push({ role: 'user', content: text });
  renderChatMessages();
}

function addBotMessage(text) {
  chatMessages.push({ role: 'assistant', content: text });
  renderChatMessages();
}

function renderChatMessages() {
  const container = document.getElementById('chat-messages');
  container.innerHTML = chatMessages.map(msg => `
    <div class="chat-message ${msg.role === 'user' ? 'user' : 'bot'}">
      ${msg.content}
    </div>
  `).join('');
  
  if (isTyping) {
    container.innerHTML += `
      <div class="chat-message bot typing">
        <span class="typing-dot"></span>
        <span class="typing-dot"></span>
        <span class="typing-dot"></span>
      </div>
    `;
  }
  
  container.scrollTop = container.scrollHeight;
}

async function processMessage(userMessage) {
  isTyping = true;
  renderChatMessages();
  
  const sendBtn = document.querySelector('#chat-form button');
  sendBtn.disabled = true;
  
  try {
    const response = await fetch('/api/chatbot', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ 
        message: userMessage,
        cart: cart,
        products: products
      })
    });
    
    const data = await response.json();
    isTyping = false;
    addBotMessage(data.response);
  } catch (error) {
    console.error('Error:', error);
    isTyping = false;
    // Respuesta local si falla el API
    const localResponse = getLocalResponse(userMessage);
    addBotMessage(localResponse);
  }
  
  sendBtn.disabled = false;
}

function getLocalResponse(message) {
  const msg = message.toLowerCase();
  
  // Saludos
  if (msg.includes('hola') || msg.includes('buenos') || msg.includes('buenas')) {
    return "Hola! Bienvenido a Nubi Muebles. Tenemos una gran variedad de sofas, sillones y mas. En que puedo ayudarte?";
  }
  
  // Precios
  if (msg.includes('precio') || msg.includes('cuesta') || msg.includes('costo') || msg.includes('barato')) {
    return "Nuestros precios van desde $399 (pufs) hasta $4,999 (sets completos). Los sofas en L mas populares estan entre $2,499 y $3,499. Quieres que te muestre opciones en un rango especifico?";
  }
  
  // Sofas en L
  if (msg.includes('sofa l') || msg.includes('sofa en l') || msg.includes('esquinero')) {
    const sofasL = products.filter(p => p.category === 'sofas-l');
    return `Tenemos ${sofasL.length} opciones de sofas en L:\n\n` + 
      sofasL.map(s => `- ${s.name}: $${s.price.toLocaleString('es-MX')}`).join('\n') +
      '\n\nTodos incluyen envio gratis. Te interesa alguno en particular?';
  }
  
  // Sillones
  if (msg.includes('sillon') || msg.includes('butaca')) {
    const sillones = products.filter(p => p.category === 'sillones');
    return `Tenemos hermosos sillones individuales:\n\n` + 
      sillones.map(s => `- ${s.name}: $${s.price.toLocaleString('es-MX')}`).join('\n') +
      '\n\nPerfectos para complementar tu sala!';
  }
  
  // Envio
  if (msg.includes('envio') || msg.includes('envios') || msg.includes('entrega')) {
    return "Ofrecemos envio GRATIS en compras mayores a $1,500. El tiempo de entrega es de 3-7 dias habiles. Para areas metropolitanas, puede ser en 24-48 horas.";
  }
  
  // Garantia
  if (msg.includes('garantia') || msg.includes('devolucion')) {
    return "Todos nuestros muebles tienen 2 anos de garantia contra defectos de fabrica. Ademas, tienes 30 dias para devoluciones si no estas satisfecho.";
  }
  
  // Materiales
  if (msg.includes('material') || msg.includes('tela') || msg.includes('piel')) {
    return "Trabajamos con materiales premium: telas de alta resistencia, terciopelo, lino, piel genuina y piel sintetica. Todos son faciles de limpiar y muy durables.";
  }
  
  // Colores
  if (msg.includes('color') || msg.includes('colores')) {
    return "La mayoria de nuestros muebles estan disponibles en varios colores: gris, blanco, azul, verde, marron y beige. Puedes consultar las opciones de cada producto.";
  }
  
  // Pago
  if (msg.includes('pago') || msg.includes('pagar') || msg.includes('cuotas') || msg.includes('meses')) {
    return "Aceptamos todas las tarjetas de credito y debito. Puedes pagar hasta en 12 meses sin intereses. Tambien aceptamos PayPal y transferencia bancaria.";
  }
  
  // Carrito
  if (msg.includes('carrito') || msg.includes('compra')) {
    if (cart.length === 0) {
      return "Tu carrito esta vacio. Te recomiendo ver nuestros sofas en L, son los mas populares! Haz clic en el boton + de cualquier producto para agregarlo.";
    }
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    return `Tienes ${cart.length} producto(s) en tu carrito por un total de $${total.toLocaleString('es-MX')}. Puedes ver tu carrito haciendo clic en el icono del carrito arriba.`;
  }
  
  // Recomendaciones
  if (msg.includes('recomiend') || msg.includes('mejor') || msg.includes('popular')) {
    return "Nuestros productos mas vendidos son:\n\n" +
      "1. Sofa L Moderno Gris - $2,499 (mas vendido)\n" +
      "2. Sofa Modular Nube - $3,299 (nuevo)\n" +
      "3. Sofa Curvo Boucle - $4,299 (premium)\n\n" +
      "Cual te gustaria conocer mas?";
  }
  
  // Default
  return "Gracias por tu mensaje! Puedo ayudarte con informacion sobre nuestros sofas, sillones, precios, envios, formas de pago o recomendaciones. Que te gustaria saber?";
}

// ========================================
// NOTIFICACIONES
// ========================================
function showNotification(message) {
  const notification = document.getElementById('notification');
  notification.textContent = message;
  notification.classList.add('show');
  
  setTimeout(() => {
    notification.classList.remove('show');
  }, 3000);
}

// ========================================
// CHECKOUT
// ========================================
function checkout() {
  if (cart.length === 0) return;
  
  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  alert(`Gracias por tu compra!\n\nTotal: $${total.toLocaleString('es-MX')}\n\nEn una tienda real, aqui te llevaria al proceso de pago.`);
  
  cart = [];
  saveCart();
  updateCartBadge();
  closeCart();
}
