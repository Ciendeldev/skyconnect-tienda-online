# Especificación de Requisitos de Software (SRS)

Sitio web / Landing Page para SkyConnect · Tienda Online

| Atributo | Especificación |
|---|---|
| Nombre del proyecto | SkyConnect · Tienda Online |
| Asignatura | Computación Gráfica |
| Autora | Cielo Monserrat Medina Giménez |
| Modalidad | Individual |
| Fecha de elaboración | 1 de diciembre de 2026 |
| Última revisión | 8 de diciembre de 2026 |
| Fecha de entrega | 9 de diciembre de 2026 |
| Versión | 1.9 |
## Resumen

Este documento especifica una landing page académica para SkyConnect · Tienda Online, marca de presentación elegida por la estudiante. La página presenta celulares, notebooks, tablets y accesorios, además de catálogo, servicios, políticas, preguntas frecuentes y contacto. La landing no muestra avisos académicos ni testimonios de ejemplo. El detalle del producto presenta la imagen completa, una descripción general seguida de una tabla de especificaciones y una acción para ampliar la fotografía. Los datos de origen y sus límites quedan documentados en este SRS.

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

## 1. Introducción

### 1.1 Propósito

Este SRS define requisitos comprobables para diseñar, construir y evaluar la landing académica. Está dirigido a la estudiante, al docente y al desarrollador. Sirve como acuerdo de alcance, guía de implementación y base para aceptar el resultado.

### 1.2 Alcance del producto

Sitio en español, adaptable a móviles y computadoras, estructurado como una página con navegación a Inicio, Destacados, Productos, Servicios, FAQ y Contacto. Permitirá explorar un catálogo de 34 registros en cuatro categorías, incluidos tres modelos Redmi y tres POCO, buscar y filtrar productos, abrir una ficha ampliada con imagen completa, especificaciones y consulta por WhatsApp. Se presentarán condiciones comerciales, ubicación y formas de contacto de datos.md.

La información comercial y funcional de base se adaptó a la identidad SkyConnect elegida por la estudiante; el número de WhatsApp 0994 222 542 fue proporcionado por ella. REDMAGIC 11 Pro se incorporó como producto solicitado; su ficha usa la variante de referencia 16 GB/512 GB y un precio derivado de publicaciones locales. Las fotos son referenciales y no confirman por sí solas la variante, disponibilidad o precio. La entrega incluye la landing ejecutable, productos.json, logo, imágenes del catálogo y sus fuentes.

### 1.2.1 Adaptación de marca y contenido

La identidad aprobada para la página es “SkyConnect · Tienda Online”. La información visible se ajustó a las decisiones de la estudiante, incluido el contacto y el registro REDMAGIC 11 Pro con variante de referencia 16 GB/512 GB. Las fotografías son referenciales y no confirman la configuración; las fuentes y diferencias se detallan en fuentes-imagenes.md.
### 1.3 Definiciones

| Término | Significado |
|---|---|
| Landing page | Página única que presenta un negocio y facilita una acción de consulta. |
| SKU | Identificador único del producto (por ejemplo PEP-CEL-002). |
| CTA | Llamada a la acción, como “Ver productos”. |
| PYG / Gs. | Guaraní paraguayo, moneda principal del catálogo. |
| Destacado | Producto marcado “Sí” en datos.md. |
| Dato de muestra | Contenido ficticio para demostración académica. |

### 1.4 Referencias

