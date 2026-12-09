# Registro de pruebas de aceptación — SkyConnect

**Fecha:** 8 de diciembre de 2026  
**Versión revisada:** 1.9  
**Entorno:** producción, [SkyConnect Tienda Online](https://skyconnect-tienda-online-snowy.vercel.app/)  
**Navegador:** Google Chrome 158.0.8127.108  
**Método:** recorrido automatizado de navegador con Playwright, inspección de datos/archivos locales y simulación controlada de fallos externos.  
**Resultado:** 12 aprobadas de 12; 0 fallidas.

Se probaron anchos de 360, 390, 768, 1024 y 1440 px. No se envió ningún mensaje de WhatsApp ni se ejecutaron compras o pagos. La simulación de imagen rota produjo un 404 controlado para comprobar el mensaje alternativo; no corresponde a un recurso faltante en producción.

| ID | Caso | Resultado | Evidencia resumida |
|---|---|---|---|
| T-01 | Navegación | Aprobada | Los enlaces internos apuntan a secciones existentes; el menú móvil abre y cierra. |
| T-02 | Catálogo | Aprobada | 34 productos: 13 celulares, 8 notebooks, 4 tablets y 9 accesorios; 7 destacados. |
| T-03 | Búsqueda y filtros | Aprobada | SKU, modelo y marca encuentran resultados; búsqueda combinada con celulares devuelve 3 Xiaomi; la búsqueda inexistente muestra 0 resultados. |
| T-04 | Ficha de producto | Aprobada | Se revisaron REDMAGIC 11 Pro, Redmi Note 15 Pro/Pro+ y POCO F8 Pro/F8 Ultra/X8 Pro. Cada ficha mostró SKU, precio, descripción antes de especificaciones, foto completa y entre 9 y 11 filas técnicas. |
| T-05 | WhatsApp | Aprobada | Enlace de tarjeta y ficha usan `595994222542`; el texto incluye Galaxy S26 Ultra 5G y no se envió. |
| T-06 | Imágenes | Aprobada | Las 34 fotos del catálogo y las 34 imágenes ampliadas respondieron; el zoom cargó. Con un 404 inducido, aparece “Foto no disponible” y la ficha sigue abierta. |
| T-07 | Integridad de datos | Aprobada | `productos.json` coincide con el JSON embebido; 34 SKU únicos; precios, descripciones, 5 o más especificaciones en electrónicos y rutas locales completas. Accesorios también tienen precio, descripción, especificaciones y foto. |
| T-08 | Adaptabilidad | Aprobada | Sin desplazamiento horizontal a 360, 768, 1024 y 1440 px; el diálogo ocupa 324 px dentro de un viewport de 360 px. |
| T-09 | Teclado y accesibilidad | Aprobada | Enter abre la ficha, Escape la cierra, Tab/Shift+Tab conserva foco visible; 0 imágenes sin `alt`, 0 botones sin nombre y encabezados de tabla con `scope="row"`. |
| T-10 | Seguridad y privacidad básica | Aprobada | Sin formularios, cookies ni almacenamiento persistente; sin contenido mixto, enlaces externos inseguros o scripts de analítica. Las solicitudes externas observadas son Google Fonts. |
| T-11 | Fallos externos | Aprobada | Se bloquearon Google Fonts, WhatsApp y mapas. La página mantuvo el título, el catálogo completo y la tipografía alternativa. |
| T-12 | Producción | Aprobada | La página respondió HTTP 200 por HTTPS; Chrome aceptó el certificado; las 34 rutas de producto y el favicon respondieron correctamente. |

## Alcance y límites

La revisión de seguridad verifica controles visibles en el cliente y configuración básica de enlaces. No es una auditoría de penetración ni evalúa infraestructura interna de Vercel. Los precios y la disponibilidad pueden cambiar; las pruebas no confirman stock comercial. Las pruebas de WhatsApp terminan antes de enviar y las de pago no ejecutan transacciones.
