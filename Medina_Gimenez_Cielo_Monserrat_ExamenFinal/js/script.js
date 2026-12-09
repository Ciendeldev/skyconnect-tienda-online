/* =========================================================
   SkyConnect · Tienda Online — script principal
   1. Utilidades
   2. Encabezado: menú hamburguesa, sección activa y progreso
   3. Catálogo: fetch de productos.json, destacados, filtros,
      orden, precio máximo, búsqueda y "ver más"
   4. Ficha de producto y vitrina de la portada
   5. Formulario de contacto (validación)
   6. Animaciones al hacer scroll y contadores
   ========================================================= */

'use strict';

/* Con JavaScript activo se habilitan las animaciones de entrada (ver .js .revelar en styles.css). */
document.documentElement.classList.add('js');

const TELEFONO_WHATSAPP = '595994222542';
/* Servicio que reenvía el formulario a skyconnect.ventas@gmail.com.
   La clave es pública a propósito: solo permite enviar a ese correo. */
const SERVICIO_CORREO = 'https://api.web3forms.com/submit';
const CLAVE_FORMULARIO = '8a0c549a-d793-4161-bb9c-17f762adccfe';
const RUTA_CATALOGO = 'datos/productos.json';
const PRODUCTOS_POR_PAGINA = 9;

const NOMBRES_CATEGORIA = {
  celulares: 'Celulares',
  notebooks: 'Notebooks',
  tablets: 'Tablets',
  accesorios: 'Accesorios'
};

const EMOJI_CATEGORIA = {
  celulares: '📱',
  notebooks: '💻',
  tablets: '📲',
  accesorios: '🎧'
};

const formatoGuaranies = new Intl.NumberFormat('es-PY');
const IMAGEN_RESERVA = 'img/favicon.svg';
const PATRON_IMAGEN_LOCAL = /^img\/[\w.-]+\.(png|jpe?g|webp|svg|gif|avif)$/i;

const estado = {
  productos: [],
  categoria: 'todos',
  busqueda: '',
  orden: 'destacados',
  precioMaximo: Infinity,
  mostrados: PRODUCTOS_POR_PAGINA
};


/* ---------------------------------------------------------
   1. Utilidades
   --------------------------------------------------------- */

function formatearPrecio(precio) {
  return 'Gs. ' + formatoGuaranies.format(precio);
}

/* Evita repetir la marca cuando el modelo ya la incluye (ej. "POCO F8 Pro"). */
function nombreProducto(producto) {
  if (producto.category === 'accesorios') {
    return producto.model;
  }
  const yaIncluyeMarca = producto.model.toLowerCase().startsWith(producto.brand.toLowerCase());
  return yaIncluyeMarca ? producto.model : producto.brand + ' ' + producto.model;
}

function marcaVisible(producto) {
  return producto.category === 'accesorios' ? 'SkyConnect' : producto.brand;
}

function enlaceWhatsapp(mensaje) {
  return 'https://wa.me/' + TELEFONO_WHATSAPP + '?text=' + encodeURIComponent(mensaje);
}

function mensajeProducto(producto) {
  return '¡Hola SkyConnect! 👋 Me interesa el ' + nombreProducto(producto) + ' ' + EMOJI_CATEGORIA[producto.category] +
    ' (' + producto.sku + '). ¿Está disponible? 🙌';
}

/* Crea un elemento con clase y texto. Se usa textContent para que
   ningún dato del catálogo se interprete como HTML. */
function crearElemento(etiqueta, clase, texto) {
  const elemento = document.createElement(etiqueta);
  if (clase) {
    elemento.className = clase;
  }
  if (texto !== undefined) {
    elemento.textContent = texto;
  }
  return elemento;
}

/* Crea un ícono que usa los símbolos definidos al inicio de index.html. */
function crearIcono(nombre) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('class', 'icono');
  svg.setAttribute('aria-hidden', 'true');
  const uso = document.createElementNS('http://www.w3.org/2000/svg', 'use');
  uso.setAttribute('href', '#icono-' + nombre);
  svg.appendChild(uso);
  return svg;
}