1. datos.md, documento de datos base aportado para definir identidad, contenido, productos, servicios, contacto y estructura sugerida.
2. Campus Virtual UNISAL, Computación Gráfica, enunciado “SRS sitio web”, sesión 6071: objetivo, estructura mínima, formatos aceptados y extensión orientativa de 8–15 páginas.
3. Materiales entregados del curso: CompGraf-01_B-Fundamentos-de-la-Ingenieria-Web; CompGraf-20260909-ISO_9241-11_Usabilidad; CompGraf-20260909-Modelado_Web_CRUD_PHP_MySQL; CompGraf-20260819-HTML_DOM_Clase_Universitaria; CompGraf-20260819-Web_Components_Clase_Universitaria y CompGraf-20260812-JavaScript_Desarrollo_Web. Apoyo didáctico de interfaz y desarrollo; no son fuentes de hechos comerciales.
4. El enunciado recomienda orientación IEEE 830 o ISO/IEC/IEEE 29148. La estructura usa requisitos identificados y verificables, sin reclamar certificación o conformidad normativa completa.
5. fuentes-imagenes.md: procedencia de las 34 fotos fuente locales referenciales con 25 versiones normalizadas para tarjetas; no es fuente de precios, stock o disponibilidad.
6. fuentes-precios-CDE.md: referencias de precios contrastadas con listados de comercios y comparadores de Ciudad del Este, consulta del 8 de diciembre de 2026; las aproximaciones y sus límites se explicitan en el archivo.
7. Apple, “iPhone 17 — Technical Specifications”: https://www.apple.com/iphone-17/specs/; referencia de pantalla, almacenamiento y cámaras de la ficha PEP-CEL-005.

### 1.5 Convenciones

“Debe” expresa una condición obligatoria. Cada requisito tiene un identificador. Los criterios RNF señalados como propuestos son metas técnicas sugeridas para este ejercicio.

La ubicación de Galería Jebai Center en el microcentro de Ciudad del Este y el horario 08:00–16:00 entre semana son ajustes solicitados por la estudiante; el mapa apunta a la galería de forma aproximada. No se verifica aquí un local específico dentro del centro. El teléfono de WhatsApp fue proporcionado por ella.

## 2. Descripción general del producto

SkyConnect · Tienda Online es una landing page estática que presenta un catálogo de tecnología y acompaña al visitante desde la exploración hasta la consulta. Permite conocer celulares, notebooks, tablets y accesorios; abrir una ficha con una descripción general del equipo, revisar después sus especificaciones técnicas en una tabla y consultar por WhatsApp precio y disponibilidad. El recorrido se realiza en una sola página con navegación por secciones. No procesa compras ni pagos en línea.

### 2.1 Perspectiva

La landing será estática, sin servidor de aplicación ni base de datos. El catálogo queda embebido como JSON en index.html para abrir la página directamente; productos.json entrega una copia estructurada del mismo catálogo. WhatsApp y mapas se abren mediante enlaces externos. No se publican cuentas de email ni perfiles sociales. La página conserva su contenido aunque esos servicios o la tipografía externa no carguen.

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
- No publicar testimonios: el archivo fuente los identifica explícitamente como inventados.
- Mostrar WhatsApp, horario y ubicación propuesta, además de un enlace a mapa aproximado. No se publican correo ni perfiles sociales porque no se proporcionaron cuentas verificadas para SkyConnect.

### 2.4 Entorno operativo

La landing funciona como una página estática en navegadores modernos de escritorio y móviles. El catálogo se mantiene en productos.json y también se incorpora en index.html para abrir la vista previa como archivo; las fotografías se sirven desde la carpeta local assets. Los botones de WhatsApp y el enlace de ubicación requieren conexión a internet. La información de precio y disponibilidad se consulta con la tienda y no se sincroniza automáticamente.

### 2.5 Restricciones, supuestos y dependencias

- Usar datos.md para condiciones comerciales de muestra. No publicar cantidades de stock no verificadas. Las adaptaciones de marca, contacto y producto ilustrativo quedan identificadas como decisiones de la estudiante.
- El archivo fuente se declara didáctico y ficticio. La landing no incluye un aviso académico visible ni presenta testimonios inventados. Los precios son referencias de mercado documentadas en fuentes-precios-CDE.md; la disponibilidad y las ofertas de SkyConnect no están verificadas como vigentes.
- Precios referenciales en guaraníes, ajustados según referencias de Ciudad del Este y sujetos a confirmación por WhatsApp. Se muestran en PYG; la tienda acepta guaraníes, dólares y reales, y la cotización aplicable se confirma al pagar.
- No mostrar cantidades ni alertas de “últimas unidades”; la disponibilidad se confirma por WhatsApp.
- La reserva se solicita por WhatsApp indicando nombre y SKU, por 24 horas sin cargo; no se registra ni confirma en la página.
- Las imágenes se sirven desde 34 archivos fuente y 25 versiones normalizadas para evitar bloqueos de enlaces externos. Se identifican como referenciales y su procedencia se registra en fuentes-imagenes.md.
- No están definidos hosting, dominio, analítica, cotizador USD real, políticas para operación comercial o sistema de inventario; quedan fuera de alcance.
- WhatsApp, mapas y Google Fonts dependen de servicios externos. Se asume navegador moderno y, para abrirlos, conexión a internet.

