// =======================================================
// A. SIMULACIÓN DE API (Cumplimiento de Requerimiento B)
// =======================================================

// Función que simula una llamada a un endpoint de la API
async function obtenerDatosAPI(endpoint) {
  // Retraso simulado para ver el efecto de carga
  await new Promise((resolve) => setTimeout(resolve, 800))

  const datosEmpresa = {
    nombre: "TechStore Pro",
    lema: "Tu socio confiable en tecnología de vanguardia",
    direccion: "Av. Tecnológica 456, Ciudad Tech",
    telefono: "555-TECH-PRO",
    email: "info@techstore.com",
    horario: "Lunes a Viernes: 9:00 - 19:00 | Sábados: 10:00 - 14:00",
    mensaje_bienvenida:
      "¡Bienvenido a TechStore Pro! Encuentra las mejores computadoras, componentes y accesorios tecnológicos. Calidad garantizada y precios competitivos.",
  }

  const datosProductos = [
    {
      id: 1,
      nombre: "PC Gamer RTX 4070",
      precio: 1599.99,
      categoria: "Computadoras",
      descripcion: "Intel Core i7, 32GB RAM, RTX 4070 12GB, SSD 1TB",
      imagen: "/public/gaming-desktop-computer-rgb-lights.jpg",
      stock: "En stock",
    },
    {
      id: 2,
      nombre: "Laptop Dell XPS 15",
      precio: 2299.99,
      categoria: "Laptops",
      descripcion: "Intel i9, 64GB RAM, RTX 4060, Pantalla 4K OLED",
      imagen: "/public/dell-xps-laptop-open-display.jpg",
      stock: "En stock",
    },
    {
      id: 3,
      nombre: "Procesador AMD Ryzen 9 7950X",
      precio: 699.99,
      categoria: "Componentes",
      descripcion: "16 núcleos, 32 hilos, hasta 5.7 GHz",
      imagen: "/public/amd-ryzen-processor-chip.jpg",
      stock: "En stock",
    },
    {
      id: 4,
      nombre: "Tarjeta Gráfica RTX 4090",
      precio: 1899.99,
      categoria: "Componentes",
      descripcion: "24GB GDDR6X, Ray Tracing, DLSS 3.0",
      imagen: "/public/nvidia-rtx-graphics-card.jpg",
      stock: "En stock",
    },
    {
      id: 5,
      nombre: "Memoria RAM Corsair 32GB",
      precio: 149.99,
      categoria: "Componentes",
      descripcion: "DDR5 6000MHz, RGB, Kit 2x16GB",
      imagen: "/public/corsair-rgb-ram-memory-sticks.jpg",
      stock: "En stock",
    },
    {
      id: 6,
      nombre: "SSD Samsung 990 PRO 2TB",
      precio: 249.99,
      categoria: "Almacenamiento",
      descripcion: "NVMe PCIe 4.0, Velocidad 7450 MB/s",
      imagen: "/public/samsung-nvme-ssd-drive.jpg",
      stock: "En stock",
    },
    {
      id: 7,
      nombre: 'Monitor LG UltraGear 27" 4K',
      precio: 699.99,
      categoria: "Periféricos",
      descripcion: "144Hz, 1ms, HDR10, G-Sync Compatible",
      imagen: "/public/gaming-monitor-ultrawide-display.jpg",
      stock: "En stock",
    },
    {
      id: 8,
      nombre: "Teclado Mecánico Logitech G915",
      precio: 249.99,
      categoria: "Periféricos",
      descripcion: "RGB, Switches táctiles, Inalámbrico",
      imagen: "/public/mechanical-gaming-keyboard-rgb-backlit.jpg",
      stock: "En stock",
    },
  ]

  const datosNoticias = [
    {
      id: 1,
      titulo: "¡Mega Descuento! RTX 4070 con 20% OFF",
      fecha: "2025-12-05",
      resumen:
        "Aprovecha esta increíble oferta en tarjetas gráficas RTX 4070. Stock limitado, solo esta semana. Mejora tu setup gaming ahora.",
    },
    {
      id: 2,
      titulo: "Nuevas Laptops HP Victus con AMD Ryzen 7000",
      fecha: "2025-12-01",
      resumen:
        "Ya disponibles las nuevas laptops gaming HP Victus con procesadores AMD Ryzen 7000 y gráficas RTX 4060. Potencia y portabilidad al mejor precio.",
    },
    {
      id: 3,
      titulo: "Promoción Especial: Arma tu PC Gamer",
      fecha: "2025-11-28",
      resumen:
        "Compra todos los componentes para tu PC y recibe 15% de descuento. Incluye asesoría técnica gratuita y ensamblaje profesional.",
    },
  ]

  switch (endpoint) {
    case "/empresa":
      return { exito: true, datos: datosEmpresa }
    case "/productos":
      return { exito: true, datos: datosProductos }
    case "/noticias":
      return { exito: true, datos: datosNoticias }
    default:
      return { exito: false, mensaje: "Endpoint no encontrado" }
  }
}

