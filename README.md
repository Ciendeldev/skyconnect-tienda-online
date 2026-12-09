# SkyConnect · Tienda Online

Landing académica de tecnología para Ciudad del Este, Paraguay. Publicada en [Vercel](https://skyconnect-tienda-online-snowy.vercel.app/), dentro del equipo Ciendel.

## Catálogo

34 productos: 13 celulares, 8 notebooks, 4 tablets y 9 accesorios. Cada ficha ofrece descripción general, especificaciones técnicas, precio en guaraníes e imagen local. Los precios son referenciales y la disponibilidad se confirma por WhatsApp.

## Documentación entregable

La versión vigente es el **SRS v1.9**, con fecha de elaboración 1/12/2026, revisión 8/12/2026 y entrega 9/12/2026. Está en Markdown, Word y PDF dentro de `documentacion/`.

Incluye introducción, alcance, definiciones, referencias, descripción general, requisitos funcionales y no funcionales, seguridad y privacidad, restricciones, supuestos, reglas de negocio, casos de uso, protocolo y resultados de pruebas, criterios de aceptación, trazabilidad y apéndices. Los 12 casos de aceptación se ejecutaron el 8/12/2026 y están registrados en `documentacion/Registro-de-pruebas-de-aceptacion-08-12-2026.md`. Los archivos `fuentes-imagenes.md` y `fuentes-precios-CDE.md` documentan referencias y límites.

## Sitio

Sitio estático: `index.html`, `productos.json`, `assets/productos/` y `logo-skyconnect.svg`. No procesa pagos ni almacena datos personales. Las consultas se abren en WhatsApp tras una acción explícita.

Medios de pago informados: transferencia bancaria; QR o efectivo al retirar. Se aceptan guaraníes, dólares y reales; la cotización se confirma al pagar.

## Informe técnico

Arquitectura, tecnologías, modelo de datos y pruebas: documentacion/Informe-tecnico-y-evidencias-SkyConnect-09-12-2026-v1.0.pdf. Incluye la suite reproducible en documentacion/pruebas/ y resultados detallados en JSON.
