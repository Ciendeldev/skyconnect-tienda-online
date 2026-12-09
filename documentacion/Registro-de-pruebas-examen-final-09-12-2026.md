# Registro de pruebas de aceptación, estrés y seguridad · Examen final

SkyConnect · Tienda Online · Cielo Monserrat Medina Giménez

| Dato | Valor |
|---|---|
| Fecha de ejecución | 9 de diciembre de 2026 |
| Navegadores | Google Chrome 158.0.8127.108 y Microsoft Edge 158 con Playwright |
| Entorno local | Carpeta Medina_Gimenez_Cielo_Monserrat_ExamenFinal abierta con doble clic (file://), sin servidor |
| Entorno publicado | https://skyconnect-tienda-online-snowy.vercel.app/ |
| Scripts reproducibles | documentacion/pruebas/examen-final.mjs y documentacion/pruebas/estres-seguridad.mjs |
| Resultados en bruto | documentacion/pruebas/resultado-examen-final.json y resultado-estres-seguridad.json |

## Resumen

| Grupo | Local | Vercel |
|---|---|---|
| Requerimientos del enunciado (A, B, C) y casos T-01 a T-14 del SRS | 31/31 | 31/31 |
| Corrupción, seguridad y fuerza bruta | 25/25 (4 no aplican sin servidor) | 29/29 |
| Otro navegador (Microsoft Edge) | Aprobada | Aprobada |
| Calidad de código (W3C HTML y CSS, JavaScript) | 4/4 | 4/4 |

No se enviaron mensajes de WhatsApp ni correos reales: el envío del formulario se interceptó y se respondió como lo hace Web3Forms. La entrega real al correo skyconnect.ventas@gmail.com se comprobó manualmente el 9/12/2026 a las 12:11. Los casos de corrupción se ejecutaron sobre copias temporales de la carpeta (local) o reemplazando respuestas del servidor (Vercel): los archivos de la entrega no se modificaron.

## 1. Requerimientos del enunciado y casos del SRS

| Prueba | Requisito | Local | Vercel |
|---|---|---|---|
| A1 | Navegación fija con logo, anclas a todas las secciones y WhatsApp con mensaje | Aprobada | Aprobada |
| A2 | Hero #inicio: título, subtítulo, «Ver productos» a #productos y «Consultar por WhatsApp» | Aprobada | Aprobada |
| A3 | Destacados #destacados: los 7 productos marcados en el catálogo, en tarjetas | Aprobada | Aprobada |
| A4 | Catálogo #productos: 4 categorías con filtros; tarjeta con imagen, nombre, detalle y precio en Gs. | Aprobada | Aprobada |
| A5 | Servicios #servicios: 4 razones más garantía, medios de pago y envíos | Aprobada | Aprobada |
| A6 | Testimonios #testimonios: 3 testimonios con nombre y ciudad | Aprobada | Aprobada |
| A7 | Preguntas frecuentes #faq: 5 preguntas | Aprobada | Aprobada |
| A8 | Contacto #contacto y footer: formulario, dirección, teléfono, correo, horario; redes, correo, RUC y © 2026 | Aprobada | Aprobada |
| B1 | index.html único con HTML5 semántico, title, meta description y viewport | Aprobada | Aprobada |
| B2 | css/styles.css externo con la paleta, Poppins/Inter y Flexbox/Grid, sin CSS en línea | Aprobada | Aprobada |
| B3 | Responsive: media query max-width 768px que adapta menú, tarjetas y secciones | Aprobada | Aprobada |
| B4a | JavaScript: menú hamburguesa en pantallas pequeñas | Aprobada | Aprobada |
| B4b | JavaScript: lectura de productos.json con fetch para destacados y filtro | Aprobada | Aprobada |
| B4c | JavaScript: validación del formulario (obligatorios y formato de correo) con mensajes de error o de éxito | Aprobada | Aprobada |
| B5 | Imágenes locales en img/ con atributo alt descriptivo | Aprobada | Aprobada |
| B6 | Código propio, ordenado e indentado, con nombres claros | Aprobada | Aprobada |
| C | Estructura Apellido_Nombre_ExamenFinal con index.html, css/, js/, img/ y datos/productos.json; abre con doble clic | Aprobada | Aprobada |
| T-01 | Navegación | Aprobada | Aprobada |
| T-02 | Catálogo y categorías | Aprobada | Aprobada |
| T-03 | Búsqueda y filtros combinados | Aprobada | Aprobada |
| T-04 | Ficha de producto | Aprobada | Aprobada |
| T-05 | Consulta por WhatsApp | Aprobada | Aprobada |
| T-06 | Imagen no disponible | Aprobada | Aprobada |
| T-07 | Consistencia de datos | Aprobada | Aprobada |
| T-08 | Diseño adaptable | Aprobada | Aprobada |
| T-09 | Accesibilidad básica | Aprobada | Aprobada |
| T-10 | Seguridad y privacidad | Aprobada | Aprobada |
| T-11 | Dependencias externas | Aprobada | Aprobada |
| T-12 | Apertura local sin errores de la aplicación | Aprobada | Aprobada |
| T-13 | Formulario de contacto | Aprobada | Aprobada |
| T-14 | Estructura y calidad de entrega | Aprobada | Aprobada |

## 2. Corrupción, seguridad y fuerza bruta

| Prueba | Grupo | Qué se intentó | Local | Vercel |
|---|---|---|---|---|
| C-01 | Corrupción | productos.json con sintaxis inválida | Aprobada | Aprobada |
| C-02 | Corrupción | productos.json vacío o inexistente (404) | Aprobada | Aprobada |
| C-03 | Corrupción | productos.json y copia embebida dañados a la vez | Aprobada | Aprobada |
| C-04 | Corrupción | Catálogo con productos dañados o manipulados | Aprobada | Aprobada |
| C-05 | Corrupción | JSON válido pero con estructura equivocada | Aprobada | Aprobada |
| C-06 | Corrupción | Hoja de estilos ausente | Aprobada | Aprobada |
| C-07 | Corrupción | Todas las fotos de productos ausentes | Aprobada | Aprobada |
| C-08 | Corrupción | JavaScript desactivado en el navegador | Aprobada | Aprobada |
| C-09 | Corrupción | Tipografías ausentes | Aprobada | Aprobada |
| C-10 | Corrupción | Carpeta movida a una ruta con espacios y acentos, URL con parámetros | Aprobada | Aprobada |
| S-01 | Seguridad | Inyección de código (XSS) en el buscador | Aprobada | Aprobada |
| S-02 | Seguridad | Inyección de código (XSS) en el formulario | Aprobada | Aprobada |
| S-03 | Seguridad | Inyección de código por la URL (hash) | Aprobada | Aprobada |
| S-04 | Seguridad | Manipulación del enlace de WhatsApp de respaldo | Aprobada | Aprobada |
| S-05 | Seguridad | Secretos expuestos y código de terceros | Aprobada | Aprobada |
| S-06 | Seguridad | Enlaces externos, contenido mixto y datos guardados | Aprobada | Aprobada |
| S-07 | Seguridad | Cabeceras de seguridad HTTP | No aplica | Aprobada |
| S-08 | Seguridad | Clickjacking: incrustar el sitio en otra página | No aplica | Aprobada |
| S-09 | Seguridad | HTTPS obligatorio y archivos ocultos o del sistema | No aplica | Aprobada |
| S-10 | Seguridad | La política de seguridad (CSP) no rompe la página | No aplica | Aprobada |
| F-01 | Fuerza bruta | Envío masivo del formulario (70 clics de envío) | Aprobada | Aprobada |
| F-02 | Fuerza bruta | Robot que completa todos los campos (campo trampa) | Aprobada | Aprobada |
| F-03 | Fuerza bruta | Ataque de diccionario al validador de correo | Aprobada | Aprobada |
| F-04 | Fuerza bruta | Texto masivo (100.000 caracteres por campo) | Aprobada | Aprobada |
| F-05 | Fuerza bruta | 300 clics y cambios al azar en filtros, orden, buscador y carruseles | Aprobada | Aprobada |
| F-06 | Fuerza bruta | Abrir y cerrar la ficha 40 veces (con productos relacionados) | Aprobada | Aprobada |
| F-07 | Fuerza bruta | 60 cambios bruscos de tamaño de ventana con el menú abierto | Aprobada | Aprobada |
| F-08 | Fuerza bruta | 15 recargas seguidas | Aprobada | Aprobada |
| F-09 | Fuerza bruta | 260 pulsaciones de Tab (uso solo con teclado) | Aprobada | Aprobada |
| N-01 | Navegadores | Microsoft Edge 158.0.4370.61 · local | Aprobada | — |
| N-02 | Navegadores | Microsoft Edge 158.0.4370.61 · vercel | — | Aprobada |

## 3. Calidad de código

| Prueba | Verificación | Resultado |
|---|---|---|
| Q-01 | HTML validado con el validador oficial del W3C (validator.w3.org/nu) | 0 errores y 0 advertencias |
| Q-02 | CSS validado con el validador oficial del W3C (jigsaw.w3.org, perfil CSS3 + SVG) | 0 errores |
| Q-03 | JavaScript: sintaxis (node --check) y buenas prácticas | sin errores de sintaxis; 'use strict'; 0 var; 0 eval, innerHTML o document.write (todo el texto se inserta con textContent); 0 console.log; solo comparaciones estrictas (=== y !==); 31 funciones, todas en uso |
| Q-04 | Sin CSS ni JavaScript en línea en index.html | 0 atributos style, 0 bloques <style>, 0 scripts en línea, 0 atributos onclick |

## 4. Evidencia · entorno local

| Prueba | Evidencia observada |
|---|---|
| A1 | position fixed, top 0px tras desplazar; 7 anclas, faltan 0, rotas 0; mensaje "¡Hola SkyConnect! Quiero consultar por un producto" |
| A2 | h1 "Tecnología al precio justo."; subtítulo sí; Ver productos → #productos; WhatsApp → wa.me/595994222542 |
| A3 | 7 tarjetas; coinciden con los "featured" del JSON: sí |
| A4 | celulares 13, notebooks 8, tablets 4, accesorios 9; 9/9 tarjetas completas |
| A5 | 4 razones; políticas: Garantía, Medios de pago, Envíos, Cambios |
| A6 | MR Marcos R. Hernandarias / CD Camila D. Minga Guazú / LA Luis A. Encarnación |
| A7 | 5 preguntas; la respuesta se despliega: sí |
| A8 | formulario 3/3 campos; dirección, teléfono, correo y horario: sí; redes @skyconnect Instagram, SkyConnect Facebook, @skyconnect TikTok (sin enlace, perfiles ilustrativos); RUC 80123456-7; © 2026 sí |
| B1 | <!DOCTYPE html>, lang="es"; header 7, nav 2, main 1, section 11, article 31, footer 4; 1 h1; ids duplicados 0; meta description de 182 caracteres |
| B2 | hoja css/styles.css; paleta 4/4; títulos Poppins, texto Inter (cargadas: sí); 180 elementos flex y 75 grid; atributos style 0, bloques <style> 0 |
| B3 | @media (max-width: 768px) presente; a 375 px: botón hamburguesa visible, catálogo en 2 columnas, contacto en 1; desborde horizontal 320:0 360:0 375:0 390:0 414:0 768:0 1024:0 1280:0 1440:0 px |
| B4a | abre (aria-expanded=true), cierra con Escape (false) y al elegir un enlace (false); lleva a #contacto: sí |
| B4b | fetch("datos/productos.json") se intenta; al abrir con doble clic Chrome lo bloquea (aviso en consola) y el script usa la copia embebida idéntica (ver T-07) |
| B4c | vacío: 3 errores y "Revisá los campos marcados en rojo para continuar."; correo inválido: "El correo no es válido. Ejemplo: nombre@correo.com"; válido: " ¡Gracias, Prueba Automática! Recibimos tu consulta y te re…" y formulario limpio |
| B5 | 32 imágenes en pantalla: 0 sin alt, 0 externas, 0 fuera de img/, 0 rotas; 58/58 archivos del catálogo disponibles |
| B6 | index.html 786 líneas, styles.css 2990, script.js 799; sangría uniforme de espacios; 0 scripts ni onclick en línea; sin librerías ni CDN |
| C | Medina_Gimenez_Cielo_Monserrat_ExamenFinal/ con 5/5 elementos exigidos, 63 archivos en img/, un solo .html; abierta con file:// sin servidor |
| T-01 | 7 anclas sin destinos rotos; menú móvil abre y cierra |
| T-02 | 34 productos: 13/8/4/9; 7 destacados |
| T-03 | SKU: 1; "samsung": Mostrando 5 de 5 productos; samsung + tablets: 2; sin resultados muestra mensaje: sí |
| T-04 | REDMAGIC 11 Pro (11 especificaciones); Xiaomi Redmi Note 15 Pro+ 5G (9 especificaciones); POCO F8 Ultra 5G (9 especificaciones); Acer Aspire 5 Core i5 (8 especificaciones); descripción antes de la tabla y foto cargada |
| T-05 | 24 enlaces wa.me al 595994222542 con noopener; mensaje de tarjeta: "¡Hola SkyConnect! Me interesa el Samsung Galaxy S26 Ultra 5G (PEP-CEL-001). ¿Está disponible?" |
| T-06 | con la foto de PEP-CEL-001 inexistente la tarjeta sigue visible, muestra "Foto no disponible" y conserva su precio Gs. 8.080.000 |
| T-07 | productos.json y copia embebida idénticos: sí; 34 registros, 34 SKU únicos, 0 imágenes faltantes |
| T-08 | 0 px de desborde en 320, 360, 375, 390, 414, 768, 1024, 1280, 1440 px; ficha de 322 px en pantalla de 360 px |
| T-09 | 0 imágenes sin alt; 0 botones o enlaces sin nombre; 0 campos sin etiqueta; un h1; ficha abre con Enter (sí) y cierra con Escape (sí) |
| T-10 | 0 enlaces externos sin noopener; 0 recursos por HTTP; 0 cookies; 0 datos guardados; 1 formulario |
| T-11 | sin conexión externa: catálogo, 7 destacados y tipografías locales visibles; formulario: "No pudimos enviar tu consulta. Revisá tu conexión e int…" y conserva lo escrito |
| T-12 | 0 errores propios de la página; el único aviso es el bloqueo de fetch sobre file:// que Chrome muestra al abrir con doble clic (se resuelve con la copia embebida) |
| T-13 | validación correcta; la petición a api.web3forms.com lleva access_key, name, email, message y subject "Nueva consulta web de Prueba Automática" (interceptada, sin envío real) |
| T-14 | Medina_Gimenez_Cielo_Monserrat_ExamenFinal/ con 5/5 elementos exigidos, 63 archivos en img…; 0 estilos y 0 scripts en línea |
| C-01 | se usa la copia embebida: 34 productos y 7 destacados; 0 errores de JavaScript |
| C-02 | 34 productos desde la copia embebida; 0 errores de JavaScript |
| C-03 | aviso en destacados y catálogo: "No se pudo cargar el catálogo. Consultanos por WhatsApp al 0994 222 542."; el menú y la validación siguen funcionando; 0 errores de JavaScript |
| C-04 | 34 productos + 4 entradas basura → se muestran 30 válidos (descarta sin modelo, precio "abc", categoría inexistente, SKU repetido y basura); imagen "javascript:" reemplazada por img/favicon.svg; marca con HTML mostrada como texto; especificaciones inválidas → 0 filas; XSS ejecutado: no |
| C-05 | muestra "No se pudo cargar el catálogo. Consultanos por WhatsApp al 0994 222 542."; 0 errores de JavaScript |
| C-06 | 7/7 secciones con su texto legible y 9 tarjetas, sin estilos; 0 errores de JavaScript |
| C-07 | 9/9 tarjetas muestran "Foto no disponible" y conservan nombre y precio; desborde 0 px (375) y 0 px (1440) |
| C-08 | 30/30 bloques visibles; aviso <noscript> para el catálogo; las 7 anclas del menú funcionan sin JavaScript |
| C-09 | usa las fuentes alternativas de "Poppins, "Segoe UI", system-ui, sans-serif"; desborde a 360 px: 0; 0 errores de JavaScript |
| C-10 | file:///C:/Users/mktel/AppData/Local/Temp/SkyConnect pruebas ñandutí/c10 ruta rara/Medina_Gimenez_Cielo_Monser → 34 productos; XSS: no; 0 errores |
| S-01 | 5 ataques: 0 ejecutados, 0 elementos inyectados; cada uno se trata como texto y muestra "sin resultados" |
| S-02 | nombre y mensaje con HTML/JS: se envían como texto plano y el aviso los muestra literalmente (" ¡Gracias, <img src=x onerror="window.__xss=1">…"); 0 ejecutados |
| S-03 | hash malicioso en la dirección: 0 ejecutados, 0 errores |
| S-04 | destino wa.me/595994222542; un solo parámetro "text" con los datos codificados; el número de la tienda no se puede cambiar |
| S-05 | 0 contraseñas o tokens en el código; único script: js/script.js; 0 scripts de terceros o CDN. La clave de Web3Forms es pública por diseño (solo permite enviar al correo de la tienda) |
| S-06 | 27 enlaces externos, 0 sin noopener; 0 recursos por HTTP; 0 cookies; 0 datos en el navegador |
| S-07 | no aplica: un archivo abierto con doble clic no pasa por un servidor; se verifican en Vercel |
| S-08 | no aplica en file://; se verifica en Vercel |
| S-09 | no aplica en file://; se verifica en Vercel |
| S-10 | no aplica en file://; se verifica en Vercel |
| F-01 | 50 clics seguidos → 1 envío (el botón se desactiva mientras envía); 20 reenvíos más → bloqueados: "Ya recibimos una consulta tuya hace instantes. Esperá 8 segundos para enviar otra." |
| F-02 | con el campo trampa marcado: 0 envíos; el robot recibe un "gracias" falso |
| F-03 | 20 correos inválidos → 20 rechazados; 5 válidos → 5 aceptados |
| F-04 | nombre 80, correo 120 y mensaje 500 caracteres (límites 80/120/500); el buscador responde en 98 ms |
| F-05 | 60350 ms; 0 errores; tras "Limpiar filtros": "Mostrando 9 de 34 productos" |
| F-06 | al final: ficha cerrada, 0 diálogos abiertos, 0 errores |
| F-07 | al volver a 1440 px el menú de escritorio se ve completo (8 enlaces) y la página no queda bloqueada; desborde 0 px (375) y 0 px (1440) |
| F-08 | las 15 recargas muestran los 7 destacados; 0 errores acumulados |
| F-09 | 46 elementos distintos alcanzados, incluidos menú, buscador y formulario; 98 % con indicador de foco visible |

## 5. Evidencia · Vercel

| Prueba | Evidencia observada |
|---|---|
| A1 | position fixed, top 0px tras desplazar; 7 anclas, faltan 0, rotas 0; mensaje "¡Hola SkyConnect! Quiero consultar por un producto" |
| A2 | h1 "Tecnología al precio justo."; subtítulo sí; Ver productos → #productos; WhatsApp → wa.me/595994222542 |
| A3 | 7 tarjetas; coinciden con los "featured" del JSON: sí |
| A4 | celulares 13, notebooks 8, tablets 4, accesorios 9; 9/9 tarjetas completas |
| A5 | 4 razones; políticas: Garantía, Medios de pago, Envíos, Cambios |
| A6 | MR Marcos R. Hernandarias / CD Camila D. Minga Guazú / LA Luis A. Encarnación |
| A7 | 5 preguntas; la respuesta se despliega: sí |
| A8 | formulario 3/3 campos; dirección, teléfono, correo y horario: sí; redes @skyconnect Instagram, SkyConnect Facebook, @skyconnect TikTok (sin enlace, perfiles ilustrativos); RUC 80123456-7; © 2026 sí |
| B1 | <!DOCTYPE html>, lang="es"; header 7, nav 2, main 1, section 11, article 31, footer 4; 1 h1; ids duplicados 0; meta description de 182 caracteres |
| B2 | hoja css/styles.css; paleta 4/4; títulos Poppins, texto Inter (cargadas: sí); 180 elementos flex y 75 grid; atributos style 0, bloques <style> 0 |
| B3 | @media (max-width: 768px) presente; a 375 px: botón hamburguesa visible, catálogo en 2 columnas, contacto en 1; desborde horizontal 320:0 360:0 375:0 390:0 414:0 768:0 1024:0 1280:0 1440:0 px |
| B4a | abre (aria-expanded=true), cierra con Escape (false) y al elegir un enlace (false); lleva a #contacto: sí |
| B4b | fetch("datos/productos.json") respondió 200; destacados y filtros se generan con esos datos |
| B4c | vacío: 3 errores y "Revisá los campos marcados en rojo para continuar."; correo inválido: "El correo no es válido. Ejemplo: nombre@correo.com"; válido: " ¡Gracias, Prueba Automática! Recibimos tu consulta y te re…" y formulario limpio |
| B5 | 32 imágenes en pantalla: 0 sin alt, 0 externas, 0 fuera de img/, 0 rotas; 58/58 archivos del catálogo disponibles |
| B6 | index.html 786 líneas, styles.css 2990, script.js 799; sangría uniforme de espacios; 0 scripts ni onclick en línea; sin librerías ni CDN |
| C | index.html 200, css/styles.css 200, js/script.js 200, datos/productos.json 200, img/logo-skyconnect.svg 200, css/fuentes/Poppins-Bold.ttf 200, css/fuentes/Inter-400.woff2 200, favicon.ico 200 |
| T-01 | 7 anclas sin destinos rotos; menú móvil abre y cierra |
| T-02 | 34 productos: 13/8/4/9; 7 destacados |
| T-03 | SKU: 1; "samsung": Mostrando 5 de 5 productos; samsung + tablets: 2; sin resultados muestra mensaje: sí |
| T-04 | REDMAGIC 11 Pro (11 especificaciones); Xiaomi Redmi Note 15 Pro+ 5G (9 especificaciones); POCO F8 Ultra 5G (9 especificaciones); Acer Aspire 5 Core i5 (8 especificaciones); descripción antes de la tabla y foto cargada |
| T-05 | 24 enlaces wa.me al 595994222542 con noopener; mensaje de tarjeta: "¡Hola SkyConnect! Me interesa el Samsung Galaxy S26 Ultra 5G (PEP-CEL-001). ¿Está disponible?" |
| T-06 | con la foto de PEP-CEL-001 inexistente la tarjeta sigue visible, muestra "Foto no disponible" y conserva su precio Gs. 8.080.000 |
| T-07 | productos.json y copia embebida idénticos: sí; 34 registros, 34 SKU únicos, 0 imágenes faltantes |
| T-08 | 0 px de desborde en 320, 360, 375, 390, 414, 768, 1024, 1280, 1440 px; ficha de 322 px en pantalla de 360 px |
| T-09 | 0 imágenes sin alt; 0 botones o enlaces sin nombre; 0 campos sin etiqueta; un h1; ficha abre con Enter (sí) y cierra con Escape (sí) |
| T-10 | 0 enlaces externos sin noopener; 0 recursos por HTTP; 0 cookies; 0 datos guardados; 1 formulario |
| T-11 | sin conexión externa: catálogo, 7 destacados y tipografías locales visibles; formulario: "No pudimos enviar tu consulta. Revisá tu conexión e int…" y conserva lo escrito |
| T-12 | HTTP 200 por HTTPS (TLS 1.3, certificado *.vercel.app); 0 errores de consola |
| T-13 | validación correcta; la petición a api.web3forms.com lleva access_key, name, email, message y subject "Nueva consulta web de Prueba Automática" (interceptada, sin envío real) |
| T-14 | index.html 200, css/styles.css 200, js/script.js 200, datos/productos.json 200, img/logo-s…; 0 estilos y 0 scripts en línea |
| C-01 | se usa la copia embebida: 34 productos y 7 destacados; 0 errores de JavaScript |
| C-02 | 34 productos desde la copia embebida; 0 errores de JavaScript |
| C-03 | aviso en destacados y catálogo: "No se pudo cargar el catálogo. Consultanos por WhatsApp al 0994 222 542."; el menú y la validación siguen funcionando; 0 errores de JavaScript |
| C-04 | 34 productos + 4 entradas basura → se muestran 30 válidos (descarta sin modelo, precio "abc", categoría inexistente, SKU repetido y basura); imagen "javascript:" reemplazada por img/favicon.svg; marca con HTML mostrada como texto; especificaciones inválidas → 0 filas; XSS ejecutado: no |
| C-05 | muestra "No se pudo cargar el catálogo. Consultanos por WhatsApp al 0994 222 542."; 0 errores de JavaScript |
| C-06 | 7/7 secciones con su texto legible y 9 tarjetas, sin estilos; 0 errores de JavaScript |
| C-07 | 9/9 tarjetas muestran "Foto no disponible" y conservan nombre y precio; desborde 0 px (375) y 0 px (1440) |
| C-08 | 30/30 bloques visibles; aviso <noscript> para el catálogo; las 7 anclas del menú funcionan sin JavaScript |
| C-09 | usa las fuentes alternativas de "Poppins, "Segoe UI", system-ui, sans-serif"; desborde a 360 px: 0; 0 errores de JavaScript |
| C-10 | https://skyconnect-tienda-online-snowy.vercel.app/?utm=<script>window.__xss=1</script>&x=%00%ff#faq → 34 productos; XSS: no; 0 errores |
| S-01 | 5 ataques: 0 ejecutados, 0 elementos inyectados; cada uno se trata como texto y muestra "sin resultados" |
| S-02 | nombre y mensaje con HTML/JS: se envían como texto plano y el aviso los muestra literalmente (" ¡Gracias, <img src=x onerror="window.__xss=1">…"); 0 ejecutados |
| S-03 | hash malicioso en la dirección: 0 ejecutados, 0 errores |
| S-04 | destino wa.me/595994222542; un solo parámetro "text" con los datos codificados; el número de la tienda no se puede cambiar |
| S-05 | 0 contraseñas o tokens en el código; único script: js/script.js; 0 scripts de terceros o CDN. La clave de Web3Forms es pública por diseño (solo permite enviar al correo de la tienda) |
| S-06 | 27 enlaces externos, 0 sin noopener; 0 recursos por HTTP; 0 cookies; 0 datos en el navegador |
| S-07 | 6/6 cabeceras: CSP (default-src 'self'; script-src 'self'; style-src 'self'; img…), X-Frame-Options DENY, nosniff, HSTS, Referrer-Policy y Permissions-Policy |
| S-08 | el navegador se niega a mostrar el sitio dentro de un iframe ajeno (X-Frame-Options DENY y frame-ancestors 'none') |
| S-09 | HTTP → 308 a HTTPS; .git/HEAD 404, .git/config 404, .env 404, vercel.json 404, img/ 404, css/ 404, ..%2f..%2fetc%2fpasswd 400, index.html.bak 404; sin listado de carpetas |
| S-10 | 0 bloqueos de CSP en la consola; la página, el mapa y el formulario funcionan con la política activa |
| F-01 | 50 clics seguidos → 1 envío (el botón se desactiva mientras envía); 20 reenvíos más → bloqueados: "Ya recibimos una consulta tuya hace instantes. Esperá 17 segundos para enviar otra." |
| F-02 | con el campo trampa marcado: 0 envíos; el robot recibe un "gracias" falso |
| F-03 | 20 correos inválidos → 20 rechazados; 5 válidos → 5 aceptados |
| F-04 | nombre 80, correo 120 y mensaje 500 caracteres (límites 80/120/500); el buscador responde en 85 ms |
| F-05 | 71398 ms; 0 errores; tras "Limpiar filtros": "Mostrando 9 de 34 productos" |
| F-06 | al final: ficha cerrada, 0 diálogos abiertos, 0 errores |
| F-07 | al volver a 1440 px el menú de escritorio se ve completo (8 enlaces) y la página no queda bloqueada; desborde 0 px (375) y 0 px (1440) |
| F-08 | las 15 recargas muestran los 7 destacados; 0 errores acumulados |
| F-09 | 46 elementos distintos alcanzados, incluidos menú, buscador y formulario; 98 % con indicador de foco visible |

## 6. Correcciones surgidas de estas pruebas

| Hallazgo | Corrección |
|---|---|
| Un producto con datos faltantes en el JSON detenía todo el catálogo. | El script valida y limpia el catálogo: descarta productos incompletos, con precio o categoría inválidos o SKU repetido, y muestra el resto. |
| Una ruta de imagen "javascript:" en un JSON manipulado se usaba en el enlace "Ver foto ampliada". | Solo se aceptan imágenes locales de img/; cualquier otra ruta se reemplaza por una imagen de reserva. |
| Con JavaScript desactivado, las secciones animadas quedaban invisibles. | Las animaciones de entrada solo ocultan contenido si JavaScript está activo; el catálogo muestra un aviso con <noscript>. |
| Si fallaban el JSON y la copia embebida, el catálogo quedaba vacío sin explicación. | Se muestra el aviso «No se pudo cargar el catálogo. Consultanos por WhatsApp» en destacados y catálogo. |
| El validador de correo aceptaba direcciones como "<a@b.com>x" o "a;b@c.com". | Patrón más estricto para usuario y dominio. |
| El formulario no tenía defensa contra robots ni envíos repetidos. | Campo trampa oculto para robots y espera de 20 segundos entre envíos; el botón se desactiva mientras envía. |
| El validador del W3C marcaba 11 errores de HTML. | Roles ARIA correctos, títulos fuera de <address> y título en cada testimonio: 0 errores. |
| Vercel solo enviaba la cabecera HSTS. | Se agregaron Content-Security-Policy, X-Frame-Options DENY, X-Content-Type-Options, Referrer-Policy y Permissions-Policy. |

## 7. Capturas

En documentacion/pruebas/evidencias/, para cada entorno: escritorio-inicio, celular-inicio, celular-menu, formulario-errores y formulario-exito.
