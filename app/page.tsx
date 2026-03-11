import Script from 'next/script'

export default function HomePage() {
  return (
    <>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Playfair+Display:wght@600;700&display=swap" rel="stylesheet" />
      <link rel="stylesheet" href="/css/styles.css" />
      
      {/* Header */}
      <header className="header">
        <div className="header-content">
          <a href="/" className="logo">
            <div className="logo-icon">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
              </svg>
            </div>
            <span className="logo-text">Nubi Muebles</span>
          </a>
          
          <nav className="nav">
            <ul className="nav-links">
              <li><a href="#productos">Productos</a></li>
              <li><a href="#categorias">Categorias</a></li>
              <li><a href="#nosotros">Nosotros</a></li>
              <li><a href="#contacto">Contacto</a></li>
            </ul>
          </nav>
          
          <div className="header-actions">
            <button className="icon-btn" id="cart-btn" aria-label="Carrito de compras">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
              </svg>
              <span className="cart-badge" id="cart-badge" style={{display: 'none'}}>0</span>
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <div className="hero-text">
            <h1>Muebles que transforman tu hogar</h1>
            <p>Descubre nuestra coleccion de sofas, sillones y muebles modernos diseñados para brindarte comodidad y estilo en cada rincon de tu casa.</p>
            <div className="hero-buttons">
              <a href="#productos" className="btn btn-primary">Ver Catalogo</a>
              <a href="#categorias" className="btn btn-outline">Explorar</a>
            </div>
          </div>
          <div className="hero-image">
            <img src="/images/hero-sofa.jpg" alt="Sofa moderno en sala elegante" />
          </div>
        </div>
      </section>

      {/* Productos Section */}
      <section className="products-section" id="productos">
        <div className="section-header">
          <h2>Nuestra Coleccion</h2>
          <p>Encuentra el mueble perfecto para cada espacio de tu hogar</p>
        </div>
        
        <div className="filters" id="categorias">
          <button className="filter-btn active" data-filter="todos">Todos</button>
          <button className="filter-btn" data-filter="sofas-l">Sofas en L</button>
          <button className="filter-btn" data-filter="modulares">Modulares</button>
          <button className="filter-btn" data-filter="sillones">Sillones</button>
          <button className="filter-btn" data-filter="sofa-camas">Sofa Camas</button>
          <button className="filter-btn" data-filter="sofas">Sofas</button>
          <button className="filter-btn" data-filter="complementos">Complementos</button>
        </div>
        
        <div className="products-grid" id="products-grid">
          {/* Los productos se cargan con JavaScript */}
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section" id="nosotros">
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 00-10.026 0 1.106 1.106 0 00-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12" />
              </svg>
            </div>
            <h3>Envio Gratis</h3>
            <p>En compras mayores a $1,500 a todo el pais</p>
          </div>
          
          <div className="feature-card">
            <div className="feature-icon">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
              </svg>
            </div>
            <h3>2 Anos de Garantia</h3>
            <p>Cobertura total contra defectos de fabrica</p>
          </div>
          
          <div className="feature-card">
            <div className="feature-icon">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25v10.5A2.25 2.25 0 004.5 19.5z" />
              </svg>
            </div>
            <h3>Pago Seguro</h3>
            <p>Hasta 12 meses sin intereses</p>
          </div>
          
          <div className="feature-card">
            <div className="feature-icon">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99" />
              </svg>
            </div>
            <h3>30 Dias Devolucion</h3>
            <p>Si no estas satisfecho, te devolvemos tu dinero</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer" id="contacto">
        <div className="footer-content">
          <div className="footer-brand">
            <span className="logo-text">Nubi Muebles</span>
            <p>Transformando hogares con muebles de calidad desde 2015. Diseno, comodidad y estilo para cada espacio.</p>
          </div>
          
          <div className="footer-section">
            <h4>Productos</h4>
            <ul>
              <li><a href="#productos">Sofas en L</a></li>
              <li><a href="#productos">Sofas Modulares</a></li>
              <li><a href="#productos">Sillones</a></li>
              <li><a href="#productos">Sofa Camas</a></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>Ayuda</h4>
            <ul>
              <li><a href="#">Envios</a></li>
              <li><a href="#">Devoluciones</a></li>
              <li><a href="#">Garantia</a></li>
              <li><a href="#">FAQ</a></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>Contacto</h4>
            <ul>
              <li><a href="tel:8006824683">800-NUBI-MUE</a></li>
              <li><a href="mailto:hola@nubimuebles.com">hola@nubimuebles.com</a></li>
              <li><a href="#">WhatsApp</a></li>
            </ul>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>© 2024 Nubi Muebles. Todos los derechos reservados.</p>
        </div>
      </footer>

      {/* Cart Modal */}
      <div className="cart-overlay" id="cart-overlay"></div>
      <div className="cart-modal" id="cart-modal">
        <div className="cart-header">
          <h3>Tu Carrito</h3>
          <button className="close-btn" id="close-cart" aria-label="Cerrar carrito">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div className="cart-items" id="cart-items">
          <div className="cart-empty">
            <p>Tu carrito esta vacio</p>
          </div>
        </div>
        <div className="cart-footer">
          <div className="cart-total">
            <span>Total:</span>
            <span id="cart-total">$0</span>
          </div>
          <button className="checkout-btn" id="checkout-btn" disabled>
            Finalizar Compra
          </button>
        </div>
      </div>

      {/* Chatbot */}
      <button className="chatbot-button" id="chatbot-btn" aria-label="Abrir chat de ayuda">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z" />
        </svg>
      </button>

      <div className="chatbot-window" id="chatbot-window">
        <div className="chatbot-header">
          <div className="chatbot-avatar">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456z" />
            </svg>
          </div>
          <div className="chatbot-info">
            <h4>Nubi Asistente</h4>
            <span>Tu asesor de muebles</span>
          </div>
          <button className="chatbot-close" id="chatbot-close" aria-label="Cerrar chat">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div className="chat-messages" id="chat-messages">
          {/* Los mensajes se cargan con JavaScript */}
        </div>
        <form className="chatbot-input" id="chat-form">
          <input 
            type="text" 
            id="chat-input" 
            placeholder="Escribe tu mensaje..." 
            autoComplete="off"
          />
          <button type="submit" aria-label="Enviar mensaje">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
            </svg>
          </button>
        </form>
      </div>

      {/* Notification */}
      <div className="notification" id="notification"></div>

      <Script src="/js/app.js" strategy="afterInteractive" />
    </>
  )
}