function crearImagen(src, alt, clase) {
  const imagen = document.createElement('img');
  imagen.src = src;
  imagen.alt = alt;
  imagen.loading = 'lazy';
  if (clase) {
    imagen.className = clase;
  }
  return imagen;
}


/* ---------------------------------------------------------
   2. Encabezado
   --------------------------------------------------------- */

const encabezado = document.getElementById('encabezado');
const botonMenu = document.getElementById('menu-boton');
const menuPrincipal = document.getElementById('menu-principal');
const barraProgreso = document.getElementById('progreso');
const botonArriba = document.getElementById('volver-arriba');

function cerrarMenu() {
  menuPrincipal.classList.remove('abierto');
  botonMenu.classList.remove('abierto');
  botonMenu.setAttribute('aria-expanded', 'false');
  botonMenu.setAttribute('aria-label', 'Abrir menú');
}

botonMenu.addEventListener('click', () => {
  const abierto = menuPrincipal.classList.toggle('abierto');
  botonMenu.classList.toggle('abierto', abierto);
  botonMenu.setAttribute('aria-expanded', String(abierto));
  botonMenu.setAttribute('aria-label', abierto ? 'Cerrar menú' : 'Abrir menú');
});

menuPrincipal.querySelectorAll('a').forEach((enlace) => {
  enlace.addEventListener('click', cerrarMenu);
});

document.addEventListener('keydown', (evento) => {
  if (evento.key === 'Escape' && menuPrincipal.classList.contains('abierto')) {
    cerrarMenu();
    botonMenu.focus();
  }
});

/* Sombra del encabezado, barra de progreso y botón "volver arriba". */
function actualizarAlDesplazar() {
  const recorrido = document.documentElement.scrollHeight - window.innerHeight;
  const avance = recorrido > 0 ? window.scrollY / recorrido : 0;
  barraProgreso.style.transform = 'scaleX(' + avance + ')';
  encabezado.classList.toggle('con-sombra', window.scrollY > 10);
  botonArriba.classList.toggle('visible', window.scrollY > 700);
}

window.addEventListener('scroll', actualizarAlDesplazar, { passive: true });
actualizarAlDesplazar();

botonArriba.addEventListener('click', () => {
  window.scrollTo({ top: 0 });
});

/* Resalta en el menú la sección que se está viendo. */
const enlacesMenu = menuPrincipal.querySelectorAll('.navegacion__lista a');
const observadorSecciones = new IntersectionObserver((entradas) => {
  entradas.forEach((entrada) => {
    if (entrada.isIntersecting) {
      enlacesMenu.forEach((enlace) => {
        enlace.classList.toggle('activo', enlace.getAttribute('href') === '#' + entrada.target.id);
      });
    }
  });
}, { rootMargin: '-45% 0px -50% 0px' });

document.querySelectorAll('main section[id]').forEach((seccion) => observadorSecciones.observe(seccion));


/* ---------------------------------------------------------
   3. Catálogo
   --------------------------------------------------------- */

const listaDestacados = document.getElementById('lista-destacados');
const listaProductos = document.getElementById('lista-productos');
const contador = document.getElementById('contador');
const sinResultados = document.getElementById('sin-resultados');
const botonVerMas = document.getElementById('ver-mas');
const buscador = document.getElementById('buscador');
const selectorOrden = document.getElementById('orden');
const rangoPrecio = document.getElementById('precio-maximo');
const valorPrecio = document.getElementById('precio-maximo-valor');
const botonesFiltro = document.querySelectorAll('.filtro');

/* Revisa y limpia el catálogo antes de usarlo. Descarta los productos
   incompletos o con datos inválidos, y acepta solo imágenes locales de img/:
   así un productos.json dañado o manipulado no rompe la página ni puede
   inyectar enlaces peligrosos (por ejemplo, javascript:). */
function texto(valor, porDefecto = '') {
  return typeof valor === 'string' && valor.trim() ? valor.trim().slice(0, 600) : porDefecto;
}

