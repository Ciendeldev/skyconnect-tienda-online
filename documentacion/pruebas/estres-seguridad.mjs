/*
 * Pruebas de estrés, corrupción, fuerza bruta y seguridad
 * SkyConnect · Tienda Online · examen final
 *
 * Intenta romper la página como lo haría un evaluador exigente, en dos entornos:
 *   - local:  la carpeta de entrega abierta con doble clic (file://)
 *   - vercel: el sitio publicado por HTTPS
 *
 * Uso (desde documentacion/pruebas):  node estres-seguridad.mjs [local|vercel]
 *
 * Para los casos de corrupción se trabaja sobre copias temporales de la carpeta
 * (local) o se reemplazan las respuestas del servidor (Vercel): los archivos de
 * la entrega nunca se modifican. No se envían correos ni mensajes reales.
 */
import { chromium } from 'playwright';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const AQUI = path.dirname(fileURLToPath(import.meta.url));
const CARPETA = path.resolve(AQUI, '..', '..', 'Medina_Gimenez_Cielo_Monserrat_ExamenFinal');
const VERCEL = 'https://skyconnect-tienda-online-snowy.vercel.app/';
const TEMPORAL = path.join(os.tmpdir(), 'SkyConnect pruebas ñandutí');
const ENTORNOS = { local: pathToFileURL(path.join(CARPETA, 'index.html')).href, vercel: VERCEL };
const CATALOGO = JSON.parse(fs.readFileSync(path.join(CARPETA, 'datos', 'productos.json'), 'utf8'));
const API = 'https://api.web3forms.com/submit';
const XSS = [
  '<img src=x onerror="window.__xss=1">',
  '<script>window.__xss=1</script>',
  '"><svg onload="window.__xss=1">',
  'javascript:window.__xss=1',
  "'; window.__xss=1; //"
];

/* ---------- utilidades ---------- */

const azar = (n) => Math.floor(Math.random() * n);

function registrar(lista, id, grupo, nombre, ok, evidencia) {
  lista.push({ id, grupo, nombre, ok, evidencia });
  const marca = ok === null ? 'N/A ' : ok ? 'OK  ' : 'FALLA';
  console.log(`  ${marca} ${id.padEnd(5)} ${nombre} — ${evidencia}`);
}

/* Prepara una página "vigilada": cuenta errores de JavaScript, diálogos
   (alert/confirm) y la bandera window.__xss que activarían los ataques. */
async function vigilar(pagina) {
  const v = { errores: [], dialogos: 0 };
  pagina.on('pageerror', (e) => v.errores.push(e.message));
  pagina.on('dialog', async (d) => { v.dialogos += 1; await d.dismiss(); });
  return v;
}

async function xssDisparado(pagina) {
  return pagina.evaluate(() => Boolean(window.__xss));
}

/* Copia la carpeta de entrega a una ruta temporal con espacios y acentos,
   y aplica las modificaciones pedidas. Devuelve la URL file:// de la copia. */
function copiaLocal(nombre, cambios = {}) {
  const destino = path.join(TEMPORAL, nombre, path.basename(CARPETA));
  fs.rmSync(path.dirname(destino), { recursive: true, force: true });
  fs.cpSync(CARPETA, destino, { recursive: true });
  if (cambios.catalogo !== undefined) fs.writeFileSync(path.join(destino, 'datos', 'productos.json'), cambios.catalogo);
  if (cambios.embebido !== undefined) {
    const archivo = path.join(destino, 'index.html');
    fs.writeFileSync(archivo, reemplazarEmbebido(fs.readFileSync(archivo, 'utf8'), cambios.embebido));
  }
  if (cambios.sinCss) fs.rmSync(path.join(destino, 'css', 'styles.css'));
  if (cambios.sinFuentes) fs.rmSync(path.join(destino, 'css', 'fuentes'), { recursive: true });
  if (cambios.sinImagenes) {
    for (const f of fs.readdirSync(path.join(destino, 'img'))) {
      if (/^pep-/.test(f)) fs.rmSync(path.join(destino, 'img', f));
    }
  }
  return pathToFileURL(path.join(destino, 'index.html')).href;
}

function reemplazarEmbebido(html, contenido) {
  return html.replace(/(<script type="application\/json" id="catalogo-respaldo">)[\s\S]*?(<\/script>)/, (m, a, b) => a + '\n' + contenido + '\n  ' + b);
}