// =======================================================
// B. FUNCIONES DE RENDERING (Manipulación del DOM)
// =======================================================

const mainContainer = document.getElementById("contenido-principal")

/**
 * Función para limpiar el contenedor principal y mostrar un mensaje de carga.
 */
function mostrarCarga() {
  mainContainer.innerHTML = `
        <div class="loader">
            <div class="spinner"></div>
            <h2>Cargando Contenido...</h2>
        </div>
    `
}

/**
 * Renderiza la página de Inicio (Index).
 * Cumple con: Presentación del negocio, mensaje de bienvenida e info básica (API).
 */
async function renderInicio() {
  mostrarCarga()

  // 1. Obtener datos de la API
  const respuesta = await obtenerDatosAPI("/empresa")
  const empresa = respuesta.datos

  const respuestaNoticias = await obtenerDatosAPI("/noticias")
  const noticias = respuestaNoticias.datos

  // 2. Construir el HTML
  const html = `
        <section id="presentacion-negocio">
            <div class="hero-section">
                <h1>${empresa.nombre}</h1>
                <p class="lema">${empresa.lema}</p>
                <img src="/public/technology-store-computers-laptops-gaming-setup.jpg" 
                     alt="Banner principal TechStore" 
                     class="hero-image">
                <h2>¡Bienvenido! 👋</h2>
                <p style="font-size: 1.2em; margin-top: 15px;">${empresa.mensaje_bienvenida}</p>
            </div>
        </section>

        <section id="informacion-basica">
            <h2 style="text-align: center; color: var(--color-oscuro); margin-bottom: 30px; font-size: 2em;">
                ¿Por qué elegir TechStore Pro?
            </h2>
            <div class="info-grid">
                <div class="info-item">
                    <span class="icon">🚚</span>
                    <h3>Envío Rápido</h3>
                    <p>Entregas en 24-48 horas en toda la ciudad</p>
                </div>
                <div class="info-item">
                    <span class="icon">✅</span>
                    <h3>Garantía Oficial</h3>
                    <p>Todos nuestros productos con garantía del fabricante</p>
                </div>
                <div class="info-item">
                    <span class="icon">💬</span>
                    <h3>Soporte Técnico</h3>
                    <p>Asesoría personalizada antes y después de la compra</p>
                </div>
                <div class="info-item">
                    <span class="icon">💳</span>
                    <h3>Pago Seguro</h3>
                    <p>Múltiples métodos de pago, cuotas sin interés</p>
                </div>
            </div>

            <div class="card" style="margin-top: 40px;">
                <h3>📍 Información de Contacto</h3>
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 20px; margin-top: 20px;">
                    <div>
                        <p><strong>📍 Dirección:</strong></p>
                        <p>${empresa.direccion}</p>
                    </div>
                    <div>
                        <p><strong>📞 Teléfono:</strong></p>
                        <p>${empresa.telefono}</p>
                    </div>
                    <div>
                        <p><strong>📧 Email:</strong></p>
                        <p>${empresa.email}</p>
                    </div>
                    <div>
                        <p><strong>🕒 Horario:</strong></p>
                        <p>${empresa.horario}</p>
                    </div>
                </div>
            </div>
        </section>

        <section id="noticias-destacadas" style="margin-top: 40px;">
            <h2 style="text-align: center; color: var(--color-oscuro); margin-bottom: 30px; font-size: 2em;">
                📢 Últimas Noticias y Promociones
            </h2>
            <div class="noticias-container">
                ${noticias
                  .map(
                    (n) => `
                    <div class="noticia-item">
                        <span class="fecha">${formatearFecha(n.fecha)}</span>
                        <h3>${n.titulo}</h3>
                        <p>${n.resumen}</p>
                    </div>
                `,
                  )
                  .join("")}
            </div>
        </section>
    `

  // 3. Insertar el HTML en el DOM
  mainContainer.innerHTML = html
}