## 3. Interfaces y reglas de negocio

### 3.1 Interfaz de usuario

Paleta aprobada para esta versión: azul #1267D5, celeste #31B8F4, fondo #F8FAFC y texto #0F172A. Poppins para títulos e Inter para texto con fuentes sans-serif alternativas. Navegación con anclas. Controles con etiquetas comprensibles, foco visible y uso por teclado y toque. La identificación académica y los datos de muestra se explican en este SRS; la estudiante pidió que no aparezca un aviso de “datos ficticios” en la landing.

### 3.2 Interfaces externas y datos

WhatsApp: 0994 222 542; mensaje de producto: “¡Hola! ¿Tenés disponible el [marca/modelo]?” No se publican correo ni perfiles sociales, ya que no se proporcionaron cuentas verificadas para SkyConnect.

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
| RF-02 | Mostrar navegación a Inicio, Destacados, Productos, Servicios, FAQ y Contacto, con enlaces funcionales. |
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
| RF-14 | No incluir los testimonios de datos.md, ya que la fuente los declara inventados. |
| RF-15 | Mostrar FAQ de envíos, IVA/factura, medios de pago, monedas aceptadas, garantía y reserva. |
| RF-16 | Mostrar ubicación propuesta en Galería Jebai Center, microcentro de Ciudad del Este, teléfono 0994 222 542, WhatsApp, horario y enlace de mapa aproximado; no mostrar email. |
| RF-17 | Mostrar ©2026 y el contacto por WhatsApp; no incluir  redes heredadas, RUC ni una entidad legal inventada. |
| RF-18 | Incluir SEO title, meta description y Open Graph title de SkyConnect. |
| RF-19 | No implementar carrito, checkout, pagos, autenticación, inventario en vivo ni reserva automática. |
| RF-20 | Mantener textos y catálogo legibles si falla un servicio externo. |
| RF-21 | Mostrar fotos referenciales guardadas localmente en 34 fuentes y 25 versiones normalizadas incluidas en la entrega, con texto alternativo; conservar el producto visible si un archivo no carga. |
| RF-22 | Usar el logotipo personalizado de SkyConnect y la paleta azul/celeste. |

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
| RNF-08 | Privacidad | No almacenar búsquedas ni recoger información en formularios; visitante decide si envía datos por WhatsApp. |
| RNF-09 | Seguridad de enlaces | Los enlaces abiertos en otra pestaña deben usar `rel="noopener noreferrer"`; el dominio y mensaje de WhatsApp deben estar codificados y no enviar mensajes automáticamente. |
| RNF-11 | Transporte seguro | La publicación debe cargar por HTTPS válido y no introducir recursos activos por HTTP. |
| RNF-12 | Privacidad y datos | No guardar búsquedas, recopilar datos personales, crear cookies ni enviar analítica; abrir WhatsApp/mapa sólo tras acción del visitante. |
| RNF-13 | Superficie de ataque | Mantener la aplicación como sitio estático sin credenciales, backend, formularios, pagos ni almacenamiento sensible; no interpretar la búsqueda como HTML. |
| RNF-10 | SEO | Incluir metadatos, encabezados semánticos y contenido en español. |

## 6. Casos de uso