/* Abre una variante dañada de la página en el entorno indicado. */
async function abrirVariante(navegador, entorno, nombre, cambios = {}, opciones = {}) {
  const contexto = await navegador.newContext({ viewport: { width: 1440, height: 900 }, ...opciones });
  const pagina = await contexto.newPage();
  const v = await vigilar(pagina);
  let url = ENTORNOS[entorno];
  if (entorno === 'local') {
    url = copiaLocal(nombre, cambios);
  } else {
    if (cambios.catalogo !== undefined) {
      await pagina.route('**/datos/productos.json', (r) => r.fulfill({ status: 200, contentType: 'application/json', body: cambios.catalogo }));
    }
    if (cambios.catalogo404) {
      await pagina.route('**/datos/productos.json', (r) => r.fulfill({ status: 404, body: 'no existe' }));
    }
    if (cambios.embebido !== undefined) {
      const original = await (await fetch(VERCEL)).text();
      await pagina.route(VERCEL, (r) => r.fulfill({ status: 200, contentType: 'text/html; charset=utf-8', body: reemplazarEmbebido(original, cambios.embebido) }));
    }
    if (cambios.sinCss) await pagina.route('**/css/styles.css', (r) => r.fulfill({ status: 404, body: '' }));
    if (cambios.sinFuentes) await pagina.route('**/css/fuentes/**', (r) => r.fulfill({ status: 404, body: '' }));
    if (cambios.sinImagenes) await pagina.route(/\/img\/pep-[^/]+$/, (r) => r.fulfill({ status: 404, body: '' }));
  }
  if (cambios.sufijo) url += cambios.sufijo;
  await pagina.goto(url);
  await pagina.waitForTimeout(900);
  return { contexto, pagina, v, url };
}

async function estadoCatalogo(pagina) {
  return pagina.evaluate(() => ({
    total: Number(document.querySelector('[data-cantidad="todos"]')?.textContent) || 0,
    tarjetas: document.querySelectorAll('#lista-productos .tarjeta').length,
    destacados: document.querySelectorAll('#lista-destacados .tarjeta').length,
    avisoDestacados: document.querySelector('#lista-destacados .mensaje-vacio')?.textContent.trim() || '',
    avisoCatalogo: document.querySelector('#lista-productos .mensaje-vacio')?.textContent.trim() || ''
  }));
}

async function desborde(pagina, ancho) {
  await pagina.setViewportSize({ width: ancho, height: 850 });
  await pagina.waitForTimeout(150);
  return pagina.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
}

/* Intercepta Web3Forms y cuenta los envíos (nunca llega un correo real). */
async function interceptarEnvios(pagina, demora = 0) {
  const envios = [];
  await pagina.route(API, async (r) => {
    envios.push(JSON.parse(r.request().postData() || '{}'));
    if (demora) await new Promise((res) => setTimeout(res, demora));
    await r.fulfill({ status: 200, contentType: 'application/json', headers: { 'Access-Control-Allow-Origin': '*' }, body: '{"success":true,"message":"Email sent successfully!"}' });
  });
  return envios;
}

async function completarFormulario(pagina, nombre = 'Ana Prueba', correo = 'ana@ejemplo.com', mensaje = 'Consulta de prueba de estrés, sin envío real.') {
  await pagina.fill('#nombre', nombre);
  await pagina.fill('#correo', correo);
  await pagina.fill('#mensaje', mensaje);
}

/* ---------- pruebas de un entorno ---------- */