/**
 * Renderiza la página de Productos.
 * Cumple con: Contenido relacionado al negocio + datos (API)
 */
async function renderProductos() {
  mostrarCarga()

  // 1. Obtener datos de la API (2do endpoint)
  const resProductos = await obtenerDatosAPI("/productos")
  const productos = resProductos.datos

  // 2. Construir el HTML
  const productosHTML = productos
    .map(
      (p) => `
        <div class="producto-item card">
            <img src="${p.imagen}" alt="${p.nombre}">
            <div class="producto-info">
                <span class="producto-categoria">${p.categoria}</span>
                <h4>${p.nombre}</h4>
                <p class="producto-descripcion">${p.descripcion}</p>
                <p class="precio">$${p.precio.toFixed(2)}</p>
                <span class="producto-stock">${p.stock}</span>
            </div>
        </div>
    `,
    )
    .join("")

  const html = `
        <div class="productos-header">
            <h1>💻 Nuestros Productos</h1>
            <p>Encuentra la mejor tecnología al mejor precio. Calidad garantizada en cada producto.</p>
        </div>
        
        <div class="producto-grid">
            ${productosHTML}
        </div>
    `

  // 3. Insertar el HTML en el DOM
  mainContainer.innerHTML = html
}

/**
 * Renderiza la página Acerca de. (Contenido estático + API)
 */
async function renderAcerca() {
  mostrarCarga()
  const resEmpresa = await obtenerDatosAPI("/empresa")
  const empresa = resEmpresa.datos

  const html = `
        <div class="productos-header">
            <h1>Sobre ${empresa.nombre}</h1>
            <p>Conoce más sobre nosotros y nuestra misión</p>
        </div>

        <div class="card">
            <h2>🏢 Nuestra Historia</h2>
            <p>TechStore Pro nació hace más de 15 años con la visión de democratizar el acceso a la tecnología de calidad. Comenzamos como una pequeña tienda de barrio y hoy somos uno de los principales distribuidores de componentes de computación en la región.</p>
            <p>Nuestra pasión por la tecnología y el compromiso con nuestros clientes nos han permitido crecer constantemente, siempre manteniendo nuestros valores fundamentales: calidad, precio justo y atención personalizada.</p>
        </div>
        
        <div class="info-grid" style="margin-top: 30px;">
            <div class="card" style="text-align: center;">
                <span class="icon" style="font-size: 3em;">🎯</span>
                <h3>Misión</h3>
                <p>Ser el aliado tecnológico preferido de nuestros clientes, ofreciendo productos de calidad superior, asesoría experta y servicio excepcional.</p>
            </div>
            <div class="card" style="text-align: center;">
                <span class="icon" style="font-size: 3em;">🚀</span>
                <h3>Visión</h3>
                <p>Convertirnos en la cadena líder de tiendas de tecnología a nivel nacional, expandiendo nuestra presencia y manteniendo la excelencia en el servicio.</p>
            </div>
            <div class="card" style="text-align: center;">
                <span class="icon" style="font-size: 3em;">💎</span>
                <h3>Valores</h3>
                <p>Honestidad, calidad, innovación, servicio al cliente y pasión por la tecnología guían cada una de nuestras acciones.</p>
            </div>
        </div>

        <div class="card" style="margin-top: 30px;">
            <h2>🌟 Por qué confiar en nosotros</h2>
            <ul style="margin-left: 20px; color: var(--color-texto-claro); line-height: 2;">
                <li>✅ Más de 15 años de experiencia en el sector tecnológico</li>
                <li>✅ Productos 100% originales con garantía oficial</li>
                <li>✅ Equipo de técnicos certificados para asesorarte</li>
                <li>✅ Soporte post-venta dedicado</li>
                <li>✅ Mejores precios del mercado garantizados</li>
                <li>✅ Instalaciones amplias con showroom de productos</li>
            </ul>
        </div>
        
        <div class="card">
            <h2>📍 Nuestra Ubicación</h2>
            <p style="font-size: 1.1em;">Visítanos en <strong>${empresa.direccion}</strong></p>
            <p>Estamos en el corazón del distrito tecnológico de la ciudad, con amplio estacionamiento y fácil acceso en transporte público.</p>
            <p style="margin-top: 20px;"><strong>Horario de atención:</strong> ${empresa.horario}</p>
        </div>
    `

  mainContainer.innerHTML = html
}

