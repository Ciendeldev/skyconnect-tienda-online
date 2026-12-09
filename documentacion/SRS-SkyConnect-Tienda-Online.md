# Especificación de Requisitos de Software (SRS)

Sitio web / Landing Page para SkyConnect · Tienda Online

| Atributo | Especificación |
|---|---|
| Nombre del proyecto | SkyConnect · Tienda Online |
| Asignatura | Computación Gráfica |
| Autora | Cielo Monserrat Medina Giménez |
| Modalidad | Individual |
| Fecha de elaboración | 1 de diciembre de 2026 |
| Última revisión | 9 de diciembre de 2026 |
| Fecha de entrega | 9 de diciembre de 2026 |
| Versión | 2.0 (versión final) |
## Resumen

Este documento especifica una landing page académica para SkyConnect · Tienda Online, marca de presentación elegida por la estudiante. La página presenta celulares, notebooks, tablets y accesorios, además de catálogo, servicios, políticas, preguntas frecuentes y contacto. La versión 2.0 alinea el alcance con el enunciado del examen final práctico: incorpora tres testimonios, un formulario de contacto validado que envía la consulta al correo de la tienda, correo, teléfono fijo, redes sociales y RUC en el pie, la paleta y tipografía indicadas y la estructura de carpetas exigida. La landing no muestra avisos académicos. El detalle del producto presenta la imagen completa, una descripción general seguida de una tabla de especificaciones y una acción para ampliar la fotografía. Los datos de origen y sus límites quedan documentados en este SRS.

El producto es informativo. No incluye carrito, checkout, pago en línea, cuentas, inventario sincronizado ni confirmación automática de reservas. La reserva se solicita por WhatsApp según la información suministrada.

## Control de cambios

| Versión | Fecha | Responsable | Cambio |
|---|---|---|---|
| 1.0 | 01/12/2026 | Cielo Monserrat Medina Giménez | Primera especificación de requisitos y landing |
| 1.1 | 07/12/2026 | Cielo Monserrat Medina Giménez | Corrección del catálogo de imágenes, vista completa y ampliable de fotos y descripción general antes de la tabla de especificaciones; ampliación de fotos |
| 1.2 | 07/12/2026 | Cielo Monserrat Medina Giménez | Reemplazo de fotos recortadas o con gráficos de tienda; corrección de la ficha para que coincida con iPhone 17; fuentes actualizadas |
| 1.3 | 07/12/2026 | Cielo Monserrat Medina Giménez | Ajuste de medios de pago y monedas aceptadas; ampliación de fichas técnicas en tablas |
| 1.4 | 07/12/2026 | Cielo Monserrat Medina Giménez | Descripción general de cada producto visible antes de la tabla técnica |
| 1.5 | 08/12/2026 | Cielo Monserrat Medina Giménez | Actualización de precios con referencias de Ciudad del Este y revisión de la identidad del proyecto |
| 1.6 | 08/12/2026 | Cielo Monserrat Medina Giménez | Confirmación de la fecha de entrega para el 09/12/2026 |
| 1.7 | 08/12/2026 | Cielo Monserrat Medina Giménez | Publicación de la landing en Vercel y registro de la URL de producción |
| 1.8 | 08/12/2026 | Cielo Monserrat Medina Giménez | Ampliación de Redmi y POCO; requisitos de seguridad y protocolo de verificación funcional, visual, de privacidad y de enlaces |
| 1.9 | 08/12/2026 | Cielo Monserrat Medina Giménez | Registro de ejecución de los 12 casos de aceptación en producción y corrección del favicon ausente |
| 2.0 | 09/12/2026 | Cielo Monserrat Medina Giménez | Versión final alineada con el examen final: testimonios, formulario, correo, redes, RUC, paleta y estructura de entrega; tecnologías, estructura, funcionamiento y modelo de datos; pruebas T-13 y T-14 |

## 1. Introducción

### 1.1 Propósito

Este SRS define requisitos comprobables para diseñar, construir y evaluar la landing académica. Está dirigido a la estudiante, al docente y al desarrollador. Sirve como acuerdo de alcance, guía de implementación y base para aceptar el resultado.

### 1.2 Alcance del producto

Sitio en español, adaptable a móviles y computadoras, estructurado como una página con navegación a Inicio, Destacados, Productos, Servicios, Testimonios, FAQ y Contacto. Permitirá explorar un catálogo de 34 registros en cuatro categorías, incluidos tres modelos Redmi y tres POCO, buscar y filtrar productos, abrir una ficha ampliada con imagen completa, especificaciones y consulta por WhatsApp. Se presentarán condiciones comerciales, testimonios, ubicación, formas de contacto y un formulario de consulta.

La información comercial y funcional de base se adaptó a la identidad SkyConnect elegida por la estudiante; el número de WhatsApp 0994 222 542 fue proporcionado por ella. REDMAGIC 11 Pro se incorporó como producto solicitado; su ficha usa la variante de referencia 16 GB/512 GB y un precio derivado de publicaciones locales. Las fotos son referenciales y no confirman por sí solas la variante, disponibilidad o precio. La entrega incluye la landing ejecutable, productos.json, logo, imágenes del catálogo y sus fuentes.

### 1.2.1 Adaptación de marca y contenido

La identidad aprobada para la página es “SkyConnect · Tienda Online”. La información visible se ajustó a las decisiones de la estudiante, incluido el contacto y el registro REDMAGIC 11 Pro con variante de referencia 16 GB/512 GB. Las fotografías son referenciales y no confirman la configuración; las fuentes y diferencias se detallan en fuentes-imagenes.md.

### 1.2.2 Alineación con el examen final

El enunciado del examen final práctico indica que la landing se construye según este SRS y fija además secciones, requerimientos técnicos y estructura de entrega obligatorios. Cuando la versión 1.9 de este documento y el enunciado diferían (testimonios, correo, redes, RUC, formulario, paleta y estructura de carpetas), la versión 2.0 adopta el enunciado. El RUC 80123456-7, la razón social SkyConnect S.R.L., el teléfono fijo, los testimonios y los perfiles sociales son datos ilustrativos exigidos por el enunciado.
### 1.3 Definiciones