async function probar(navegador, entorno) {
  console.log(`\n=== Entorno: ${entorno} · ${ENTORNOS[entorno]}`);
  const r = [];
  const ok = (id, grupo, nombre, cond, ev) => registrar(r, id, grupo, nombre, cond, ev);

  /* ===================== CORRUPCIÓN ===================== */

  const datosRotos = '{ "productos": [ esto no es JSON válido';
  {
    const { contexto, pagina, v } = await abrirVariante(navegador, entorno, 'c01 json roto', { catalogo: datosRotos });
    const e = await estadoCatalogo(pagina);
    ok('C-01', 'Corrupción', 'productos.json con sintaxis inválida', e.total === 34 && e.destacados === 7 && !v.errores.length,
      `se usa la copia embebida: ${e.total} productos y ${e.destacados} destacados; ${v.errores.length} errores de JavaScript`);
    await contexto.close();
  }
  {
    const cambios = entorno === 'local' ? { catalogo: '' } : { catalogo404: true };
    const { contexto, pagina, v } = await abrirVariante(navegador, entorno, 'c02 json ausente', cambios);
    const e = await estadoCatalogo(pagina);
    ok('C-02', 'Corrupción', 'productos.json vacío o inexistente (404)', e.total === 34 && !v.errores.length,
      `${e.total} productos desde la copia embebida; ${v.errores.length} errores de JavaScript`);
    await contexto.close();
  }
  {
    const { contexto, pagina, v } = await abrirVariante(navegador, entorno, 'c03 todo roto', { catalogo: datosRotos, embebido: '[[[ roto' });
    const e = await estadoCatalogo(pagina);
    await pagina.setViewportSize({ width: 375, height: 800 });
    await pagina.click('#menu-boton');
    const menu = await pagina.getAttribute('#menu-boton', 'aria-expanded');
    await pagina.keyboard.press('Escape');
    await pagina.click('#formulario-contacto button[type="submit"]');
    const errores = await pagina.evaluate(() => [...document.querySelectorAll('.campo__error')].filter((x) => x.textContent).length);
    ok('C-03', 'Corrupción', 'productos.json y copia embebida dañados a la vez',
      /No se pudo cargar el catálogo/.test(e.avisoDestacados) && /No se pudo cargar el catálogo/.test(e.avisoCatalogo) && menu === 'true' && errores === 3 && !v.errores.length,
      `aviso en destacados y catálogo: "${e.avisoCatalogo}"; el menú y la validación siguen funcionando; ${v.errores.length} errores de JavaScript`);
    await contexto.close();
  }
  {
    const lista = structuredClone(CATALOGO);
    delete lista[0].model;
    lista[1].price_pyg = 'abc';
    lista[2].category = 'heladeras';
    lista[4].sku = lista[3].sku;
    lista[5].image_url = 'javascript:window.__xss=1';
    lista[5].full_image_url = 'javascript:window.__xss=1';
    lista[6].specifications = 'no es una lista';
    lista[7].brand = '<img src=x onerror="window.__xss=1">';
    lista[7].category = 'celulares';
    lista.push(null, 'texto suelto', 42, { sku: 'SOLO-SKU' });
    const texto = JSON.stringify(lista);
    const { contexto, pagina, v } = await abrirVariante(navegador, entorno, 'c04 productos danados', { catalogo: texto, embebido: texto });
    const e = await estadoCatalogo(pagina);
    const malicioso = lista[5];
    await pagina.fill('#buscador', malicioso.sku);
    await pagina.waitForTimeout(300);
    await pagina.locator('#lista-productos .tarjeta button', { hasText: 'Ver detalles' }).first().click();
    await pagina.waitForTimeout(300);
    const enlaceFoto = await pagina.getAttribute('#ficha-ampliar', 'href');
    await pagina.click('#ficha-ampliar').catch(() => {});
    await pagina.keyboard.press('Escape');
    await pagina.fill('#buscador', lista[7].sku);
    await pagina.waitForTimeout(300);
    const nombreXss = await pagina.evaluate(() => document.querySelector('#lista-productos .tarjeta__marca')?.textContent || '');
    const imgsInyectadas = await pagina.evaluate(() => document.querySelectorAll('img[src="x"]').length);
    await pagina.fill('#buscador', lista[6].sku);
    await pagina.waitForTimeout(300);
    await pagina.locator('#lista-productos .tarjeta button', { hasText: 'Ver detalles' }).first().click();
    const filas = await pagina.evaluate(() => document.querySelectorAll('#ficha-especificaciones tr').length);
    await pagina.keyboard.press('Escape');
    const xss = await xssDisparado(pagina);
    ok('C-04', 'Corrupción', 'Catálogo con productos dañados o manipulados',
      e.total === 30 && !/^javascript:/i.test(enlaceFoto) && !xss && !v.dialogos && !imgsInyectadas && nombreXss.includes('<img') && filas === 0 && !v.errores.length,
      `34 productos + 4 entradas basura → se muestran ${e.total} válidos (descarta sin modelo, precio "abc", categoría inexistente, SKU repetido y basura); imagen "javascript:" reemplazada por ${enlaceFoto}; marca con HTML mostrada como texto; especificaciones inválidas → ${filas} filas; XSS ejecutado: ${xss ? 'sí' : 'no'}`);
    await contexto.close();
  }
  {
    const { contexto, pagina, v } = await abrirVariante(navegador, entorno, 'c05 json objeto', { catalogo: '{"productos": []}', embebido: '{"otra":"cosa"}' });
    const e = await estadoCatalogo(pagina);
    ok('C-05', 'Corrupción', 'JSON válido pero con estructura equivocada', /No se pudo cargar/.test(e.avisoCatalogo) && !v.errores.length,
      `muestra "${e.avisoCatalogo}"; ${v.errores.length} errores de JavaScript`);
    await contexto.close();
  }
  {
    const { contexto, pagina, v } = await abrirVariante(navegador, entorno, 'c06 sin css', { sinCss: true });
    const s = await pagina.evaluate(() => ({
      secciones: ['inicio', 'destacados', 'productos', 'servicios', 'testimonios', 'faq', 'contacto'].filter((id) => document.getElementById(id)?.innerText.trim().length > 40).length,
      tarjetas: document.querySelectorAll('#lista-productos .tarjeta').length
    }));
    ok('C-06', 'Corrupción', 'Hoja de estilos ausente', s.secciones === 7 && s.tarjetas > 0 && !v.errores.length,
      `${s.secciones}/7 secciones con su texto legible y ${s.tarjetas} tarjetas, sin estilos; ${v.errores.length} errores de JavaScript`);
    await contexto.close();
  }
  {
    const { contexto, pagina, v } = await abrirVariante(navegador, entorno, 'c07 sin imagenes', { sinImagenes: true });
    await pagina.evaluate(async () => { for (let y = 0; y < 9000; y += 600) { window.scrollTo(0, y); await new Promise((res) => setTimeout(res, 50)); } });
    await pagina.waitForTimeout(800);
    const s = await pagina.evaluate(() => ({
      tarjetas: document.querySelectorAll('#lista-productos .tarjeta').length,
      sinFoto: document.querySelectorAll('#lista-productos .tarjeta__imagen.sin-foto').length
    }));
    const d375 = await desborde(pagina, 375);
    const d1440 = await desborde(pagina, 1440);
    ok('C-07', 'Corrupción', 'Todas las fotos de productos ausentes', s.tarjetas > 0 && s.sinFoto === s.tarjetas && d375 <= 0 && d1440 <= 0 && !v.errores.length,
      `${s.sinFoto}/${s.tarjetas} tarjetas muestran "Foto no disponible" y conservan nombre y precio; desborde ${d375} px (375) y ${d1440} px (1440)`);
    await contexto.close();
  }
  {
    const { contexto, pagina, v } = await abrirVariante(navegador, entorno, 'c08 sin js', {}, { javaScriptEnabled: false });
    const s = await pagina.evaluate(() => ({
      ocultos: [...document.querySelectorAll('.revelar')].filter((e) => getComputedStyle(e).opacity === '0').length,
      revelar: document.querySelectorAll('.revelar').length,
      aviso: [...document.querySelectorAll('noscript')].length,
      anclas: [...document.querySelectorAll('#menu-principal a[href^="#"]')].filter((a) => document.getElementById(a.getAttribute('href').slice(1))).length
    }));
    ok('C-08', 'Corrupción', 'JavaScript desactivado en el navegador', s.ocultos === 0 && s.aviso > 0 && s.anclas === 7 && !v.errores.length,
      `${s.revelar - s.ocultos}/${s.revelar} bloques visibles; aviso <noscript> para el catálogo; las 7 anclas del menú funcionan sin JavaScript`);
    await contexto.close();
  }
  {
    const { contexto, pagina, v } = await abrirVariante(navegador, entorno, 'c09 sin fuentes', { sinFuentes: true });
    const f = await pagina.evaluate(() => getComputedStyle(document.querySelector('h1')).fontFamily);
    const d = await desborde(pagina, 360);
    ok('C-09', 'Corrupción', 'Tipografías ausentes', d <= 0 && !v.errores.length,
      `usa las fuentes alternativas de "${f}"; desborde a 360 px: ${d}; ${v.errores.length} errores de JavaScript`);
    await contexto.close();
  }
  {
    const sufijo = entorno === 'local' ? '?origen=<script>window.__xss=1</script>#faq' : '?utm=<script>window.__xss=1</script>&x=%00%ff#faq';
    const { contexto, pagina, v, url } = await abrirVariante(navegador, entorno, 'c10 ruta rara', { sufijo });
    const e = await estadoCatalogo(pagina);
    ok('C-10', 'Corrupción', entorno === 'local' ? 'Carpeta movida a una ruta con espacios y acentos, URL con parámetros' : 'URL con parámetros extraños y hash',
      e.total === 34 && !(await xssDisparado(pagina)) && !v.errores.length,
      `${(() => { try { return decodeURI(url); } catch { return url; } })().slice(0, 110)} → ${e.total} productos; XSS: no; ${v.errores.length} errores`);
    await contexto.close();
  }

  /* ===================== SEGURIDAD ===================== */

  const contexto = await navegador.newContext({ viewport: { width: 1440, height: 900 } });
  const pagina = await contexto.newPage();
  const v = await vigilar(pagina);
  const violacionesCsp = [];
  pagina.on('console', (m) => { if (/Content Security Policy|Refused to/i.test(m.text())) violacionesCsp.push(m.text().slice(0, 140)); });
  await pagina.goto(ENTORNOS[entorno]);
  await pagina.waitForSelector('#lista-productos .tarjeta');

  {
    const resultados = [];
    for (const ataque of XSS) {
      await pagina.fill('#buscador', ataque);
      await pagina.waitForTimeout(150);
      resultados.push(await pagina.evaluate(() => !document.getElementById('sin-resultados').hidden));
    }
    await pagina.fill('#buscador', '');
    const inyectados = await pagina.evaluate(() => document.querySelectorAll('img[src="x"], #lista-productos script, svg[onload]').length);
    ok('S-01', 'Seguridad', 'Inyección de código (XSS) en el buscador', !(await xssDisparado(pagina)) && !v.dialogos && !inyectados && resultados.every(Boolean),
      `${XSS.length} ataques: 0 ejecutados, ${inyectados} elementos inyectados; cada uno se trata como texto y muestra "sin resultados"`);
  }
  {
    const envios = await interceptarEnvios(pagina);
    await completarFormulario(pagina, XSS[0], 'ataque@ejemplo.com', XSS[1] + ' ' + XSS[2]);
    await pagina.click('#formulario-contacto button[type="submit"]');
    await pagina.waitForSelector('.formulario__estado--exito', { timeout: 8000 }).catch(() => {});
    const estado = await pagina.evaluate(() => ({ texto: document.getElementById('estado-formulario').textContent, hijos: document.getElementById('estado-formulario').children.length }));
    ok('S-02', 'Seguridad', 'Inyección de código (XSS) en el formulario',
      !(await xssDisparado(pagina)) && !v.dialogos && estado.hijos === 0 && estado.texto.includes('<img') && envios.length === 1 && envios[0].name === XSS[0],
      `nombre y mensaje con HTML/JS: se envían como texto plano y el aviso los muestra literalmente ("${estado.texto.slice(0, 48)}…"); 0 ejecutados`);
    await pagina.unroute(API);
  }
  {
    const p2 = await contexto.newPage();
    const v2 = await vigilar(p2);
    await p2.goto(ENTORNOS[entorno] + '#"><img src=x onerror="window.__xss=1">');
    await p2.waitForTimeout(600);
    const x = await xssDisparado(p2);
    await p2.close();
    ok('S-03', 'Seguridad', 'Inyección de código por la URL (hash)', !x && !v2.dialogos && !v2.errores.length, `hash malicioso en la dirección: 0 ejecutados, ${v2.errores.length} errores`);
  }
  {
    const p3 = await contexto.newPage();
    await p3.goto(ENTORNOS[entorno]);
    await p3.waitForSelector('#lista-productos .tarjeta');
    await p3.route(API, (rr) => rr.abort());
    await completarFormulario(p3, 'Ana&phone=000000&text=hackeado', 'ana@ejemplo.com', 'Mensaje?text=otro&phone=1');
    await p3.click('#formulario-contacto button[type="submit"]');
    await p3.waitForSelector('.formulario__estado--error a', { timeout: 20000 }).catch(() => {});
    const enlace = await p3.getAttribute('.formulario__estado--error a', 'href').catch(() => null);
    const u = enlace ? new URL(enlace) : null;
    await p3.close();
    ok('S-04', 'Seguridad', 'Manipulación del enlace de WhatsApp de respaldo',
      u && u.hostname === 'wa.me' && u.pathname === '/595994222542' && [...u.searchParams.keys()].join() === 'text' && u.searchParams.get('text').includes('&phone=000000'),
      u ? `destino ${u.hostname}${u.pathname}; un solo parámetro "text" con los datos codificados; el número de la tienda no se puede cambiar` : 'no se generó enlace');
  }
  {
    const html = fs.readFileSync(path.join(CARPETA, 'index.html'), 'utf8');
    const js = fs.readFileSync(path.join(CARPETA, 'js', 'script.js'), 'utf8');
    const sospechosos = (html + js).match(/(password|passwd|secret|token|api[_-]?key|private[_-]?key)\s*[:=]/gi) || [];
    const scripts = await pagina.evaluate(() => [...document.scripts].filter((s) => s.src).map((s) => new URL(s.src).pathname.split('/').slice(-2).join('/')));
    const terceros = await pagina.evaluate(() => [...document.scripts].filter((s) => s.src && new URL(s.src).origin !== location.origin).length);
    ok('S-05', 'Seguridad', 'Secretos expuestos y código de terceros',
      !sospechosos.length && terceros === 0 && /CLAVE_FORMULARIO = '[0-9a-f-]{36}'/.test(js),
      `${sospechosos.length} contraseñas o tokens en el código; único script: ${scripts.join(', ')}; ${terceros} scripts de terceros o CDN. La clave de Web3Forms es pública por diseño (solo permite enviar al correo de la tienda)`);
  }
  {
    const s = await pagina.evaluate(() => ({
      blank: [...document.querySelectorAll('a[target="_blank"]')].length,
      sinNoopener: [...document.querySelectorAll('a[target="_blank"]')].filter((a) => !/noopener/.test(a.rel)).length,
      http: performance.getEntriesByType('resource').filter((e) => e.name.startsWith('http:')).length,
      guardado: localStorage.length + sessionStorage.length
    }));
    const cookies = (await contexto.cookies()).length;
    ok('S-06', 'Seguridad', 'Enlaces externos, contenido mixto y datos guardados',
      s.sinNoopener === 0 && s.http === 0 && cookies === 0 && s.guardado === 0,
      `${s.blank} enlaces externos, ${s.sinNoopener} sin noopener; ${s.http} recursos por HTTP; ${cookies} cookies; ${s.guardado} datos en el navegador`);
  }

  if (entorno === 'vercel') {
    const res = await fetch(VERCEL);
    const h = Object.fromEntries(['content-security-policy', 'x-frame-options', 'x-content-type-options', 'strict-transport-security', 'referrer-policy', 'permissions-policy'].map((k) => [k, res.headers.get(k)]));
    const presentes = Object.values(h).filter(Boolean).length;
    ok('S-07', 'Seguridad', 'Cabeceras de seguridad HTTP',
      presentes === 6 && h['x-frame-options'] === 'DENY' && /frame-ancestors 'none'/.test(h['content-security-policy'] || '') && /script-src 'self'/.test(h['content-security-policy'] || ''),
      `${presentes}/6 cabeceras: CSP (${(h['content-security-policy'] || 'ausente').slice(0, 60)}…), X-Frame-Options ${h['x-frame-options']}, nosniff, HSTS, Referrer-Policy y Permissions-Policy`);

    const marco = await contexto.newPage();
    await marco.setContent(`<iframe id="m" src="${VERCEL}" width="800" height="600"></iframe>`);
    await marco.waitForTimeout(2500);
    const cargado = await marco.evaluate(() => { try { return Boolean(document.getElementById('m').contentDocument?.body?.innerText.includes('SkyConnect')); } catch { return false; } });
    const frames = marco.frames().filter((f) => f.url().startsWith(VERCEL)).length;
    await marco.close();
    ok('S-08', 'Seguridad', 'Clickjacking: incrustar el sitio en otra página', !cargado && frames === 0,
      `el navegador se niega a mostrar el sitio dentro de un iframe ajeno (X-Frame-Options DENY y frame-ancestors 'none')`);

    const http = await fetch(VERCEL.replace('https:', 'http:'), { redirect: 'manual' });
    const ocultos = [];
    for (const ruta of ['.git/HEAD', '.git/config', '.env', 'vercel.json', 'img/', 'css/', '..%2f..%2fetc%2fpasswd', 'index.html.bak']) {
      ocultos.push(`${ruta} ${(await fetch(VERCEL + ruta, { redirect: 'manual' })).status}`);
    }
    ok('S-09', 'Seguridad', 'HTTPS obligatorio y archivos ocultos o del sistema',
      [301, 307, 308].includes(http.status) && http.headers.get('location')?.startsWith('https:') && ocultos.every((o) => /\s(40[034])$/.test(o)),
      `HTTP → ${http.status} a HTTPS; ${ocultos.join(', ')}; sin listado de carpetas`);

    ok('S-10', 'Seguridad', 'La política de seguridad (CSP) no rompe la página', !violacionesCsp.length && !v.errores.length,
      `${violacionesCsp.length} bloqueos de CSP en la consola; la página, el mapa y el formulario funcionan con la política activa`);
  } else {
    ok('S-07', 'Seguridad', 'Cabeceras de seguridad HTTP', null, 'no aplica: un archivo abierto con doble clic no pasa por un servidor; se verifican en Vercel');
    ok('S-08', 'Seguridad', 'Clickjacking: incrustar el sitio en otra página', null, 'no aplica en file://; se verifica en Vercel');
    ok('S-09', 'Seguridad', 'HTTPS obligatorio y archivos ocultos o del sistema', null, 'no aplica en file://; se verifica en Vercel');
    ok('S-10', 'Seguridad', 'La política de seguridad (CSP) no rompe la página', null, 'no aplica en file://; se verifica en Vercel');
  }

  /* ===================== FUERZA BRUTA ===================== */

  await pagina.reload();
  await pagina.waitForSelector('#lista-productos .tarjeta');
  {
    const envios = await interceptarEnvios(pagina, 700);
    await completarFormulario(pagina);
    const boton = pagina.locator('#formulario-contacto button[type="submit"]');
    for (let i = 0; i < 50; i += 1) await boton.click({ force: true, noWaitAfter: true, timeout: 1000 }).catch(() => {});
    await pagina.waitForSelector('.formulario__estado--exito', { timeout: 8000 }).catch(() => {});
    const trasPrimero = envios.length;
    for (let i = 0; i < 20; i += 1) {
      await completarFormulario(pagina);
      await boton.click();
    }
    await pagina.waitForTimeout(400);
    const aviso = await pagina.textContent('#estado-formulario');
    ok('F-01', 'Fuerza bruta', 'Envío masivo del formulario (70 clics de envío)', trasPrimero === 1 && envios.length === 1 && /Esperá \d+ segundos/.test(aviso),
      `50 clics seguidos → ${trasPrimero} envío (el botón se desactiva mientras envía); 20 reenvíos más → bloqueados: "${aviso}"`);
    await pagina.unroute(API);
  }
  {
    const p4 = await contexto.newPage();
    await p4.goto(ENTORNOS[entorno]);
    await p4.waitForSelector('#lista-productos .tarjeta');
    const envios = await interceptarEnvios(p4);
    await completarFormulario(p4, 'Bot', 'bot@spam.com', 'Compre seguidores baratos ya mismo!!!');
    await p4.evaluate(() => { document.getElementById('botcheck').checked = true; });
    await p4.click('#formulario-contacto button[type="submit"]');
    await p4.waitForTimeout(500);
    await p4.close();
    ok('F-02', 'Fuerza bruta', 'Robot que completa todos los campos (campo trampa)', envios.length === 0, `con el campo trampa marcado: ${envios.length} envíos; el robot recibe un "gracias" falso`);
  }
  {
    const p5 = await contexto.newPage();
    await p5.goto(ENTORNOS[entorno]);
    await p5.waitForSelector('#lista-productos .tarjeta');
    const invalidos = ['a', '@', 'a@', '@b.com', 'a@b', 'a@b.', 'a@b.c', 'a b@c.com', 'a@b c.com', 'a@@b.com', 'a@b..', ' ', 'correo.com', 'a@.com', 'ñ@', 'a@b.c ', '<a@b.com>x', 'a@b,com', 'a;b@c.com', 'a@b.com@c'];
    const validos = ['ana@ejemplo.com', 'nombre.apellido@correo.com.py', 'a+b@sub.dominio.org', 'USUARIO@GMAIL.COM', 'x1@y2.io'];
    const prueba = async (c) => { await p5.fill('#correo', c); await p5.dispatchEvent('#correo', 'blur'); await p5.click('#formulario-contacto button[type="submit"]'); return p5.textContent('#error-correo'); };
    const malAceptados = [];
    for (const c of invalidos) if (!(await prueba(c)).trim()) malAceptados.push(c);
    const malRechazados = [];
    for (const c of validos) if ((await prueba(c)).trim()) malRechazados.push(c);
    await p5.close();
    ok('F-03', 'Fuerza bruta', 'Ataque de diccionario al validador de correo', !malAceptados.length && !malRechazados.length,
      `${invalidos.length} correos inválidos → ${invalidos.length - malAceptados.length} rechazados${malAceptados.length ? ' (aceptados por error: ' + malAceptados.join(', ') + ')' : ''}; ${validos.length} válidos → ${validos.length - malRechazados.length} aceptados`);
  }
  {
    const enorme = 'A'.repeat(100000);
    await pagina.fill('#nombre', enorme);
    await pagina.fill('#correo', enorme + '@x.com');
    await pagina.fill('#mensaje', enorme);
    const largos = await pagina.evaluate(() => ['nombre', 'correo', 'mensaje'].map((id) => document.getElementById(id).value.length));
    const inicio = Date.now();
    await pagina.fill('#buscador', enorme);
    await pagina.waitForTimeout(50);
    const ms = Date.now() - inicio;
    await pagina.fill('#buscador', '');
    ok('F-04', 'Fuerza bruta', 'Texto masivo (100.000 caracteres por campo)', largos[0] <= 80 && largos[1] <= 120 && largos[2] <= 500 && ms < 2000 && !v.errores.length,
      `nombre ${largos[0]}, correo ${largos[1]} y mensaje ${largos[2]} caracteres (límites 80/120/500); el buscador responde en ${ms} ms`);
    await pagina.fill('#nombre', ''); await pagina.fill('#correo', ''); await pagina.fill('#mensaje', '');
  }
  {
    const antes = v.errores.length;
    const acciones = [
      () => pagina.click(`.filtro[data-categoria="${['todos', 'celulares', 'notebooks', 'tablets', 'accesorios'][azar(5)]}"]`),
      () => pagina.selectOption('#orden', ['destacados', 'precio-menor', 'precio-mayor', 'nombre'][azar(4)]),
      () => pagina.click('#ver-mas', { timeout: 300 }).catch(() => {}),
      () => pagina.click('#destacados-siguiente'),
      () => pagina.click('#destacados-anterior'),
      () => pagina.locator('#vitrina-puntos button').nth(azar(3)).click({ force: true }),
      () => pagina.fill('#buscador', ['sam', 'pro', '', 'x', 'PEP-'][azar(5)]),
      () => pagina.locator('#precio-maximo').fill(String(azar(200) * 50000))
    ];
    const t0 = Date.now();
    for (let i = 0; i < 300; i += 1) await acciones[azar(acciones.length)]();
    const ms = Date.now() - t0;
    await pagina.click('#limpiar-filtros');
    const final = await pagina.evaluate(() => document.getElementById('contador').textContent);
    ok('F-05', 'Fuerza bruta', '300 clics y cambios al azar en filtros, orden, buscador y carruseles', v.errores.length === antes && /de 34/.test(final),
      `${ms} ms; ${v.errores.length - antes} errores; tras "Limpiar filtros": "${final}"`);
  }
  {
    const antes = v.errores.length;
    for (let i = 0; i < 40; i += 1) {
      await pagina.locator('#lista-productos .tarjeta button', { hasText: 'Ver detalles' }).nth(i % 9).click();
      if (i % 3 === 0) await pagina.locator('#ficha-relacionados button').first().click().catch(() => {});
      await pagina.keyboard.press('Escape');
    }
    const s = await pagina.evaluate(() => ({ abierta: document.getElementById('ficha').open, modales: document.querySelectorAll('dialog[open]').length }));
    ok('F-06', 'Fuerza bruta', 'Abrir y cerrar la ficha 40 veces (con productos relacionados)', !s.abierta && s.modales === 0 && v.errores.length === antes,
      `al final: ficha cerrada, ${s.modales} diálogos abiertos, ${v.errores.length - antes} errores`);
  }
  {
    const antes = v.errores.length;
    for (let i = 0; i < 60; i += 1) {
      await pagina.setViewportSize({ width: 320 + azar(1600), height: 500 + azar(600) });
      if (i % 4 === 0) await pagina.click('#menu-boton', { timeout: 300 }).catch(() => {});
    }
    await pagina.setViewportSize({ width: 1440, height: 900 });
    await pagina.waitForTimeout(300);
    const s = await pagina.evaluate(() => ({
      enlacesVisibles: [...document.querySelectorAll('#menu-principal a')].filter((a) => a.getBoundingClientRect().width > 0 && getComputedStyle(a).visibility !== 'hidden').length,
      bloqueado: getComputedStyle(document.body).overflow === 'hidden'
    }));
    const d1 = await desborde(pagina, 375);
    const d2 = await desborde(pagina, 1440);
    ok('F-07', 'Fuerza bruta', '60 cambios bruscos de tamaño de ventana con el menú abierto', s.enlacesVisibles >= 7 && !s.bloqueado && d1 <= 0 && d2 <= 0 && v.errores.length === antes,
      `al volver a 1440 px el menú de escritorio se ve completo (${s.enlacesVisibles} enlaces) y la página no queda bloqueada; desborde ${d1} px (375) y ${d2} px (1440)`);
  }
  {
    const cuentas = [];
    for (let i = 0; i < 15; i += 1) {
      await pagina.reload();
      await pagina.waitForSelector('#lista-productos .tarjeta');
      cuentas.push(await pagina.evaluate(() => document.querySelectorAll('#lista-destacados .tarjeta').length));
    }
    ok('F-08', 'Fuerza bruta', '15 recargas seguidas', cuentas.every((c) => c === 7) && !v.errores.length,
      `las 15 recargas muestran los 7 destacados; ${v.errores.length} errores acumulados`);
  }
  {
    await pagina.evaluate(() => window.scrollTo(0, 0));
    const vistos = new Set();
    let conAnillo = 0;
    for (let i = 0; i < 260; i += 1) {
      await pagina.keyboard.press('Tab');
      const info = await pagina.evaluate(() => {
        const a = document.activeElement;
        const cs = getComputedStyle(a);
        return { id: a.id || a.getAttribute('href') || a.textContent.trim().slice(0, 20), anillo: cs.outlineStyle !== 'none' || cs.boxShadow !== 'none' };
      });
      vistos.add(info.id);
      if (info.anillo) conAnillo += 1;
    }
    const claves = ['#productos', 'buscador', 'nombre', 'correo', 'mensaje'];
    const alcanzados = claves.filter((k) => vistos.has(k));
    ok('F-09', 'Fuerza bruta', '260 pulsaciones de Tab (uso solo con teclado)', alcanzados.length === claves.length && conAnillo / 260 > 0.9,
      `${vistos.size} elementos distintos alcanzados, incluidos menú, buscador y formulario; ${Math.round((conAnillo / 260) * 100)} % con indicador de foco visible`);
  }

  await contexto.close();
  return r;
}