function imagenLocal(ruta) {
  return typeof ruta === 'string' && PATRON_IMAGEN_LOCAL.test(ruta) ? ruta : '';
}

function normalizarCatalogo(datos) {
  if (!Array.isArray(datos)) {
    throw new Error('El catálogo no es una lista');
  }
  const vistos = new Set();
  const productos = [];
  datos.forEach((item) => {
    if (!item || typeof item !== 'object') {
      return;
    }
    const sku = texto(item.sku);
    const precio = Number(item.price_pyg);
    const valido = sku && !vistos.has(sku) && texto(item.brand) && texto(item.model) &&
      Object.hasOwn(NOMBRES_CATEGORIA, item.category) && Number.isFinite(precio) && precio > 0;
    if (!valido) {
      return;
    }
    vistos.add(sku);
    const imagen = imagenLocal(item.image_url) || IMAGEN_RESERVA;
    productos.push({
      sku,
      brand: texto(item.brand),
      model: texto(item.model),
      category: item.category,
      featured: item.featured === true,
      price_pyg: Math.round(precio),
      description: texto(item.description, 'Consultanos por WhatsApp para más detalles.'),
      general_description: texto(item.general_description),
      image_url: imagen,
      full_image_url: imagenLocal(item.full_image_url) || imagen,
      image_alt: texto(item.image_alt),
      specifications: Array.isArray(item.specifications)
        ? item.specifications
          .filter((fila) => Array.isArray(fila) && texto(fila[0]) && texto(fila[1]))
          .map(([dato, valor]) => [texto(dato), texto(valor)])
        : []
    });
  });
  if (!productos.length) {
    throw new Error('El catálogo no tiene productos válidos');
  }
  return productos;
}

/* Lee productos.json con fetch. Al abrir index.html con doble clic
   el navegador bloquea fetch sobre archivos locales: en ese caso se
   usa la copia de respaldo incluida en index.html. */
async function cargarCatalogo() {
  try {
    const respuesta = await fetch(RUTA_CATALOGO);
    if (!respuesta.ok) {
      throw new Error('Respuesta ' + respuesta.status);
    }
    return normalizarCatalogo(await respuesta.json());
  } catch (error) {
    console.info('fetch no disponible al abrir el archivo localmente; se usa la copia de respaldo del catálogo.');
    const respaldo = document.getElementById('catalogo-respaldo');
    return normalizarCatalogo(JSON.parse(respaldo.textContent));
  }
}

function crearTarjeta(producto) {
  const nombre = nombreProducto(producto);
  const tarjeta = crearElemento('article', 'tarjeta');

  const figura = crearElemento('figure', 'tarjeta__imagen');
  const imagen = crearImagen(producto.image_url, producto.image_alt || nombre);
  imagen.addEventListener('error', () => {
    figura.classList.add('sin-foto');
    figura.dataset.texto = 'Foto no disponible';
    imagen.remove();
  });
  figura.appendChild(imagen);

  if (producto.featured) {
    figura.appendChild(crearElemento('span', 'insignia', 'Destacado'));
  }

  const cuerpo = crearElemento('div', 'tarjeta__cuerpo');
  cuerpo.appendChild(crearElemento('p', 'tarjeta__marca', marcaVisible(producto) + ' · ' + NOMBRES_CATEGORIA[producto.category]));
  cuerpo.appendChild(crearElemento('h3', 'tarjeta__titulo', nombre));
  cuerpo.appendChild(crearElemento('p', 'tarjeta__detalle', producto.description));
  cuerpo.appendChild(crearElemento('p', 'tarjeta__precio', formatearPrecio(producto.price_pyg)));
  cuerpo.appendChild(crearElemento('p', 'tarjeta__sku', 'SKU ' + producto.sku + ' · IVA incluido'));

  const acciones = crearElemento('div', 'tarjeta__acciones');
  const botonDetalle = crearElemento('button', 'boton boton--contorno', 'Ver detalles');
  botonDetalle.type = 'button';
  botonDetalle.addEventListener('click', () => abrirFicha(producto));

  const botonWhatsapp = crearElemento('a', 'boton boton--whatsapp tarjeta__whatsapp');
  botonWhatsapp.href = enlaceWhatsapp(mensajeProducto(producto));
  botonWhatsapp.target = '_blank';
  botonWhatsapp.rel = 'noopener noreferrer';
  botonWhatsapp.setAttribute('aria-label', 'Consultar por WhatsApp: ' + nombre);
  botonWhatsapp.appendChild(crearIcono('whatsapp'));

  acciones.append(botonDetalle, botonWhatsapp);
  cuerpo.appendChild(acciones);

  tarjeta.append(figura, cuerpo);
  return tarjeta;
}