| Término | Significado |
|---|---|
| Landing page | Página única que presenta un negocio y facilita una acción de consulta. |
| SKU | Identificador único del producto (por ejemplo PEP-CEL-002). |
| CTA | Llamada a la acción, como “Ver productos”. |
| PYG / Gs. | Guaraní paraguayo, moneda principal del catálogo. |
| Destacado | Producto marcado “Sí” en datos.md. |
| Dato de muestra | Contenido ficticio para demostración académica. |
| Testimonio | Opinión breve de un cliente con nombre y ciudad, de carácter ilustrativo. |
| Web3Forms | Servicio externo gratuito que recibe el formulario de contacto y lo reenvía al correo de la tienda. |

### 1.4 Referencias

1. datos.md, documento de datos base aportado para definir identidad, contenido, productos, servicios, contacto y estructura sugerida.
2. Campus Virtual UNISAL, Computación Gráfica, enunciado “SRS sitio web”, sesión 6071: objetivo, estructura mínima, formatos aceptados y extensión orientativa de 8–15 páginas.
3. Materiales entregados del curso: CompGraf-01_B-Fundamentos-de-la-Ingenieria-Web; CompGraf-20260909-ISO_9241-11_Usabilidad; CompGraf-20260909-Modelado_Web_CRUD_PHP_MySQL; CompGraf-20260819-HTML_DOM_Clase_Universitaria; CompGraf-20260819-Web_Components_Clase_Universitaria y CompGraf-20260812-JavaScript_Desarrollo_Web. Apoyo didáctico de interfaz y desarrollo; no son fuentes de hechos comerciales.
4. El enunciado recomienda orientación IEEE 830 o ISO/IEC/IEEE 29148. La estructura usa requisitos identificados y verificables, sin reclamar certificación o conformidad normativa completa.
5. fuentes-imagenes.md: procedencia de las 34 fotos fuente locales referenciales con 25 versiones normalizadas para tarjetas; no es fuente de precios, stock o disponibilidad.
6. fuentes-precios-CDE.md: referencias de precios contrastadas con listados de comercios y comparadores de Ciudad del Este, consulta del 8 de diciembre de 2026; las aproximaciones y sus límites se explicitan en el archivo.
7. Apple, “iPhone 17 — Technical Specifications”: https://www.apple.com/iphone-17/specs/; referencia de pantalla, almacenamiento y cámaras de la ficha PEP-CEL-005.
8. Enunciado del examen final práctico “Desarrollo de una Landing Page”, Ing. Adrián López, 2026: secciones obligatorias, requerimientos técnicos, estructura de entrega y distribución del puntaje.
9. Web3Forms, documentación de la API de formularios: https://docs.web3forms.com/.

### 1.5 Convenciones

“Debe” expresa una condición obligatoria. Cada requisito tiene un identificador. Los criterios RNF señalados como propuestos son metas técnicas sugeridas para este ejercicio.

La ubicación de Galería Jebai Center en el microcentro de Ciudad del Este y el horario 08:00–16:00 entre semana son ajustes solicitados por la estudiante; el mapa apunta a la galería de forma aproximada. No se verifica aquí un local específico dentro del centro. El teléfono de WhatsApp fue proporcionado por ella.

## 2. Descripción general del producto

SkyConnect · Tienda Online es una landing page estática que presenta un catálogo de tecnología y acompaña al visitante desde la exploración hasta la consulta. Permite conocer celulares, notebooks, tablets y accesorios; abrir una ficha con una descripción general del equipo, revisar después sus especificaciones técnicas en una tabla y consultar por WhatsApp precio y disponibilidad. También puede leer testimonios de clientes y enviar una consulta por el formulario de contacto, que llega al correo de la tienda. El recorrido se realiza en una sola página con navegación por secciones. No procesa compras ni pagos en línea.

### 2.1 Perspectiva

La landing será estática, sin servidor de aplicación ni base de datos. El script lee datos/productos.json mediante fetch; si el navegador bloquea esa lectura al abrir el archivo con doble clic, usa la copia del catálogo embebida en index.html. WhatsApp y mapas se abren mediante enlaces externos y el formulario envía la consulta mediante Web3Forms. Se publican el correo skyconnect.ventas@gmail.com y perfiles sociales ilustrativos. Las tipografías se incluyen localmente; la página conserva su contenido aunque los servicios externos no respondan.

### 2.2 Clases de usuario

| Usuario | Objetivo | Interacción |
|---|---|---|
| Visitante / potencial cliente | Conocer productos, precios, ubicación y condiciones. | Navegar, buscar, filtrar y consultar. |
| Visitante móvil | Acceder desde pantalla táctil. | Usar menú compacto y controles adaptables. |
| Evaluador académico | Comprobar requisitos y criterios. | Revisar secciones y probar navegación. |
| Editora del ejercicio | Actualizar contenido de demostración. | Editar archivos estáticos; no existe panel administrativo. |

No se requieren cuentas ni autenticación.

### 2.3 Funciones del producto

- Presentar identidad, eslogan y llamados a la acción.
- Mostrar siete destacados y 34 productos: 13 celulares (incluye tres Redmi y tres POCO), ocho notebooks, cuatro tablets y nueve accesorios.
- Filtrar por categoría; buscar por SKU, marca, modelo y descripción; abrir ficha detallada y ampliar imagen.
- Mostrar promociones, razones para elegir el negocio, garantía, pagos, envíos, cambios/devoluciones y FAQ.
- Mostrar tres testimonios de clientes con nombre y ciudad.
- Mostrar WhatsApp, teléfono fijo, correo, horario, ubicación y mapa aproximado, y un formulario de contacto (nombre, correo y mensaje) con validación y mensajes de error o de éxito.
- Mostrar en el pie redes sociales, correo, RUC y © 2026.

### 2.4 Entorno operativo

La landing funciona como una página estática en navegadores modernos de escritorio y móviles. El catálogo se mantiene en productos.json y también se incorpora en index.html para abrir la vista previa como archivo; las fotografías se sirven desde la carpeta local img. La página abre con doble clic en index.html, sin servidor. Los botones de WhatsApp, el enlace de ubicación y el envío del formulario requieren conexión a internet. La información de precio y disponibilidad se consulta con la tienda y no se sincroniza automáticamente.

### 2.5 Restricciones, supuestos y dependencias