| ID | Flujo | Resultado |
|---|---|---|
| CU-01 Explorar | Visitante abre Productos y selecciona una categoría. | Se listan sus artículos. |
| CU-02 Buscar | Visitante escribe nombre/SKU y opcionalmente filtra por categoría. | Lista y conteo se actualizan; se indica cuando queda vacía. |
| CU-03 Consultar | Visitante abre un detalle y elige WhatsApp. | Abre conversación con el modelo del producto; el usuario decide enviar. |
| CU-04 Revisar políticas | Visitante abre Servicios o FAQ. | Ve condiciones de garantía, pagos, envíos y devoluciones. |
| CU-05 Ubicar el local | Visitante selecciona enlace de mapa en Contacto. | Se abre mapa con coordenadas aproximadas. |

### 6.1 Protocolo de verificación y pruebas de aceptación

Las pruebas son observables y apropiadas para una landing estática. Se ejecutan en la versión publicada y se registran en la sección 6.2, con fecha, navegador, anchos comprobados, resultado y evidencia resumida. Las pruebas de WhatsApp se detienen antes de enviar mensajes. No se ejecutan compras ni pagos. El alcance del control de seguridad es una revisión funcional básica del sitio; no constituye una auditoría de penetración.

| ID | Área / requisitos | Procedimiento | Resultado esperado |
|---|---|---|---|
| T-01 | Navegación · RF-02 | Activar cada enlace del menú y los CTA de secciones. | Cada enlace lleva a la sección correcta; el menú móvil abre/cierra y conserva acceso por teclado. |
| T-02 | Catálogo · RF-04–06, RNF-06 | Contar resultados y filtrar por categoría; comprobar siete destacados. | 34 productos: 13 celulares, 8 notebooks, 4 tablets y 9 accesorios; siete destacados; categorías actualizan resultados sin recargar. |
| T-03 | Búsqueda · RF-07–08 | Buscar por SKU, marca y modelo; combinar texto y categoría; buscar una cadena inexistente. | Coincidencias y contador correctos; filtros combinados; mensaje visible cuando no hay resultados. |
| T-04 | Ficha · RF-09 | Abrir varias fichas, incluido REDMAGIC 11 Pro y los cinco modelos nuevos; revisar foto, descripción y tabla. | Imagen completa; título “Descripción general” precede a “Especificaciones”; configuración y valores coinciden con el catálogo; precio y SKU visibles. |
| T-05 | WhatsApp · RF-10, RNF-09 | Activar consulta desde tarjeta y ficha; inspeccionar dirección/mensaje sin enviarlo. | Abre `api.whatsapp.com` con teléfono 595994222542 y producto correcto; mensaje legible, codificado y no enviado automáticamente. |
| T-06 | Imágenes · RF-21 | Abrir tarjetas y ampliación de las 34 fotos; forzar el fallo de una copia en ambiente local de revisión. | Mismo marco y `object-fit: contain`; foto sin recorte; las demás siguen cargando; el fallo muestra alternativa comprensible y no rompe la ficha. |
| T-07 | Integridad · RNF-06 | Comparar productos.json con JSON embebido en index.html; contar SKUs, precios y rutas de imagen. | Copias iguales; 34 SKU no vacíos y únicos; cada producto electrónico tiene precio, descripción general, al menos cinco especificaciones e imagen local; los accesorios conservan precio, detalle y sus especificaciones disponibles; todas las rutas locales existen. |
| T-08 | Adaptabilidad · RNF-01 | Revisar anchos 360, 768, 1024 y 1440 px y el modal de detalle. | Sin desbordamiento horizontal, solapamientos ni controles inaccesibles; imagen y tabla se ajustan al ancho. |
| T-09 | Teclado y accesibilidad · RNF-02–03 | Recorrer con Tab/Shift+Tab, abrir controles, cerrar diálogo con Escape y comprobar foco/alt. | Orden de foco lógico, foco visible, botones etiquetados, encabezados semánticos y textos alternativos presentes. |
| T-10 | Seguridad y privacidad · RNF-09, RNF-11–13 | Inspeccionar enlaces externos, consola, almacenamiento local, cookies, formularios y solicitudes de red. | Enlaces externos seguros; HTTPS sin contenido mixto; no hay formularios, cookies, almacenamiento persistente, analítica ni solicitud inesperada de datos. |
| T-11 | Dependencias externas · RF-20 | Bloquear Google Fonts y simular que WhatsApp/mapas no responden. | Texto y catálogo siguen legibles; se conserva tipografía alternativa; el fallo externo no oculta el contenido local. |
| T-12 | Producción · RNF-11 | Abrir URL Vercel en navegador moderno y verificar certificado HTTPS y carga de recursos locales. | Certificado válido, página e imágenes disponibles por HTTPS y sin errores de recurso que impidan consultar el catálogo. |

