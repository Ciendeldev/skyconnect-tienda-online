# Pruebas automatizadas · SkyConnect

| Script | Qué prueba | Resultado del 9/12/2026 |
|---|---|---|
| `examen-final.mjs` | Cada requerimiento del enunciado del examen final y los casos T-01 a T-14 del SRS | Local 31/31 · Vercel 31/31 |
| `estres-seguridad.mjs` | Corrupción de datos, seguridad (XSS, cabeceras, clickjacking), fuerza bruta y Microsoft Edge | Local 25/25 · Vercel 29/29 |

Los resultados están en `resultado-examen-final.json` y `resultado-estres-seguridad.json`, y las capturas en `evidencias/`.

## Volver a ejecutar

Requisitos: Node.js 18 o superior, Google Chrome (y Microsoft Edge para la prueba de navegadores) y conexión a internet para el sitio publicado.

```
npm install
npm test                      # examen-final.mjs en local y Vercel
npm run estres                # estres-seguridad.mjs en local y Vercel
node examen-final.mjs local   # un solo entorno
```

No se envían mensajes de WhatsApp ni correos reales: el envío del formulario se intercepta. Los casos de corrupción trabajan sobre copias temporales y no modifican la carpeta de entrega.