- Usar datos.md para condiciones comerciales de muestra. No publicar cantidades de stock no verificadas. Las adaptaciones de marca, contacto y producto ilustrativo quedan identificadas como decisiones de la estudiante.
- El archivo fuente se declara didáctico y ficticio. La landing no incluye un aviso académico visible. Testimonios, RUC, razón social, teléfono fijo y perfiles sociales son ilustrativos y responden al enunciado del examen. Los precios son referencias de mercado documentadas en fuentes-precios-CDE.md; la disponibilidad y las ofertas de SkyConnect no están verificadas como vigentes.
- Precios referenciales en guaraníes, ajustados según referencias de Ciudad del Este y sujetos a confirmación por WhatsApp. Se muestran en PYG; la tienda acepta guaraníes, dólares y reales, y la cotización aplicable se confirma al pagar.
- No mostrar cantidades ni alertas de “últimas unidades”; la disponibilidad se confirma por WhatsApp.
- La reserva se solicita por WhatsApp indicando nombre y SKU, por 24 horas sin cargo; no se registra ni confirma en la página.
- Las imágenes se sirven desde 34 archivos fuente y 25 versiones normalizadas para evitar bloqueos de enlaces externos. Se identifican como referenciales y su procedencia se registra en fuentes-imagenes.md.
- No están definidos hosting, dominio, analítica, cotizador USD real, políticas para operación comercial o sistema de inventario; quedan fuera de alcance.
- WhatsApp, mapas y el envío del formulario (Web3Forms, plan gratuito de 250 envíos por mes) dependen de servicios externos. Se asume navegador moderno y, para usarlos, conexión a internet. Las tipografías Poppins e Inter van incluidas en css/fuentes.
- Estructura de entrega exigida: carpeta Medina_Gimenez_Cielo_Monserrat_ExamenFinal con index.html, css/styles.css, js/script.js, img/ y datos/productos.json, comprimida en .ZIP o publicada en GitHub.

### 2.6 Tecnologías utilizadas

La landing se construyó desde cero, sin frameworks, librerías ni herramientas de compilación, tal como exige el enunciado. Todo el código es propio y se ejecuta directamente en el navegador.

| Tecnología | Versión o estándar | Archivo | Para qué se usa |
|---|---|---|---|
| HTML5 | Estándar vigente del W3C/WHATWG | index.html | Estructura y contenido de la página con etiquetas semánticas: header, nav, main, section, article, footer, figure, blockquote, details, address y dialog. Incluye title, meta description, meta viewport y metadatos Open Graph. |
| CSS3 | Estándar vigente del W3C | css/styles.css | Diseño visual: variables CSS (custom properties) para la paleta, Flexbox y CSS Grid para la maquetación, 7 media queries para el diseño adaptable, transiciones y 4 animaciones con @keyframes, y @font-face para las tipografías locales. |
| JavaScript | ECMAScript 2017 o posterior, sin librerías (vanilla) | js/script.js | Interactividad: menú hamburguesa, lectura del catálogo con fetch, tarjetas generadas dinámicamente, filtros por categoría, búsqueda, orden y rango de precio, ficha de producto, carrusel de la portada y validación y envío del formulario. Usa async/await, funciones flecha, IntersectionObserver y la API del DOM. |
| JSON | RFC 8259 | datos/productos.json | Formato del catálogo: 34 productos con marca, modelo, precio, categoría, imagen y especificaciones. |
| SVG | Estándar del W3C | img/logo-skyconnect.svg, img/favicon.svg e iconos en línea | Logotipo, favicon e iconos vectoriales que se ven nítidos en cualquier pantalla. |

Recursos y servicios complementarios:

| Recurso | Uso |
|---|---|
| Tipografías Poppins (títulos) e Inter (texto) | Incluidas en css/fuentes/ en formatos TTF y WOFF2 con licencia SIL Open Font License, para que la página se vea igual sin internet. |
| Imágenes locales | 61 archivos en img/ (JPG, PNG, WEBP y SVG) con atributo alt descriptivo. |
| WhatsApp (enlaces wa.me) | Abre una conversación con el número de la tienda y un mensaje precargado; no requiere integración ni cuentas. |
| Web3Forms | Servicio gratuito que recibe el formulario de contacto mediante una petición POST en JSON y lo reenvía a skyconnect.ventas@gmail.com. |
| Google Maps | Enlace de búsqueda que muestra la ubicación aproximada del local. |
| Git y GitHub | Control de versiones y entrega: https://github.com/Ciendeldev/skyconnect-tienda-online. |
| Vercel | Publicación opcional del sitio estático por HTTPS: https://skyconnect-tienda-online-snowy.vercel.app/. |
| Google Chrome y Playwright | Navegador de referencia y herramienta de pruebas automatizadas utilizada para ejecutar los casos de aceptación de la sección 6. |

### 2.7 Estructura del proyecto

| Ruta | Contenido |
|---|---|
| Medina_Gimenez_Cielo_Monserrat_ExamenFinal/ | Carpeta de entrega con el nombre exigido (Apellido_Nombre_ExamenFinal). |
| index.html | Única página del sitio (778 líneas): navegación, siete secciones, ficha de producto y copia de respaldo del catálogo. |
| css/styles.css | Hoja de estilos única (unas 3.000 líneas), organizada por secciones: variables, base, componentes, secciones y diseño adaptable. |
| css/fuentes/ | Archivos de Poppins e Inter y la licencia de Poppins. |
| js/script.js | Script único (714 líneas), organizado en bloques numerados y comentados: utilidades, menú, catálogo, ficha y vitrina, formulario y animaciones. |
| img/ | Fotografías de productos, logotipo, favicon e icono para dispositivos Apple. |
| datos/productos.json | Catálogo de 34 productos leído con fetch. |

### 2.8 Funcionamiento de la página