/* Destacados: los productos marcados con "featured" en el JSON. */
function mostrarDestacados() {
  const destacados = estado.productos.filter((producto) => producto.featured);
  listaDestacados.replaceChildren(...destacados.map(crearTarjeta));
}

function desplazarCarrusel(direccion) {
  const tarjeta = listaDestacados.querySelector('.tarjeta');
  const paso = tarjeta ? tarjeta.offsetWidth + 22 : 300;
  listaDestacados.scrollBy({ left: direccion * paso });
}

document.getElementById('destacados-anterior').addEventListener('click', () => desplazarCarrusel(-1));
document.getElementById('destacados-siguiente').addEventListener('click', () => desplazarCarrusel(1));

/* Completa contadores de categorías y los resúmenes "desde Gs." */
function mostrarResumenCategorias() {
  document.querySelector('[data-cantidad="todos"]').textContent = estado.productos.length;

  Object.keys(NOMBRES_CATEGORIA).forEach((categoria) => {
    const deCategoria = estado.productos.filter((producto) => producto.category === categoria);
    const precioMinimo = Math.min(...deCategoria.map((producto) => producto.price_pyg));

    document.querySelector('[data-cantidad="' + categoria + '"]').textContent = deCategoria.length;
    document.querySelector('[data-resumen="' + categoria + '"]').replaceChildren(
      deCategoria.length + ' modelos',
      document.createElement('br'),
      'desde ' + formatearPrecio(precioMinimo)
    );
  });
}

function configurarRangoPrecio() {
  const precioMaximo = Math.max(...estado.productos.map((producto) => producto.price_pyg));
  const tope = Math.ceil(precioMaximo / 500000) * 500000;
  rangoPrecio.max = tope;
  rangoPrecio.value = tope;
}

function coincideConBusqueda(producto) {
  if (!estado.busqueda) {
    return true;
  }
  const texto = [producto.sku, producto.brand, producto.model, producto.description, producto.category]
    .join(' ')
    .toLowerCase();
  return texto.includes(estado.busqueda);
}

function ordenarProductos(lista) {
  const copia = [...lista];
  if (estado.orden === 'precio-menor') {
    copia.sort((a, b) => a.price_pyg - b.price_pyg);
  } else if (estado.orden === 'precio-mayor') {
    copia.sort((a, b) => b.price_pyg - a.price_pyg);
  } else if (estado.orden === 'nombre') {
    copia.sort((a, b) => nombreProducto(a).localeCompare(nombreProducto(b), 'es'));
  } else {
    copia.sort((a, b) => Number(b.featured) - Number(a.featured));
  }
  return copia;
}

function mostrarCatalogo() {
  const filtrados = ordenarProductos(estado.productos.filter((producto) => {
    const coincideCategoria = estado.categoria === 'todos' || producto.category === estado.categoria;
    const dentroDelPrecio = producto.price_pyg <= estado.precioMaximo;
    return coincideCategoria && dentroDelPrecio && coincideConBusqueda(producto);
  }));

  const visibles = filtrados.slice(0, estado.mostrados);
  listaProductos.replaceChildren(...visibles.map(crearTarjeta));

  sinResultados.hidden = filtrados.length > 0;
  botonVerMas.hidden = filtrados.length <= estado.mostrados;
  botonVerMas.textContent = 'Ver más productos (' + (filtrados.length - visibles.length) + ')';
  contador.textContent = filtrados.length === 1
    ? '1 producto encontrado'
    : 'Mostrando ' + visibles.length + ' de ' + filtrados.length + ' productos';
}

