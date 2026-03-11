import { NextRequest, NextResponse } from 'next/server'

interface Product {
  id: number
  name: string
  category: string
  price: number
  description: string
}

interface CartItem extends Product {
  quantity: number
}

export async function POST(request: NextRequest) {
  try {
    const { message, cart, products } = await request.json() as {
      message: string
      cart: CartItem[]
      products: Product[]
    }
    
    const response = generateResponse(message, cart, products)
    
    return NextResponse.json({ response })
  } catch {
    return NextResponse.json(
      { response: "Lo siento, hubo un error. Por favor intenta de nuevo." },
      { status: 500 }
    )
  }
}

function generateResponse(message: string, cart: CartItem[], products: Product[]): string {
  const msg = message.toLowerCase()
  
  // Saludos
  if (msg.includes('hola') || msg.includes('buenos') || msg.includes('buenas') || msg.includes('hey')) {
    return "¡Hola! Bienvenido a Nubi Muebles. 🛋️ Soy tu asistente virtual y estoy aqui para ayudarte a encontrar el mueble perfecto. ¿Buscas algo en especifico? Tenemos sofas en L, modulares, sillones y mucho mas."
  }
  
  // Despedidas
  if (msg.includes('adios') || msg.includes('gracias') || msg.includes('bye') || msg.includes('chao')) {
    return "¡Gracias por visitar Nubi Muebles! Si tienes mas preguntas, aqui estare. ¡Que tengas un excelente dia!"
  }
  
  // Precios generales
  if (msg.includes('precio') || msg.includes('cuesta') || msg.includes('costo') || msg.includes('barato') || msg.includes('economico')) {
    return "Nuestros precios van desde $399 (pufs y complementos) hasta $4,999 (sets completos). Los sofas en L mas populares estan entre $2,499 y $3,499. ¿Te gustaria ver opciones en un rango de precio especifico?"
  }
  
  // Sofas en L
  if (msg.includes('sofa l') || msg.includes('sofa en l') || msg.includes('esquinero') || msg.includes('seccional')) {
    const sofasL = products.filter(p => p.category === 'sofas-l')
    return `¡Excelente eleccion! Los sofas en L son perfectos para aprovechar el espacio. Tenemos ${sofasL.length} opciones:\n\n` + 
      sofasL.map(s => `• ${s.name} - $${s.price.toLocaleString('es-MX')}`).join('\n') +
      '\n\n¿Te interesa alguno en particular? Puedo darte mas detalles.'
  }
  
  // Modulares
  if (msg.includes('modular')) {
    const modulares = products.filter(p => p.category === 'modulares')
    return `Los sofas modulares son super versatiles, puedes configurarlos como quieras:\n\n` + 
      modulares.map(s => `• ${s.name} - $${s.price.toLocaleString('es-MX')}`).join('\n') +
      '\n\nSon ideales si planeas cambiar la distribucion de tu sala.'
  }
  
  // Sillones
  if (msg.includes('sillon') || msg.includes('butaca') || msg.includes('individual')) {
    const sillones = products.filter(p => p.category === 'sillones')
    return `Tenemos hermosos sillones para complementar tu espacio:\n\n` + 
      sillones.map(s => `• ${s.name} - $${s.price.toLocaleString('es-MX')}`).join('\n') +
      '\n\n¡Perfectos para un rincon de lectura!'
  }
  
  // Sofa cama
  if (msg.includes('sofa cama') || msg.includes('sofacama') || msg.includes('convertible')) {
    const sofaCamas = products.filter(p => p.category === 'sofa-camas')
    return `Los sofa camas son ideales para recibir visitas:\n\n` + 
      sofaCamas.map(s => `• ${s.name} - $${s.price.toLocaleString('es-MX')}`).join('\n') +
      '\n\nSe convierten facilmente en cama matrimonial.'
  }
  
  // Envio
  if (msg.includes('envio') || msg.includes('envios') || msg.includes('entrega') || msg.includes('llega')) {
    return "📦 ¡Buenas noticias! Ofrecemos envio GRATIS en compras mayores a $1,500. El tiempo de entrega es:\n\n" +
      "• Area metropolitana: 24-48 horas\n" +
      "• Resto del pais: 3-7 dias habiles\n\n" +
      "Todos nuestros envios incluyen seguro y tracking."
  }
  
  // Garantia y devoluciones
  if (msg.includes('garantia') || msg.includes('devolucion') || msg.includes('devolver') || msg.includes('cambio')) {
    return "✅ Nuestra garantia incluye:\n\n" +
      "• 2 años contra defectos de fabrica\n" +
      "• 30 dias para devoluciones sin preguntas\n" +
      "• Servicio tecnico gratuito el primer año\n\n" +
      "Tu satisfaccion es nuestra prioridad."
  }
  
  // Materiales
  if (msg.includes('material') || msg.includes('tela') || msg.includes('piel') || msg.includes('cuero') || msg.includes('terciopelo')) {
    return "Trabajamos solo con materiales premium:\n\n" +
      "• Tela de alta resistencia (40,000+ ciclos)\n" +
      "• Terciopelo suave y elegante\n" +
      "• Lino natural transpirable\n" +
      "• Piel genuina importada\n" +
      "• Piel sintetica facil de limpiar\n\n" +
      "Todos son hipoalergenicos y faciles de mantener."
  }
  
  // Colores
  if (msg.includes('color') || msg.includes('colores') || msg.includes('tonos')) {
    return "🎨 La mayoria de nuestros muebles estan disponibles en:\n\n" +
      "• Gris (claro y oscuro)\n" +
      "• Blanco y crema\n" +
      "• Azul marino y celeste\n" +
      "• Verde oliva y esmeralda\n" +
      "• Marron y beige\n\n" +
      "¿Tienes alguna preferencia de color?"
  }
  
  // Formas de pago
  if (msg.includes('pago') || msg.includes('pagar') || msg.includes('cuotas') || msg.includes('meses') || msg.includes('tarjeta')) {
    return "💳 Formas de pago disponibles:\n\n" +
      "• Tarjetas de credito y debito\n" +
      "• Hasta 12 meses sin intereses\n" +
      "• PayPal\n" +
      "• Transferencia bancaria\n" +
      "• Efectivo contra entrega (areas seleccionadas)\n\n" +
      "¡Todas las transacciones son 100% seguras!"
  }
  
  // Carrito de compras
  if (msg.includes('carrito') || msg.includes('mi compra') || msg.includes('pedido')) {
    if (cart.length === 0) {
      return "Tu carrito esta vacio por ahora. 🛒\n\nTe recomiendo explorar nuestros sofas en L, ¡son los favoritos de nuestros clientes! Solo haz clic en el boton + de cualquier producto para agregarlo."
    }
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0)
    const items = cart.map(item => `• ${item.name} x${item.quantity}`).join('\n')
    return `Tu carrito tiene ${cart.length} producto(s):\n\n${items}\n\nTotal: $${total.toLocaleString('es-MX')}\n\nPuedes revisar tu carrito haciendo clic en el icono del carrito arriba. ¿Listo para finalizar tu compra?`
  }
  
  // Recomendaciones
  if (msg.includes('recomiend') || msg.includes('mejor') || msg.includes('popular') || msg.includes('vendido')) {
    return "⭐ Nuestros productos mas vendidos son:\n\n" +
      "1. Sofa L Moderno Gris - $2,499\n   → Nuestro bestseller, elegante y comodo\n\n" +
      "2. Sofa Modular Nube - $3,299\n   → Configurable, se adapta a cualquier espacio\n\n" +
      "3. Sofa Curvo Boucle - $4,299\n   → Pieza de diseñador, muy exclusiva\n\n" +
      "¿Cual te llama mas la atencion?"
  }
  
  // Dimensiones / espacio
  if (msg.includes('dimension') || msg.includes('tamaño') || msg.includes('mide') || msg.includes('espacio') || msg.includes('cabe')) {
    return "📏 Las dimensiones varian segun el modelo:\n\n" +
      "• Sofas en L: 260-300cm x 180-220cm\n" +
      "• Sofas 3 plazas: 200-220cm de ancho\n" +
      "• Sillones: 80-100cm de ancho\n\n" +
      "¿Tienes medidas especificas de tu espacio? Puedo ayudarte a elegir el tamaño ideal."
  }
  
  // Cuidados / limpieza
  if (msg.includes('limpi') || msg.includes('cuidado') || msg.includes('mancha') || msg.includes('mantenimiento')) {
    return "🧹 Consejos de cuidado:\n\n" +
      "• Aspirar semanalmente\n" +
      "• Limpiar manchas inmediatamente con paño humedo\n" +
      "• Evitar luz solar directa prolongada\n" +
      "• Girar cojines cada 2 semanas\n\n" +
      "Todos nuestros muebles tienen telas tratadas anti-manchas."
  }
  
  // Ofertas / descuentos
  if (msg.includes('oferta') || msg.includes('descuento') || msg.includes('promocion') || msg.includes('rebaja')) {
    return "🏷️ ¡Tenemos ofertas especiales!\n\n" +
      "• Sofa 3 Plazas Clasico: Precio especial\n" +
      "• 10% de descuento en tu primera compra\n" +
      "• Envio gratis en pedidos +$1,500\n\n" +
      "¿Te gustaria aprovechar alguna promocion?"
  }
  
  // Contacto / humano
  if (msg.includes('contacto') || msg.includes('telefono') || msg.includes('whatsapp') || msg.includes('humano') || msg.includes('persona')) {
    return "📞 Puedes contactarnos por:\n\n" +
      "• WhatsApp: +52 55 1234 5678\n" +
      "• Email: hola@nubimuebles.com\n" +
      "• Tel: 800-NUBI-MUE\n\n" +
      "Horario: Lunes a Sabado 9am-7pm\n\nPero tambien puedo ayudarte con la mayoria de tus dudas aqui."
  }
  
  // Respuesta por defecto
  return "¡Gracias por tu mensaje! Puedo ayudarte con:\n\n" +
    "• Catalogo de sofas, sillones y muebles\n" +
    "• Precios y formas de pago\n" +
    "• Informacion de envios y garantia\n" +
    "• Recomendaciones personalizadas\n" +
    "• Materiales y colores disponibles\n\n" +
    "¿Sobre que te gustaria saber mas?"
}