1. El navegador abre index.html y carga css/styles.css, las tipografías locales y js/script.js. No se necesita servidor ni instalación.
2. El script intenta leer datos/productos.json con fetch. Si la página se abrió con doble clic, Chrome y Edge bloquean la lectura de archivos locales por seguridad; en ese caso el script usa la copia idéntica del catálogo incluida en index.html dentro de una etiqueta script de tipo application/json. Publicada por HTTPS, la lectura con fetch funciona directamente.
3. Con los datos cargados, el script genera las tarjetas de los 7 productos destacados y del catálogo. Cada tarjeta muestra imagen, nombre, detalle breve y precio en guaraníes con separador de miles.
4. Los filtros por categoría, la búsqueda por texto o SKU, el orden y el rango de precio se aplican sobre la lista en memoria, sin recargar la página.
5. Al elegir «Ver detalles» se abre una ficha (elemento dialog) con la foto ampliable, la descripción general, la tabla de especificaciones y productos relacionados. Se cierra con el botón, haciendo clic fuera o con la tecla Escape.
6. Los botones de WhatsApp arman el enlace wa.me con el número de la tienda y el nombre y SKU del producto.
7. El formulario de contacto valida cada campo al salir de él y al enviar: nombre de al menos 2 letras, correo con formato válido y mensaje de al menos 10 caracteres. Si hay errores, los marca en rojo con un mensaje junto al campo. Si todo es válido, envía los datos a Web3Forms con fetch, muestra «Enviando…» mientras espera y luego un mensaje de éxito o de error.
8. En pantallas de hasta 768 px el menú se reemplaza por un botón hamburguesa y las tarjetas y secciones se reorganizan en una o dos columnas. Si el sistema pide menos movimiento (prefers-reduced-motion), se desactivan las animaciones.

### 2.9 Modelo de datos del catálogo

Cada producto de datos/productos.json es un objeto con los siguientes campos:

| Campo | Tipo | Descripción |
|---|---|---|
| sku | Texto | Código único, por ejemplo PEP-CEL-001. |
| brand, model | Texto | Marca y modelo que forman el nombre visible. |
| category | Texto | celulares, notebooks, tablets o accesorios. |
| featured | Booleano | true si el producto aparece en Destacados. |
| price_pyg | Número | Precio en guaraníes, sin separadores. |
| description | Texto | Detalle breve que se muestra en la tarjeta. |
| general_description | Texto | Descripción general que encabeza la ficha. |
| specifications | Lista | Pares de especificación y valor que forman la tabla técnica. |
| image_url, full_image_url | Texto | Rutas locales de la imagen de tarjeta y de la imagen ampliada, dentro de img/. |
| image_alt | Texto | Texto alternativo de la imagen. |
| image_source_url, spec_source_url | Texto | Procedencia de la foto y de las especificaciones. |

## 3. Interfaces y reglas de negocio

### 3.1 Interfaz de usuario

Paleta del enunciado: azul primario #1D4ED8, naranja de acento #F59E0B, fondo claro #F8FAFC y texto #0F172A, complementada con celeste #38BDF8. Poppins para títulos e Inter para texto, incluidas localmente en css/fuentes, con fuentes del sistema como alternativa. Layout con Flexbox y CSS Grid; media queries a 1100, 900, 768, 640, 480 y 340 px. Navegación fija con anclas y menú hamburguesa en pantallas angostas. Controles con etiquetas comprensibles, foco visible y uso por teclado y toque. La identificación académica y los datos de muestra se explican en este SRS; la estudiante pidió que no aparezca un aviso de “datos ficticios” en la landing.

### 3.2 Interfaces externas y datos

WhatsApp: 0994 222 542; mensaje de producto: «¡Hola SkyConnect! Me interesa el [marca/modelo] ([SKU]). ¿Está disponible?», acompañado de emojis. Correo: skyconnect.ventas@gmail.com. Formulario: envío POST en formato JSON a https://api.web3forms.com/submit con una clave de acceso pública; el servicio reenvía nombre, correo y mensaje al correo de la tienda, que puede responder directamente al visitante. Teléfono fijo ilustrativo: (061) 512 345. Redes ilustrativas: Instagram y TikTok @skyconnect; Facebook SkyConnect.

### 3.3 Reglas de negocio

| ID | Regla |
|---|---|
| RN-01 | Los precios se muestran en guaraníes como referencias de mercado local, redondeadas; el visitante debe confirmarlos antes de comprar. |
| RN-02 | La página presenta precios de referencia en guaraníes. El negocio informa que acepta guaraníes, dólares y reales; la cotización debe confirmarse al momento del pago. |
| RN-03 | Solo productos marcados Sí aparecen en Destacados. |
| RN-04 | No se publica una cantidad de stock; la disponibilidad se confirma por WhatsApp. |
| RN-05 | Delivery gratis solo en CDE desde Gs. 500.000; encomiendas nacionales a cargo del cliente. |
| RN-06 | Garantía: 12 meses para celulares, notebooks y tablets; 6 meses para accesorios, con factura. |
| RN-07 | Cambio/devolución hasta 7 días, con factura, producto sin uso y en caja original. |
| RN-08 | Los precios, la disponibilidad y las promociones heredados de la fuente requieren confirmación por WhatsApp. |

## 4. Requisitos funcionales

