# SkyConnect · Tienda Online

Landing page de tecnología para Ciudad del Este, Paraguay: celulares, notebooks, tablets y accesorios. Publicada en [Vercel](https://skyconnect-tienda-online-snowy.vercel.app/).

## Entrega del examen final

La carpeta `Medina_Gimenez_Cielo_Monserrat_ExamenFinal/` respeta la estructura pedida en el enunciado y se abre con doble clic en `index.html`, sin servidor ni instalación:

```
Medina_Gimenez_Cielo_Monserrat_ExamenFinal/
├── index.html
├── css/styles.css      (y css/fuentes/: Poppins e Inter locales)
├── js/script.js
├── img/                (fotos de productos, logo y favicon)
└── datos/productos.json
```

- HTML5 semántico, estilos solo en `css/styles.css` y JavaScript solo en `js/script.js`.
- Paleta del enunciado: #1D4ED8, #F59E0B, #F8FAFC y #0F172A. Tipografías Poppins (títulos) e Inter (texto).
- Diseño adaptable con Flexbox, CSS Grid y media queries (incluida `max-width: 768px`).
- JavaScript: menú hamburguesa, lectura de `datos/productos.json` con `fetch` para destacados y filtros por categoría (con copia embebida si el navegador bloquea la lectura local), ficha de producto y validación del formulario de contacto.
- El formulario valida nombre, correo y mensaje, y envía la consulta a `skyconnect.ventas@gmail.com` mediante Web3Forms.

`vercel.json` hace que la dirección principal de Vercel muestre esta carpeta.

## Catálogo

34 productos: 13 celulares, 8 notebooks, 4 tablets y 9 accesorios, con 7 destacados. Cada ficha ofrece descripción general, especificaciones técnicas, precio en guaraníes e imagen local. Los precios son referenciales y la disponibilidad se confirma por WhatsApp.

Medios de pago informados: transferencia bancaria; QR o efectivo al retirar. Se aceptan guaraníes, dólares y reales; la cotización se confirma al pagar.

## Documentación

El SRS final es **`documentacion/SRS-SkyConnect-Tienda-Online.pdf`** (versión 2.0, 9/12/2026), alineado con el enunciado del examen final. En `documentacion/` están también el registro de pruebas, las pruebas automatizadas y las fuentes de imágenes y precios. Las versiones anteriores del SRS quedan en el historial del repositorio.