/**
 * Renderiza la página Contacto. (Contenido estático)
 */
async function renderContacto() {
  mostrarCarga()

  // Pequeño delay para simular carga consistente
  await new Promise((resolve) => setTimeout(resolve, 300))

  const html = `
        <div class="productos-header">
            <h1>📧 Contáctanos</h1>
            <p>¿Tienes preguntas? Estamos aquí para ayudarte</p>
        </div>
        
        <div class="card">
            <h2>📞 Información de Contacto Rápido</h2>
            <div class="info-grid">
                <div class="info-item">
                    <span class="icon">📱</span>
                    <h3>Teléfono</h3>
                    <p>555-TECH-PRO</p>
                    <p style="font-size: 0.9em; color: var(--color-texto-claro);">Lun-Vie: 9:00-19:00</p>
                </div>
                <div class="info-item">
                    <span class="icon">📧</span>
                    <h3>Email</h3>
                    <p>info@techstore.com</p>
                    <p style="font-size: 0.9em; color: var(--color-texto-claro);">Respuesta en 24hrs</p>
                </div>
                <div class="info-item">
                    <span class="icon">💬</span>
                    <h3>WhatsApp</h3>
                    <p>+1 555-8324-PRO</p>
                    <p style="font-size: 0.9em; color: var(--color-texto-claro);">Chat directo</p>
                </div>
            </div>
        </div>

        <form class="formulario-contacto card" id="form-contacto">
            <h2 style="text-align: center; margin-bottom: 25px;">Envíanos un Mensaje</h2>
            
            <label for="nombre">Nombre Completo</label>
            <input type="text" id="nombre" name="nombre" placeholder="Tu nombre" required>

            <label for="email">Correo Electrónico</label>
            <input type="email" id="email" name="email" placeholder="tu@email.com" required>

            <label for="telefono">Teléfono (opcional)</label>
            <input type="tel" id="telefono" name="telefono" placeholder="555-1234">

            <label for="asunto">Asunto</label>
            <input type="text" id="asunto" name="asunto" placeholder="¿En qué podemos ayudarte?" required>

            <label for="mensaje">Mensaje</label>
            <textarea id="mensaje" name="mensaje" rows="6" placeholder="Escribe tu mensaje aquí..." required></textarea>

            <button type="submit">📨 Enviar Mensaje</button>
        </form>

        <div class="card" style="text-align: center;">
            <h2>📍 Visítanos</h2>
            <p style="font-size: 1.1em; margin: 20px 0;">
                <strong>TechStore Pro</strong><br>
                Av. Tecnológica 456, Ciudad Tech<br>
                Edificio Tech Plaza, Planta Baja
            </p>
            <p>Lunes a Viernes: 9:00 - 19:00 | Sábados: 10:00 - 14:00</p>
        </div>
    `

  mainContainer.innerHTML = html

  // Agregar event listener al formulario
  document.getElementById("form-contacto").addEventListener("submit", manejarEnvioFormulario)
}

/**
 * Maneja el envío del formulario de contacto
 */