| ID | Requisito |
|---|---|
| RF-01 | Mostrar el logotipo personalizado de SkyConnect: letra C abierta con un punto celeste centrado, nombre y descriptor Tienda Online; sin aviso académico en la interfaz pública. |
| RF-02 | Mostrar una barra de navegación fija con logo, enlaces a Inicio, Destacados, Productos, Servicios, Testimonios, FAQ y Contacto, y un botón de WhatsApp con mensaje precargado. |
| RF-03 | El hero debe incluir título, subtítulo, foto de producto y CTA “Ver productos” / “Consultar por WhatsApp”. |
| RF-04 | Mostrar 34 registros con categoría, marca/modelo, detalle, SKU y precio de referencia en PYG; incluir tres Redmi (Note 15, Note 15 Pro y Note 15 Pro+) y tres POCO (F8 Pro, F8 Ultra y X8 Pro), además de la variante REDMAGIC 11 Pro 16 GB/512 GB. |
| RF-05 | Destacados debe contener exactamente los siete productos marcados Sí. |
| RF-06 | Filtrar por Todos, Celulares, Notebooks, Tablets y Accesorios sin recarga. |
| RF-07 | Buscar por SKU, marca, modelo o descripción; filtro y búsqueda deben combinarse. |
| RF-08 | Indicar cantidad de resultados y mostrar mensaje cuando no hay coincidencias. |
| RF-09 | Abrir una ficha con imagen completa, categoría, marca, modelo, una sección visible “Descripción” y luego una tabla titulada “Especificaciones”, precio de referencia en PYG, SKU, disponibilidad a confirmar y botón de ampliación de foto. |
| RF-10 | Abrir WhatsApp con un mensaje breve que identifica el producto; no enviar automáticamente. |
| RF-11 | Mostrar notebooks desde Gs. 2.900.000, delivery CDE gratis desde Gs. 500.000 y combo power bank + cable USB-C por Gs. 190.000. |
| RF-12 | Presentar las cuatro razones para elegir el negocio descritas en datos.md. |
| RF-13 | Comunicar garantías, formas de pago, envíos y cambios/devoluciones manteniendo sus condiciones. Para pagos: transferencia bancaria; QR o efectivo al retirar en tienda; monedas aceptadas: guaraníes, dólares y reales. |
| RF-14 | Mostrar tres testimonios con nombre y ciudad de cada persona: Marcos R. (Hernandarias), Camila D. (Minga Guazú) y Luis A. (Encarnación). |
| RF-15 | Mostrar FAQ de envíos, IVA/factura, medios de pago, monedas aceptadas, garantía y reserva. |
| RF-16 | Mostrar ubicación en Galería Jebai Center, microcentro de Ciudad del Este, teléfono y WhatsApp 0994 222 542, correo skyconnect.ventas@gmail.com, horario y enlace de mapa aproximado, junto a un formulario con nombre, correo electrónico y mensaje. |
| RF-17 | Mostrar en el pie redes sociales, secciones, contacto (dirección, WhatsApp, teléfono fijo y correo), horario, RUC 80123456-7 y el aviso © 2026 SkyConnect S.R.L. |
| RF-18 | Incluir SEO title, meta description y Open Graph title de SkyConnect. |
| RF-19 | No implementar carrito, checkout, pagos, autenticación, inventario en vivo ni reserva automática. |
| RF-20 | Mantener textos y catálogo legibles si falla un servicio externo. |
| RF-21 | Mostrar fotos referenciales guardadas localmente en 34 fuentes y 25 versiones normalizadas incluidas en la entrega, con texto alternativo; conservar el producto visible si un archivo no carga. |
| RF-22 | Usar el logotipo personalizado de SkyConnect, también como favicon, y la paleta del enunciado. |
| RF-23 | Validar el formulario en el navegador: campos obligatorios, formato de correo, al menos 2 letras en el nombre y 10 caracteres en el mensaje; mostrar el error junto a cada campo y un mensaje general de error o de éxito. |
| RF-24 | Enviar la consulta válida a skyconnect.ventas@gmail.com mediante Web3Forms sin abrir aplicaciones externas; si no hay conexión, conservar lo escrito y ofrecer WhatsApp. |
| RF-25 | Leer datos/productos.json con fetch para mostrar destacados y catálogo; usar la copia embebida si la lectura falla. |
| RF-26 | Ofrecer un menú hamburguesa en pantallas angostas que abra y cierre con toque o con la tecla Escape. |
| RF-27 | Mostrar un botón flotante de WhatsApp y un botón para volver al inicio de la página. |

## 5. Requisitos no funcionales

Las metas de esta sección son propuestas para el ejercicio, no datos de la empresa.

| ID | Categoría | Requisito / medida |
|---|---|---|
| RNF-01 | Adaptabilidad | A 360, 768, 1024 y 1440 px no debe haber desplazamiento horizontal; tarjetas y controles deben seguir usables. |
| RNF-02 | Usabilidad | Búsqueda y filtros deben operar con teclado y toque; controles con foco perceptible y rótulos. |
| RNF-03 | Accesibilidad | HTML semántico, jerarquía de encabezados, texto alternativo informativo; no depender solo del color. |
| RNF-04 | Rendimiento | Meta propuesta: representar los 34 registros en menos de un segundo después de cargar el script. |
| RNF-05 | Compatibilidad | Operar en navegadores modernos de escritorio y móvil con HTML/CSS/JavaScript estándar. |
| RNF-06 | Integridad | 34 registros, SKU únicos, cuatro categorías, 13 celulares, ocho notebooks, cuatro tablets, nueve accesorios y siete destacados; precios iguales a productos.json. |
| RNF-07 | Mantenibilidad | Mantener contenido, estilo, comportamiento y catálogo en archivos identificables. |
| RNF-08 | Privacidad | No almacenar búsquedas. El formulario transmite nombre, correo y mensaje sólo cuando el visitante lo envía y no los guarda en el navegador. |
| RNF-09 | Seguridad de enlaces | Los enlaces abiertos en otra pestaña deben usar `rel="noopener noreferrer"`; el dominio y mensaje de WhatsApp deben estar codificados y no enviar mensajes automáticamente. |
| RNF-11 | Transporte seguro | La publicación debe cargar por HTTPS válido y no introducir recursos activos por HTTP. |
| RNF-12 | Privacidad y datos | No guardar búsquedas, crear cookies, almacenamiento persistente ni analítica; WhatsApp, mapa y envío del formulario ocurren sólo tras una acción del visitante. |
| RNF-13 | Superficie de ataque | Mantener la aplicación como sitio estático sin credenciales privadas, backend propio, pagos ni almacenamiento sensible. La clave de Web3Forms es pública por diseño y sólo permite enviar al correo configurado. No interpretar la búsqueda ni el formulario como HTML. |
| RNF-10 | SEO | Incluir metadatos, encabezados semánticos y contenido en español. |
| RNF-14 | Portabilidad | Abrir correctamente con doble clic en index.html, sin servidor web ni instalación; CSS, JavaScript, tipografías e imágenes son locales. |
| RNF-15 | Calidad de código | HTML5 semántico (header, nav, main, section, article, footer); estilos sólo en css/styles.css, sin CSS en línea; JavaScript sólo en js/script.js; código indentado y nombres claros en español. |

## 6. Casos de uso

| ID | Flujo | Resultado |
|---|---|---|
| CU-01 Explorar | Visitante abre Productos y selecciona una categoría. | Se listan sus artículos. |
| CU-02 Buscar | Visitante escribe nombre/SKU y opcionalmente filtra por categoría. | Lista y conteo se actualizan; se indica cuando queda vacía. |
| CU-03 Consultar | Visitante abre un detalle y elige WhatsApp. | Abre conversación con el modelo del producto; el usuario decide enviar. |
| CU-04 Revisar políticas | Visitante abre Servicios o FAQ. | Ve condiciones de garantía, pagos, envíos y devoluciones. |
| CU-05 Ubicar el local | Visitante selecciona enlace de mapa en Contacto. | Se abre mapa con coordenadas aproximadas. |
| CU-06 Enviar consulta | Visitante completa nombre, correo y mensaje en Contacto y envía. | Si hay errores se marcan en cada campo; si es válida, la consulta llega a skyconnect.ventas@gmail.com y se muestra confirmación. |

