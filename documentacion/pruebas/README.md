# Pruebas de aceptación SkyConnect

`resultado-ejecucion-08-12-2026.json` es la evidencia fechada del sitio de producción: 12 casos aprobados.

## Requisitos
- Node.js 18 o superior
- Google Chrome en `C:/Program Files/Google/Chrome/Application/chrome.exe`
- Conexión a internet para probar el sitio publicado

## Volver a ejecutar
Desde esta carpeta, ejecutar `npm ci` y luego `npm test`. `SKYCONNECT_URL` permite cambiar el destino. El resultado nuevo queda en `resultado-ultima-ejecucion.json` y no reemplaza la evidencia fechada. T-06 provoca un 404 controlado para comprobar el mensaje alternativo. No se envían mensajes ni se realizan compras o pagos.