function manejarEnvioFormulario(event) {
  event.preventDefault()

  // Obtener los valores del formulario
  const nombre = document.getElementById("nombre").value
  const email = document.getElementById("email").value

  // Mostrar mensaje de éxito
  alert(`¡Gracias ${nombre}! Tu mensaje ha sido enviado correctamente. Te responderemos a ${email} lo antes posible.`)

  // Limpiar el formulario
  event.target.reset()
}

/**
 * Función auxiliar para formatear fechas
 */
function formatearFecha(fechaStr) {
  const fecha = new Date(fechaStr)
  const opciones = { year: "numeric", month: "long", day: "numeric" }
  return fecha.toLocaleDateString("es-ES", opciones)
}

// =======================================================
// C. LÓGICA DE NAVEGACIÓN Y EVENTOS
// =======================================================

/**
 * Objeto que mapea las rutas (data-pagina) a sus funciones de rendering.
 */
const rutas = {
  inicio: renderInicio,
  productos: renderProductos,
  acerca: renderAcerca,
  contacto: renderContacto,
}

/**
 * Maneja la navegación dinámica al hacer clic en un enlace del menú.
 * Cumplimiento de Requerimiento A: El menú NO debe recargar toda la página.
 */
function manejarNavegacion(event) {
  // 1. Prevenir la recarga de la página (comportamiento por defecto del <a>)
  event.preventDefault()

  // 2. Obtener la página a cargar desde el atributo data-pagina
  const link = event.target
  const nombrePagina = link.getAttribute("data-pagina")

  if (!nombrePagina) return // Salir si no tiene el atributo

  // 3. Ejecutar la función de rendering correspondiente
  const funcionRender = rutas[nombrePagina]
  if (funcionRender) {
    // Scroll al inicio de la página
    window.scrollTo({ top: 0, behavior: "smooth" })

    // Carga el nuevo contenido
    funcionRender()

    // Opcional: Actualizar la URL sin recargar (para historial y compartir)
    const nuevaURL = nombrePagina === "inicio" ? "index.html" : `${nombrePagina}.html`
    history.pushState({ pagina: nombrePagina }, "", nuevaURL)

    // 4. Actualizar clase 'activo' en el menú (efecto visual)
    document.querySelectorAll("#menu-navegacion a").forEach((a) => {
      a.classList.remove("activo")
    })
    link.classList.add("activo")
  } else {
    mainContainer.innerHTML = '<div class="card"><h1>Error 404</h1><p>Página no encontrada.</p></div>'
  }
}

/**
 * Inicializa los listeners y el contenido inicial.
 */
function iniciarApp() {
  // 1. Agregar el EventListener al menú completo (delegación de eventos)
  const navMenu = document.getElementById("menu-navegacion")
  navMenu.addEventListener("click", manejarNavegacion)

  // 2. Determinar qué página cargar al inicio (según la URL actual)
  const path = window.location.pathname.split("/").pop()
  let paginaInicial = "inicio"

  if (path.includes("productos.html")) {
    paginaInicial = "productos"
  } else if (path.includes("acerca.html")) {
    paginaInicial = "acerca"
  } else if (path.includes("contacto.html")) {
    paginaInicial = "contacto"
  }

  // 3. Cargar el contenido inicial y establecer el enlace como activo
  rutas[paginaInicial]()
  const linkActivo = document.querySelector(`[data-pagina="${paginaInicial}"]`)
  if (linkActivo) {
    linkActivo.classList.add("activo")
  }
}

// Iniciar la aplicación cuando el DOM esté completamente cargado
document.addEventListener("DOMContentLoaded", iniciarApp)

// Manejar la navegación del botón 'Atrás' del navegador
window.addEventListener("popstate", (event) => {
  if (event.state && event.state.pagina) {
    const funcionRender = rutas[event.state.pagina]
    if (funcionRender) {
      funcionRender()
      // Actualizar clase 'activo' en el menú
      document.querySelectorAll("#menu-navegacion a").forEach((a) => {
        a.classList.remove("activo")
      })
      const linkActivo = document.querySelector(`[data-pagina="${event.state.pagina}"]`)
      if (linkActivo) {
        linkActivo.classList.add("activo")
      }
    }
  }
})