### 6.1 Protocolo de verificación y pruebas de aceptación

Las pruebas son observables y apropiadas para una landing estática. Se ejecutan sobre la carpeta de entrega abierta con doble clic y sobre la versión publicada, y se registran en la sección 6.2, con fecha, navegador, anchos comprobados, resultado y evidencia resumida. Las pruebas de WhatsApp se detienen antes de enviar mensajes. No se ejecutan compras ni pagos. El alcance del control de seguridad es una revisión funcional básica del sitio; no constituye una auditoría de penetración.

| ID | Área / requisitos | Procedimiento | Resultado esperado |
|---|---|---|---|
| T-01 | Navegación · RF-02 | Activar cada enlace del menú y los CTA de secciones. | Cada enlace lleva a la sección correcta; el menú móvil abre/cierra y conserva acceso por teclado. |
| T-02 | Catálogo · RF-04–06, RNF-06 | Contar resultados y filtrar por categoría; comprobar siete destacados. | 34 productos: 13 celulares, 8 notebooks, 4 tablets y 9 accesorios; siete destacados; categorías actualizan resultados sin recargar. |
| T-03 | Búsqueda · RF-07–08 | Buscar por SKU, marca y modelo; combinar texto y categoría; buscar una cadena inexistente. | Coincidencias y contador correctos; filtros combinados; mensaje visible cuando no hay resultados. |
| T-04 | Ficha · RF-09 | Abrir varias fichas, incluido REDMAGIC 11 Pro y los cinco modelos nuevos; revisar foto, descripción y tabla. | Imagen completa; título “Descripción general” precede a “Especificaciones”; configuración y valores coinciden con el catálogo; precio y SKU visibles. |
| T-05 | WhatsApp · RF-10, RNF-09 | Activar consulta desde tarjeta y ficha; inspeccionar dirección/mensaje sin enviarlo. | Abre `wa.me` con teléfono 595994222542 y producto correcto; mensaje legible, codificado y no enviado automáticamente. |
| T-06 | Imágenes · RF-21 | Abrir tarjetas y ampliación de las 34 fotos; forzar el fallo de una copia en ambiente local de revisión. | Mismo marco y `object-fit: contain`; foto sin recorte; las demás siguen cargando; el fallo muestra alternativa comprensible y no rompe la ficha. |
| T-07 | Integridad · RNF-06 | Comparar productos.json con JSON embebido en index.html; contar SKUs, precios y rutas de imagen. | Copias iguales; 34 SKU no vacíos y únicos; cada producto electrónico tiene precio, descripción general, al menos cinco especificaciones e imagen local; los accesorios conservan precio, detalle y sus especificaciones disponibles; todas las rutas locales existen. |
| T-08 | Adaptabilidad · RNF-01 | Revisar anchos 360, 768, 1024 y 1440 px y el modal de detalle. | Sin desbordamiento horizontal, solapamientos ni controles inaccesibles; imagen y tabla se ajustan al ancho. |
| T-09 | Teclado y accesibilidad · RNF-02–03 | Recorrer con Tab/Shift+Tab, abrir controles, cerrar diálogo con Escape y comprobar foco/alt. | Orden de foco lógico, foco visible, botones etiquetados, encabezados semánticos y textos alternativos presentes. |
| T-10 | Seguridad y privacidad · RNF-09, RNF-11–13 | Inspeccionar enlaces externos, consola, almacenamiento local, cookies, formularios y solicitudes de red. | Enlaces externos seguros; HTTPS sin contenido mixto; no hay cookies, almacenamiento persistente ni analítica; el único formulario envía datos sólo por acción del visitante. |
| T-11 | Dependencias externas · RF-20 | Bloquear toda conexión externa (WhatsApp, mapas y Web3Forms). | Texto, catálogo y tipografías locales siguen disponibles; el formulario informa que no pudo enviar y conserva lo escrito. |
| T-12 | Producción · RNF-11 | Abrir URL Vercel en navegador moderno y verificar certificado HTTPS y carga de recursos locales. | Certificado válido, página e imágenes disponibles por HTTPS y sin errores de recurso que impidan consultar el catálogo. |
| T-13 | Formulario · RF-16, RF-23, RF-24 | Enviar vacío, con correo inválido y con datos válidos. | Errores por campo y mensaje general; con datos válidos la consulta llega a skyconnect.ventas@gmail.com y se muestra confirmación. |
| T-14 | Entrega · RNF-14, RNF-15 | Revisar la estructura de carpetas, abrir index.html con doble clic y revisar estilos y scripts en línea. | Estructura exacta del enunciado; la página abre sin servidor; 0 estilos y 0 scripts en línea. |

### 6.2 Resultados de ejecución

Ejecución: 9 de diciembre de 2026, con Google Chrome 158.0.8127.108 y Playwright, sobre la carpeta de entrega `Medina_Gimenez_Cielo_Monserrat_ExamenFinal` abierta con doble clic (`file://`) y, para T-12, sobre la versión publicada `https://skyconnect-tienda-online-snowy.vercel.app/`. Se revisaron anchos de 320, 360, 390, 768, 1024 y 1440 px. Resultado global: **14 de 14 casos aprobados**. Los resultados de la versión 1.9 siguen registrados en `documentacion/Registro-de-pruebas-de-aceptacion-08-12-2026.md`.