function reiniciarPaginacion() {
  estado.mostrados = PRODUCTOS_POR_PAGINA;
}

function elegirCategoria(categoria) {
  estado.categoria = categoria;
  reiniciarPaginacion();
  botonesFiltro.forEach((boton) => {
    const activo = boton.dataset.categoria === categoria;
    boton.classList.toggle('activo', activo);
    boton.setAttribute('aria-pressed', String(activo));
  });
  mostrarCatalogo();
}

botonesFiltro.forEach((boton) => {
  boton.addEventListener('click', () => elegirCategoria(boton.dataset.categoria));
});

buscador.addEventListener('input', () => {
  estado.busqueda = buscador.value.trim().toLowerCase();
  reiniciarPaginacion();
  mostrarCatalogo();
});

selectorOrden.addEventListener('change', () => {
  estado.orden = selectorOrden.value;
  mostrarCatalogo();
});

rangoPrecio.addEventListener('input', () => {
  const valor = Number(rangoPrecio.value);
  const sinLimite = valor >= Number(rangoPrecio.max);
  estado.precioMaximo = sinLimite ? Infinity : valor;
  valorPrecio.textContent = sinLimite ? 'Sin límite' : 'Hasta ' + formatearPrecio(valor);
  reiniciarPaginacion();
  mostrarCatalogo();
});

botonVerMas.addEventListener('click', () => {
  estado.mostrados += PRODUCTOS_POR_PAGINA;
  mostrarCatalogo();
});

document.getElementById('limpiar-filtros').addEventListener('click', () => {
  buscador.value = '';
  selectorOrden.value = 'destacados';
  rangoPrecio.value = rangoPrecio.max;
  valorPrecio.textContent = 'Sin límite';
  estado.busqueda = '';
  estado.orden = 'destacados';
  estado.precioMaximo = Infinity;
  elegirCategoria('todos');
});

/* Enlaces de categorías, cupones y pie aplican el filtro correspondiente. */
document.querySelectorAll('[data-filtro-rapido]').forEach((enlace) => {
  enlace.addEventListener('click', () => {
    buscador.value = '';
    estado.busqueda = '';
    elegirCategoria(enlace.dataset.filtroRapido);
  });
});

async function iniciarCatalogo() {
  try {
    estado.productos = await cargarCatalogo();
    mostrarDestacados();
    mostrarResumenCategorias();
    configurarRangoPrecio();
    mostrarCatalogo();
  } catch (error) {
    const aviso = 'No se pudo cargar el catálogo. Consultanos por WhatsApp al 0994 222 542.';
    listaDestacados.replaceChildren(crearElemento('p', 'mensaje-vacio', aviso));
    listaProductos.replaceChildren(crearElemento('p', 'mensaje-vacio', aviso));
    contador.textContent = '';
  }
}

iniciarCatalogo();


/* ---------------------------------------------------------
   4. Ficha de producto y vitrina de la portada
   --------------------------------------------------------- */

const ficha = document.getElementById('ficha');
const fichaImagen = document.getElementById('ficha-imagen');
const fichaAmpliar = document.getElementById('ficha-ampliar');
const fichaEspecificaciones = document.getElementById('ficha-especificaciones');
const fichaRelacionados = document.getElementById('ficha-relacionados');