### 6.2 Resultados de ejecución

Ejecución: 8 de diciembre de 2026, en la versión publicada `https://skyconnect-tienda-online-snowy.vercel.app/`, con Google Chrome 158.0.8127.108 y Playwright. Se revisaron anchos de 360, 390, 768, 1024 y 1440 px. Resultado global: **12 de 12 casos aprobados**. El registro ampliado está en `documentacion/Registro-de-pruebas-de-aceptacion-08-12-2026.md`.

| Caso | Resultado | Evidencia observada |
|---|---|---|
| T-01 | Aprobada | Anclas de navegación válidas; menú móvil abre y cierra. |
| T-02 | Aprobada | 34 artículos: 13 celulares, 8 notebooks, 4 tablets y 9 accesorios; 7 destacados. |
| T-03 | Aprobada | Búsqueda por SKU, marca y modelo; filtro combinado; estado vacío visible. |
| T-04 | Aprobada | REDMAGIC 11 Pro y cinco modelos Xiaomi/POCO; fotos cargadas, descripción antes de la ficha y 9–11 especificaciones. |
| T-05 | Aprobada | Enlaces de tarjeta y ficha usan el teléfono 595994222542 y el modelo correcto; no se envió mensaje. |
| T-06 | Aprobada | 34 fotos de tarjeta y 34 ampliadas disponibles; zoom funciona y un 404 inducido muestra alternativa sin cerrar la ficha. |
| T-07 | Aprobada | JSON externo e integrado coinciden; 34 SKU únicos; precios, descripciones, especificaciones y archivos locales completos. |
| T-08 | Aprobada | Sin desbordamiento a 360, 768, 1024 o 1440 px; diálogo cabe en 360 px. |
| T-09 | Aprobada | Activación por teclado, Escape cierra el diálogo, foco visible, 0 imágenes sin `alt` y 0 botones sin nombre. |
| T-10 | Aprobada | 0 formularios, cookies, almacenamiento persistente, contenido mixto o etiquetas de analítica; enlaces externos seguros. |
| T-11 | Aprobada | Al bloquear fuentes, WhatsApp y mapas, el texto y los 34 productos permanecen disponibles. |
| T-12 | Aprobada | Vercel responde HTTP 200 por HTTPS; certificado aceptado por Chrome; 34 rutas de imagen y favicon disponibles. |

La comprobación no envió mensajes ni realizó pagos. Los errores 404 se provocaron deliberadamente en T-06 para verificar el tratamiento de imágenes fallidas; la carga limpia final no presenta errores de consola.

## 7. Criterios de aceptación