| Caso | Resultado | Evidencia observada |
|---|---|---|
| T-01 | Aprobada | Los 7 enlaces del menú llevan a secciones existentes; el menú móvil abre con toque y cierra con Escape. |
| T-02 | Aprobada | 34 artículos: 13 celulares, 8 notebooks, 4 tablets y 9 accesorios; 7 destacados. |
| T-03 | Aprobada | SKU PEP-CEL-007: 1 resultado; “samsung”: 5; “samsung” + Tablets: 2; una cadena inexistente muestra el mensaje sin resultados. |
| T-04 | Aprobada | REDMAGIC 11 Pro (11 especificaciones), Redmi Note 15 Pro 5G (9), POCO X8 Pro 5G (9) y Acer Nitro V 15 (8); “Descripción general” precede a “Especificaciones técnicas”; fotos cargadas. |
| T-05 | Aprobada | Enlaces `wa.me` con el teléfono 595994222542, nombre y SKU del producto y `rel="noopener noreferrer"`; no se envió mensaje. |
| T-06 | Aprobada | Con la foto de PEP-CEL-001 bloqueada, la tarjeta sigue visible con su nombre y precio. |
| T-07 | Aprobada | datos/productos.json y la copia embebida son idénticos: 34 registros, 34 SKU únicos y 0 rutas de imagen faltantes. |
| T-08 | Aprobada | 0 px de desbordamiento entre 320 y 1440 px; la ficha mide 322 px de ancho en 360 px. |
| T-09 | Aprobada | 0 imágenes sin texto alternativo (también en miniaturas de la ficha), 0 botones sin nombre, un solo h1; la ficha abre con Enter y cierra con Escape. |
| T-10 | Aprobada | 0 enlaces externos sin `noopener`, 0 recursos por HTTP, 0 cookies y 0 datos en almacenamiento local; un formulario, el de contacto. |
| T-11 | Aprobada | Sin conexión externa se muestran el catálogo, los 7 destacados y las tipografías locales; el formulario informa que no pudo enviar y conserva lo escrito. |
| T-12 | Aprobada | Vercel responde HTTP 200 por HTTPS (TLS 1.3, certificado `*.vercel.app`); `fetch` lee datos/productos.json; 0 errores de consola, 0 recursos fallidos y 0 desbordamiento en 360, 768, 1024 y 1440 px. |
| T-13 | Aprobada | Vacío: 3 campos marcados; correo inválido: “El correo no es válido. Ejemplo: nombre@correo.com”. Envío real del 09/12/2026, 12:11, recibido en skyconnect.ventas@gmail.com con asunto “Nueva consulta web de Cielo” (prueba manual de la estudiante). |
| T-14 | Aprobada | Existen index.html, css/styles.css, js/script.js, img/ (61 archivos) y datos/productos.json; la página abre con doble clic; 0 estilos y 0 scripts en línea. |

La comprobación no envió mensajes de WhatsApp ni realizó pagos. Al abrir la página con doble clic, Chrome bloquea el `fetch` de archivos locales y lo informa en la consola; la página usa entonces la copia embebida del catálogo. Publicada por HTTPS, la lectura con `fetch` funciona sin errores.

## 7. Criterios de aceptación

1. Documento SRS en español con introducción, alcance, definiciones, referencias, descripción, RF/RNF, restricciones, supuestos, aceptación y apéndices.
2. La página no muestra avisos académicos; la navegación fija lleva a las siete secciones publicadas.
3. Hay 34 artículos: 13 celulares (tres Redmi y tres POCO), 8 notebooks, 4 tablets y 9 accesorios; SKU único y precios coincidentes con productos.json.
4. Destacados contiene exactamente siete productos marcados Sí.
5. Búsqueda por SKU encuentra el producto; búsqueda y filtro se combinan; una búsqueda vacía muestra estado sin resultados.
6. WhatsApp recibe el modelo consultado en un mensaje breve y requiere acción del visitante; no hay compra ni reserva automática.
7. Contacto, horario, promociones, garantías, pagos, entregas y cambios coinciden con los datos acordados por la responsable. Los medios de pago son transferencia bancaria; QR o efectivo al retirar. Se aceptan guaraníes, dólares y reales, con cotización confirmada al pagar.
8. Se muestran tres testimonios con nombre y ciudad; el pie incluye redes sociales, correo, RUC 80123456-7 y © 2026 SkyConnect S.R.L.
9. A 360 y 1440 px no hay desbordamiento horizontal ni controles superpuestos.
10. Ante fallo de fuentes o servicios externos, texto y catálogo siguen visibles.
11. Las 34 fichas cargan sus fotos fuente locales referenciales con 25 versiones normalizadas para tarjetas; tarjetas con proporción común y producto sin recorte. Si un archivo no carga, ficha y descripción continúan visibles.
12. Al abrir “Ver detalles”, se presenta la foto completa y, debajo de la imagen, una sección visible “Descripción” con contexto del producto; a continuación aparece la tabla “Especificaciones”. El diálogo permite ampliar la foto y se adapta a móvil.
13. La ficha PEP-CEL-005 corresponde a iPhone 17 y su foto muestra el mismo modelo; pantalla, almacenamiento y cámaras se describen según la ficha técnica oficial.
14. El catálogo embebido y productos.json contienen los mismos 34 productos, 13 celulares (tres Redmi y tres POCO), ocho notebooks, cuatro tablets y nueve accesorios; los SKU son únicos y las siete tarjetas destacadas coinciden.
15. Las consultas externas abren el producto adecuado con enlace seguro; no se envía WhatsApp sin acción final del visitante.
16. La página carga por HTTPS sin recursos activos inseguros y no crea cookies, almacenamiento persistente ni solicitudes de analítica.
17. Los catorce casos T-01 a T-14 cuentan con resultado y evidencia registrada en la sección 6.2.
18. El formulario marca los campos vacíos o inválidos, y con datos válidos la consulta llega a skyconnect.ventas@gmail.com con un mensaje de éxito.
19. La carpeta Medina_Gimenez_Cielo_Monserrat_ExamenFinal respeta la estructura del enunciado y la página abre con doble clic, sin servidor.

## 8. Trazabilidad

| Origen | Requisitos | Criterio |
|---|---|---|
| Identidad, hero, SEO | RF-01 a RF-03, RF-18 | 1, 2 |
| Catálogo/JSON | RF-04 a RF-10 | 3 a 6 |
| Promociones y beneficios | RF-11, RF-12 | 7 |
| Servicios, políticas y FAQ | RF-13, RF-15 | 7 |
| Testimonios (examen final) | RF-14 | 8 |
| Contacto, formulario y pie (examen final) | RF-16, RF-17, RF-23, RF-24 | 7, 8, 18 |
| Requerimientos técnicos y entrega (examen final) | RF-25 a RF-27, RNF-14, RNF-15 | 19 |
| Disponibilidad no sincronizada | RN-04, RN-08, RF-19 | 2, 8 |

## 9. Apéndices

### A. Catálogo

El archivo datos/productos.json se lee con fetch; los mismos 34 registros están embebidos en index.html como copia de respaldo para la apertura directa: SKU, categoría, marca, modelo, descripción, especificaciones, precio PYG, destacado e imagen referencial con texto alternativo. La distribución es 13 celulares (incluidos tres Redmi y tres POCO), 8 notebooks/todo-en-uno, 4 tablets y 9 accesorios.