function abrirFicha(producto) {
  const nombre = nombreProducto(producto);
  const fotoCompleta = producto.full_image_url || producto.image_url;

  fichaImagen.src = fotoCompleta;
  fichaImagen.alt = producto.image_alt || nombre;
  fichaAmpliar.href = fotoCompleta;

  document.getElementById('ficha-categoria').textContent = marcaVisible(producto) + ' · ' + NOMBRES_CATEGORIA[producto.category];
  document.getElementById('ficha-titulo').textContent = nombre;
  document.getElementById('ficha-precio').textContent = formatearPrecio(producto.price_pyg);
  document.getElementById('ficha-sku').textContent = 'SKU ' + producto.sku + ' · IVA incluido · Disponibilidad a confirmar';
  document.getElementById('ficha-descripcion').textContent = producto.general_description || producto.description;

  const filas = (producto.specifications || []).map(([dato, valor]) => {
    const fila = document.createElement('tr');
    const encabezadoFila = crearElemento('th', '', dato);
    encabezadoFila.scope = 'row';
    fila.append(encabezadoFila, crearElemento('td', '', valor));
    return fila;
  });
  fichaEspecificaciones.replaceChildren(...filas);

  document.getElementById('ficha-whatsapp').href = enlaceWhatsapp(mensajeProducto(producto));

  /* Tres productos de la misma categoría con el precio más parecido. */
  const relacionados = estado.productos
    .filter((otro) => otro.category === producto.category && otro.sku !== producto.sku)
    .sort((a, b) => Math.abs(a.price_pyg - producto.price_pyg) - Math.abs(b.price_pyg - producto.price_pyg))
    .slice(0, 3);

  fichaRelacionados.replaceChildren(...relacionados.map((otro) => {
    const boton = crearElemento('button', 'relacionado');
    boton.type = 'button';
    const texto = crearElemento('span');
    texto.append(crearElemento('strong', '', nombreProducto(otro)), crearElemento('small', '', formatearPrecio(otro.price_pyg)));
    boton.append(crearImagen(otro.image_url, nombreProducto(otro)), texto);
    boton.addEventListener('click', () => {
      abrirFicha(otro);
      ficha.scrollTop = 0;
    });
    return boton;
  }));

  if (!ficha.open) {
    ficha.showModal();
  }
}

/* Botón de cierre y clic sobre el fondo del diálogo. */
document.querySelectorAll('.dialogo').forEach((dialogo) => {
  dialogo.querySelector('[data-cerrar]').addEventListener('click', () => dialogo.close());
  dialogo.addEventListener('click', (evento) => {
    if (evento.target === dialogo) {
      dialogo.close();
    }
  });
});


/* Vitrina de la portada: pasa sola los equipos cada 5 segundos.
   Se pausa al pasar el mouse o al usar el teclado sobre ella. */
const vitrina = document.getElementById('vitrina');
const diapositivas = Array.from(vitrina.querySelectorAll('.vitrina__slide'));
const puntosVitrina = document.getElementById('vitrina-puntos');
const sinAnimaciones = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let diapositivaActual = 0;
let temporizadorVitrina = null;

function mostrarDiapositiva(indice) {
  diapositivaActual = (indice + diapositivas.length) % diapositivas.length;
  diapositivas.forEach((diapositiva, posicion) => {
    const activa = posicion === diapositivaActual;
    diapositiva.classList.toggle('activa', activa);
    diapositiva.setAttribute('aria-hidden', String(!activa));
  });
  puntosVitrina.querySelectorAll('button').forEach((punto, posicion) => {
    punto.setAttribute('aria-current', String(posicion === diapositivaActual));
  });
}

function iniciarVitrina() {
  if (sinAnimaciones || temporizadorVitrina) {
    return;
  }
  temporizadorVitrina = setInterval(() => mostrarDiapositiva(diapositivaActual + 1), 5000);
}

function pausarVitrina() {
  clearInterval(temporizadorVitrina);
  temporizadorVitrina = null;
}

diapositivas.forEach((diapositiva, posicion) => {
  const punto = document.createElement('button');
  punto.type = 'button';
  punto.setAttribute('aria-label', 'Ver ' + diapositiva.querySelector('strong').textContent);
  punto.addEventListener('click', () => mostrarDiapositiva(posicion));
  puntosVitrina.appendChild(punto);
});