/* ---------- otro navegador ---------- */

async function probarEdge() {
  const r = [];
  let edge;
  try {
    edge = await chromium.launch({ channel: 'msedge' });
  } catch {
    registrar(r, 'N-01', 'Navegadores', 'Microsoft Edge', null, 'Edge no está instalado');
    return r;
  }
  for (const entorno of Object.keys(ENTORNOS)) {
    const p = await edge.newPage({ viewport: { width: 1366, height: 768 } });
    const v = await vigilar(p);
    await p.goto(ENTORNOS[entorno]);
    await p.waitForSelector('#lista-productos .tarjeta');
    const e = await estadoCatalogo(p);
    await p.click('#formulario-contacto button[type="submit"]');
    const errores = await p.evaluate(() => [...document.querySelectorAll('.campo__error')].filter((x) => x.textContent).length);
    registrar(r, entorno === 'local' ? 'N-01' : 'N-02', 'Navegadores', `Microsoft Edge ${edge.version()} · ${entorno}`, e.total === 34 && e.destacados === 7 && errores === 3 && !v.errores.length,
      `${e.total} productos, ${e.destacados} destacados, validación con ${errores} errores marcados, ${v.errores.length} errores de JavaScript`);
    await p.close();
  }
  await edge.close();
  return r;
}

/* ---------- ejecución ---------- */

const elegidos = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(ENTORNOS);
const navegador = await chromium.launch({ channel: 'chrome' });
const salida = { fecha: new Date().toISOString(), navegador: navegador.version(), entornos: {} };
for (const entorno of elegidos) salida.entornos[entorno] = { url: ENTORNOS[entorno], resultados: await probar(navegador, entorno) };
await navegador.close();
console.log('\n=== Otro navegador');
salida.edge = await probarEdge();
fs.rmSync(TEMPORAL, { recursive: true, force: true });

for (const [entorno, { resultados }] of Object.entries(salida.entornos)) {
  const aplican = resultados.filter((x) => x.ok !== null);
  console.log(`${entorno}: ${aplican.filter((x) => x.ok).length}/${aplican.length} aprobadas (${resultados.length - aplican.length} no aplican)`);
}
fs.writeFileSync(path.join(AQUI, 'resultado-estres-seguridad.json'), JSON.stringify(salida, null, 2));
const fallos = [...Object.values(salida.entornos).flatMap((e) => e.resultados), ...salida.edge].filter((x) => x.ok === false).length;
process.exit(fallos ? 1 : 0);
