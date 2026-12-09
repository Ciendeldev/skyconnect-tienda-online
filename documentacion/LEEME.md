# SkyConnect · Entrega académica

Autora: Cielo Monserrat Medina Giménez · Modalidad: individual · Fecha de entrega: 9/12/2026.

## Qué entregar

1. **Landing page:** la carpeta `Medina_Gimenez_Cielo_Monserrat_ExamenFinal/` (o su ZIP). Se abre con doble clic en `index.html`, sin servidor ni instalación.
2. **SRS v2.0 (versión final):** en esta carpeta, en cuatro formatos:
   - `SRS-SkyConnect-Tienda-Online.pdf`: formato recomendado para subir.
   - `SRS-SkyConnect-Tienda-Online.docx`: copia editable.
   - `SRS-SkyConnect-Tienda-Online.md` y `.html`: fuentes.

   Los archivos `SRS-SkyConnect-Tienda-Online-Entrega-09-12-2026-v2.0.*` tienen el mismo contenido con la versión en el nombre. Los `v1.9` quedan como historial.

Repositorio: https://github.com/Ciendeldev/skyconnect-tienda-online
Sitio publicado (opcional): https://skyconnect-tienda-online-snowy.vercel.app/

## Qué explica el SRS v2.0

- Propósito, alcance, definiciones y referencias, incluido el enunciado del examen final.
- Descripción general, con **tecnologías utilizadas** (HTML5, CSS3, JavaScript vanilla, JSON, SVG y servicios complementarios), **estructura del proyecto**, **funcionamiento de la página** paso a paso y **modelo de datos** del catálogo.
- Interfaces, reglas de negocio y requisitos funcionales (RF-01 a RF-27) y no funcionales (RNF-01 a RNF-16).
- Casos de uso, protocolo de pruebas y resultados del 9/12/2026 en la carpeta local y en Vercel: 14 casos de aceptación, todos los requerimientos del enunciado, y pruebas de estrés, corrupción, fuerza bruta y seguridad.
- Criterios de aceptación, trazabilidad y apéndices con el catálogo completo de 34 productos.

## Material de apoyo

- `Registro-de-pruebas-examen-final-09-12-2026.md`: evidencia detallada de todas las pruebas del 9/12/2026, local y Vercel.
- `pruebas/examen-final.mjs` y `pruebas/estres-seguridad.mjs`: pruebas automatizadas reproducibles (`npm install` y `node examen-final.mjs` dentro de `pruebas/`); `pruebas/evidencias/` tiene las capturas.
- `fuentes-imagenes.md` y `fuentes-precios-CDE.md`: procedencia y límites de las fotos y los precios de referencia.
- `Registro-de-pruebas-de-aceptacion-08-12-2026.md` e `Informe-tecnico-y-evidencias-SkyConnect-09-12-2026-v1.0.pdf`: pruebas e informe de la versión anterior de la landing (SRS v1.9), antes de adaptarla al examen final.
- `pruebas/aceptacion.mjs`: script de esas pruebas anteriores.