### B. Contacto y SEO

Ubicación propuesta: Galería Jebai Center, microcentro de Ciudad del Este. El mapa apunta a la galería y no a un local específico. Horario mostrado: lun-vie 08:00–16:00; sábados 08:00–13:00; domingos cerrado.  
WhatsApp: 0994 222 542. Mensaje por producto: «¡Hola SkyConnect! Me interesa el [marca/modelo] ([SKU]). ¿Está disponible?». Mensaje general: «¡Hola SkyConnect! Quiero consultar por un producto». Teléfono fijo ilustrativo: (061) 512 345. Correo: skyconnect.ventas@gmail.com, que recibe el formulario mediante Web3Forms. Redes ilustrativas: Instagram y TikTok @skyconnect; Facebook SkyConnect. Razón social y RUC ilustrativos: SkyConnect S.R.L., RUC 80123456-7.
  
SEO title: SkyConnect | Tienda online de celulares, notebooks y tablets en Paraguay.
Meta description: Celulares, notebooks, tablets y accesorios en SkyConnect · Tienda Online, Galería Jebai Center, Ciudad del Este. Garantía con factura y envíos a todo Paraguay. WhatsApp 0994 222 542.
Open Graph title: SkyConnect · Tienda Online de tecnología.

### C. Temas no especificados

La estudiante eligió Vercel como alojamiento estático gratuito. La landing se publicó en producción el 8 de diciembre de 2026 y está disponible en https://skyconnect-tienda-online-snowy.vercel.app. No se configura dominio propio; el examen no exige dominio porque la entrega se abre localmente. El archivo vercel.json publica la carpeta Medina_Gimenez_Cielo_Monserrat_ExamenFinal en la raíz del sitio. No se indican fuente real para cambio USD, vigencia de promociones, gestión de inventario, analítica ni política formal de privacidad.

## Apéndice D. Catálogo completo de productos

El catálogo toma como base datos.md y recoge las modificaciones solicitadas para la landing. Los requisitos y fotografías se detallan en productos.json y fuentes-imagenes.md; los precios de referencia y su método, en fuentes-precios-CDE.md.

| SKU | Categoría | Producto | Precio referencial |
|---|---|---|---:|
| PEP-CEL-001 | Celulares | Samsung Galaxy S26 Ultra 5G | Gs. 8.080.000 |
| PEP-CEL-002 | Celulares | Samsung Galaxy S26 5G | Gs. 5.230.000 |
| PEP-CEL-003 | Celulares | Samsung Galaxy S25 5G | Gs. 4.450.000 |
| PEP-CEL-004 | Celulares | Apple iPhone 18 Pro Max | Gs. 9.600.000 |
| PEP-CEL-005 | Celulares | Apple iPhone 17 | Gs. 6.200.000 |
| PEP-CEL-006 | Celulares | Xiaomi Redmi Note 15 | Gs. 1.500.000 |
| PEP-CEL-007 | Celulares | REDMAGIC 11 Pro | Gs. 7.440.000 |
| PEP-CEL-008 | Celulares | Honor X7c | Gs. 1.190.000 |
| PEP-CEL-009 | Celulares | Xiaomi Redmi Note 15 Pro 5G | Gs. 2.345.000 |
| PEP-CEL-010 | Celulares | Xiaomi Redmi Note 15 Pro+ 5G | Gs. 2.916.000 |
| PEP-CEL-011 | Celulares | POCO F8 Pro 5G | Gs. 3.620.000 |
| PEP-CEL-012 | Celulares | POCO F8 Ultra 5G | Gs. 4.946.000 |
| PEP-CEL-013 | Celulares | POCO X8 Pro 5G | Gs. 2.859.000 |
| PEP-NOT-001 | Notebooks | HP 15-fd0 Core i5 | Gs. 3.950.000 |
| PEP-NOT-002 | Notebooks | HP 17-cn0 Core i5 | Gs. 4.250.000 |
| PEP-NOT-003 | Notebooks | HP All-in-One 21.5 | Gs. 3.450.000 |
| PEP-NOT-004 | Notebooks | Acer Aspire 5 Core i5 | Gs. 3.450.000 |
| PEP-NOT-005 | Notebooks | Acer Aspire 3 Core i3 | Gs. 2.900.000 |
| PEP-NOT-006 | Notebooks | Acer Nitro V 15 Gamer | Gs. 7.300.000 |
| PEP-NOT-007 | Notebooks | Dell Inspiron 15 3520 | Gs. 3.900.000 |
| PEP-NOT-008 | Notebooks | Dell Inspiron 17 Core i7 | Gs. 5.800.000 |
| PEP-TAB-001 | Tablets | Samsung Galaxy Tab A11 | Gs. 950.000 |
| PEP-TAB-002 | Tablets | Samsung Galaxy Tab S10 FE | Gs. 3.050.000 |
| PEP-TAB-003 | Tablets | Apple iPad 11 (A16) | Gs. 2.980.000 |
| PEP-TAB-004 | Tablets | Xiaomi Redmi Pad SE | Gs. 1.100.000 |
| PEP-ACC-001 | Accesorios | Cargador USB-C 25W | Gs. 115.000 |
| PEP-ACC-002 | Accesorios | Power bank 20.000 mAh | Gs. 220.000 |
| PEP-ACC-003 | Accesorios | Auriculares TWS Pro | Gs. 150.000 |
| PEP-ACC-004 | Accesorios | Smartwatch Fit 2 | Gs. 350.000 |
| PEP-ACC-005 | Accesorios | Mouse inalámbrico | Gs. 85.000 |
| PEP-ACC-006 | Accesorios | Mochila porta notebook | Gs. 185.000 |
| PEP-ACC-007 | Accesorios | MicroSD 128 GB | Gs. 125.000 |
| PEP-ACC-008 | Accesorios | Cable USB-C a USB-C | Gs. 40.000 |
| PEP-ACC-009 | Accesorios | Fundas y vidrios templados | Gs. 65.000 |

## Apéndice E. Imágenes y alojamiento
La landing está publicada en https://skyconnect-tienda-online-snowy.vercel.app/. Sus 34 fotos de producto usan rutas locales bajo Medina_Gimenez_Cielo_Monserrat_ExamenFinal/img/; son referenciales y su procedencia figura en fuentes-imagenes.md.