1. Documento SRS en español con introducción, alcance, definiciones, referencias, descripción, RF/RNF, restricciones, supuestos, aceptación y apéndices.
2. La página no muestra avisos académicos ni testimonios de ejemplo; conserva navegación funcional a las secciones publicadas.
3. Hay 34 artículos: 13 celulares (tres Redmi y tres POCO), 8 notebooks, 4 tablets y 9 accesorios; SKU único y precios coincidentes con productos.json.
4. Destacados contiene exactamente siete productos marcados Sí.
5. Búsqueda por SKU encuentra el producto; búsqueda y filtro se combinan; una búsqueda vacía muestra estado sin resultados.
6. WhatsApp recibe el modelo consultado en un mensaje breve y requiere acción del visitante; no hay compra ni reserva automática.
7. Contacto, horario, promociones, garantías, pagos, entregas y cambios coinciden con los datos acordados por la responsable. Los medios de pago son transferencia bancaria; QR o efectivo al retirar. Se aceptan guaraníes, dólares y reales, con cotización confirmada al pagar.
8. No hay avisos académicos ni testimonios publicados; no aparece RUC.
9. A 360 y 1440 px no hay desbordamiento horizontal ni controles superpuestos.
10. Ante fallo de fuentes o servicios externos, texto y catálogo siguen visibles.
11. Las 34 fichas cargan sus fotos fuente locales referenciales con 25 versiones normalizadas para tarjetas; tarjetas con proporción común y producto sin recorte. Si un archivo no carga, ficha y descripción continúan visibles.
12. Al abrir “Ver detalles”, se presenta la foto completa y, debajo de la imagen, una sección visible “Descripción” con contexto del producto; a continuación aparece la tabla “Especificaciones”. El diálogo permite ampliar la foto y se adapta a móvil.
13. La ficha PEP-CEL-005 corresponde a iPhone 17 y su foto muestra el mismo modelo; pantalla, almacenamiento y cámaras se describen según la ficha técnica oficial.
14. El catálogo embebido y productos.json contienen los mismos 34 productos, 13 celulares (tres Redmi y tres POCO), ocho notebooks, cuatro tablets y nueve accesorios; los SKU son únicos y las siete tarjetas destacadas coinciden.
15. Las consultas externas abren el producto adecuado con enlace seguro; no se envía WhatsApp sin acción final del visitante.
16. La página carga por HTTPS sin recursos activos inseguros y no crea cookies, almacenamiento persistente, formularios ni solicitudes de analítica.
17. Los doce casos T-01 a T-12 cuentan con resultado y evidencia registrada en la sección 6.2 y en el informe de pruebas.

## 8. Trazabilidad

| Contenido de datos.md | Requisitos | Criterio |
|---|---|---|
| Identidad, hero, SEO | RF-01 a RF-03, RF-18 | 1, 2 |
| Catálogo/JSON | RF-04 a RF-10 | 3 a 6 |
| Promociones y beneficios | RF-11, RF-12 | 7 |
| Servicios, políticas y FAQ | RF-13, RF-15 | 7 |
| Evitar reseñas inventadas | RF-14 | 8 |
| Contacto y mapa | RF-16, RF-17 | 7 |
| Disponibilidad no sincronizada | RN-04, RN-08, RF-19 | 2, 8 |

## 9. Apéndices

### A. Catálogo

El archivo productos.json acompaña la página como copia estructurada; los mismos 34 registros están embebidos en index.html para su apertura directa: SKU, categoría, marca, modelo, descripción, especificaciones, precio PYG, destacado e imagen referencial con texto alternativo. La distribución es 13 celulares (incluidos tres Redmi y tres POCO), 8 notebooks/todo-en-uno, 4 tablets y 9 accesorios.

### B. Contacto y SEO

Ubicación propuesta: Galería Jebai Center, microcentro de Ciudad del Este. El mapa apunta a la galería y no a un local específico. Horario mostrado: lun-vie 08:00–16:00; sábados 08:00–13:00; domingos cerrado.  
WhatsApp: 0994 222 542. Mensaje por producto: «¡Hola! ¿Tenés disponible el [marca/modelo]?». Mensaje general: «Hola, vi SkyConnect. ¿Qué modelos tenés disponibles?». No se publica correo ni perfiles sociales.
  
SEO title: SkyConnect | Tienda online de celulares, notebooks y tablets en Paraguay.
Meta description: Celulares, notebooks, tablets y accesorios en SkyConnect · Tienda Online. Consultas por WhatsApp al 0994 222 542.
Open Graph title: SkyConnect · Tienda Online de tecnología.

### C. Temas no especificados

La estudiante eligió Vercel como alojamiento estático gratuito. La landing se publicó en producción el 8 de diciembre de 2026 y está disponible en https://skyconnect-tienda-online-snowy.vercel.app. No se configura dominio propio. No se indican fuente real para cambio USD, vigencia de promociones, gestión de inventario, analítica ni política formal de privacidad.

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
La landing está publicada en https://skyconnect-tienda-online-snowy.vercel.app/. Sus 34 fotos de producto usan rutas locales bajo assets/productos/; son referenciales y su procedencia figura en fuentes-imagenes.md.