document.getElementById('vitrina-ver').addEventListener('click', () => {
  const sku = diapositivas[diapositivaActual].dataset.sku;
  const producto = estado.productos.find((item) => item.sku === sku);
  if (producto) {
    abrirFicha(producto);
  }
});

const zonaVitrina = vitrina.parentElement;
zonaVitrina.addEventListener('mouseenter', pausarVitrina);
zonaVitrina.addEventListener('mouseleave', iniciarVitrina);
zonaVitrina.addEventListener('focusin', pausarVitrina);
zonaVitrina.addEventListener('focusout', iniciarVitrina);

mostrarDiapositiva(0);
iniciarVitrina();


/* ---------------------------------------------------------
   5. Formulario de contacto
   --------------------------------------------------------- */

const formulario = document.getElementById('formulario-contacto');
const botonEnviar = formulario.querySelector('button[type="submit"]');
const textoBotonEnviar = botonEnviar.querySelector('span');
const estadoFormulario = document.getElementById('estado-formulario');
const contadorMensaje = document.getElementById('contador-mensaje');
/* Usuario con letras, números y . _ % + -; dominio con partes separadas
   por puntos y una terminación de al menos 2 letras (.com, .py, .org). */
const PATRON_CORREO = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/;

const REGLAS = {
  nombre(valor) {
    if (!valor) {
      return 'Ingresá tu nombre.';
    }
    return valor.length < 2 ? 'El nombre debe tener al menos 2 letras.' : '';
  },
  correo(valor) {
    if (!valor) {
      return 'Ingresá tu correo electrónico.';
    }
    return PATRON_CORREO.test(valor) ? '' : 'El correo no es válido. Ejemplo: nombre@correo.com';
  },
  mensaje(valor) {
    if (!valor) {
      return 'Escribí tu consulta.';
    }
    return valor.length < 10 ? 'El mensaje debe tener al menos 10 caracteres.' : '';
  }
};

function validarCampo(campo) {
  const error = REGLAS[campo.id](campo.value.trim());
  const contenedor = campo.closest('.campo');
  document.getElementById('error-' + campo.id).textContent = error;
  campo.setAttribute('aria-invalid', error ? 'true' : 'false');
  contenedor.classList.toggle('con-error', Boolean(error));
  contenedor.classList.toggle('es-valido', !error);
  return error === '';
}

const camposFormulario = ['nombre', 'correo', 'mensaje'].map((id) => document.getElementById(id));

/* Protección contra envíos repetidos: espera mínima entre una consulta y otra. */
const ESPERA_ENTRE_ENVIOS = 20000;
let ultimoEnvio = 0;

camposFormulario.forEach((campo) => {
  /* Valida al salir del campo y, si ya tenía error, mientras se corrige. */
  campo.addEventListener('blur', () => {
    if (campo.value.trim()) {
      validarCampo(campo);
    }
  });
  campo.addEventListener('input', () => {
    if (campo.getAttribute('aria-invalid') === 'true') {
      validarCampo(campo);
    }
  });
});

formulario.mensaje.addEventListener('input', () => {
  contadorMensaje.textContent = formulario.mensaje.value.length + '/500';
});

formulario.addEventListener('submit', async (evento) => {
  evento.preventDefault();
  estadoFormulario.className = 'formulario__estado';
  estadoFormulario.replaceChildren();

  const resultados = camposFormulario.map(validarCampo);
  const primerError = camposFormulario.find((campo, indice) => !resultados[indice]);

  if (primerError) {
    estadoFormulario.classList.add('formulario__estado--error');
    estadoFormulario.textContent = 'Revisá los campos marcados en rojo para continuar.';
    primerError.focus();
    return;
  }

  const nombre = formulario.nombre.value.trim();

  if (Date.now() - ultimoEnvio < ESPERA_ENTRE_ENVIOS) {
    const segundos = Math.ceil((ESPERA_ENTRE_ENVIOS - (Date.now() - ultimoEnvio)) / 1000);
    estadoFormulario.classList.add('formulario__estado--error');
    estadoFormulario.textContent = 'Ya recibimos una consulta tuya hace instantes. Esperá ' + segundos + ' segundos para enviar otra.';
    return;
  }

  /* Si el campo trampa viene marcado, quien envía es un bot: se simula el éxito sin mandar nada. */
  if (document.getElementById('botcheck').checked) {
    estadoFormulario.classList.add('formulario__estado--exito');
    estadoFormulario.textContent = '✅ ¡Gracias! Recibimos tu consulta.';
    formulario.reset();
    return;
  }
  const correo = formulario.correo.value.trim();
  const mensaje = formulario.mensaje.value.trim();

  /* La página no tiene servidor propio: la consulta se manda al servicio
     gratuito Web3Forms, que la reenvía al correo de la tienda. */
  botonEnviar.disabled = true;
  textoBotonEnviar.textContent = ' Enviando…';

  try {
    const controlador = new AbortController();
    const espera = setTimeout(() => controlador.abort(), 15000);
    const respuesta = await fetch(SERVICIO_CORREO, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        access_key: CLAVE_FORMULARIO,
        subject: 'Nueva consulta web de ' + nombre,
        from_name: 'Web SkyConnect',
        name: nombre,
        email: correo,
        message: mensaje
      }),
      signal: controlador.signal
    });
    clearTimeout(espera);
    const datos = await respuesta.json();
    if (!datos.success) {
      throw new Error(datos.message);
    }

    estadoFormulario.classList.add('formulario__estado--exito');
    estadoFormulario.textContent = '✅ ¡Gracias, ' + nombre + '! Recibimos tu consulta y te respondemos a ' + correo + ' en horario de atención.';
    ultimoEnvio = Date.now();
    formulario.reset();
    contadorMensaje.textContent = '0/500';
    camposFormulario.forEach((campo) => campo.closest('.campo').classList.remove('es-valido'));
  } catch (error) {
    /* Sin internet o con el servicio caído, no se pierde la consulta:
       los datos quedan en el formulario y se ofrece WhatsApp. */
    estadoFormulario.classList.add('formulario__estado--error');
    const enlace = crearElemento('a', '', 'escribinos por WhatsApp');
    enlace.href = enlaceWhatsapp('¡Hola SkyConnect! 👋 Soy ' + nombre + ' (✉️ ' + correo + ').\n💬 ' + mensaje);
    enlace.target = '_blank';
    enlace.rel = 'noopener noreferrer';
    estadoFormulario.append('No pudimos enviar tu consulta. Revisá tu conexión e intentá de nuevo, o ', enlace, '.');
  } finally {
    botonEnviar.disabled = false;
    textoBotonEnviar.textContent = ' Enviar consulta';
  }
});


/* ---------------------------------------------------------
   6. Animaciones al hacer scroll y contadores
   --------------------------------------------------------- */

const observadorRevelar = new IntersectionObserver((entradas, observador) => {
  entradas.forEach((entrada) => {
    if (entrada.isIntersecting) {
      entrada.target.classList.add('visible');
      observador.unobserve(entrada.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.revelar').forEach((elemento) => observadorRevelar.observe(elemento));

function animarContador(elemento) {
  const final = Number(elemento.dataset.contar);
  const duracion = 1200;
  const inicio = performance.now();

  function paso(ahora) {
    const progreso = Math.min((ahora - inicio) / duracion, 1);
    elemento.textContent = Math.round(final * (1 - Math.pow(1 - progreso, 3)));
    if (progreso < 1) {
      requestAnimationFrame(paso);
    }
  }
  requestAnimationFrame(paso);
}

const observadorContadores = new IntersectionObserver((entradas, observador) => {
  entradas.forEach((entrada) => {
    if (entrada.isIntersecting) {
      animarContador(entrada.target);
      observador.unobserve(entrada.target);
    }
  });
}, { threshold: 0.6 });

document.querySelectorAll('[data-contar]').forEach((elemento) => observadorContadores.observe(elemento));
