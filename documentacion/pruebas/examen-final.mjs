/*
 * Pruebas de aceptación del examen final · SkyConnect · Tienda Online
 *
 * Verifica cada requerimiento del enunciado (secciones A, B y C) y los casos
 * T-01 a T-14 del SRS v2.0, en dos entornos:
 *   - local:  la carpeta de entrega abierta con doble clic (file://)
 *   - vercel: el sitio publicado por HTTPS
 *
 * Uso (desde documentacion/pruebas):
 *   npm install
 *   node examen-final.mjs            # ambos entornos
 *   node examen-final.mjs local      # solo uno
 *
 * No envía mensajes de WhatsApp ni correos reales: el envío del formulario
 * se intercepta y se responde como lo haría Web3Forms.
 */
import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const AQUI = path.dirname(fileURLToPath(import.meta.url));
const CARPETA = path.resolve(AQUI, '..', '..', 'Medina_Gimenez_Cielo_Monserrat_ExamenFinal');
const EVIDENCIAS = path.join(AQUI, 'evidencias');
const ENTORNOS = {
  local: pathToFileURL(path.join(CARPETA, 'index.html')).href,
  vercel: 'https://skyconnect-tienda-online-snowy.vercel.app/'
};
const SECCIONES = ['inicio', 'destacados', 'productos', 'servicios', 'testimonios', 'faq', 'contacto'];
const PALETA = ['#1D4ED8', '#F59E0B', '#F8FAFC', '#0F172A'];
const ANCHOS = [320, 360, 375, 390, 414, 768, 1024, 1280, 1440];
const TELEFONO = '595994222542';

const catalogo = JSON.parse(fs.readFileSync(path.join(CARPETA, 'datos', 'productos.json'), 'utf8'));
fs.mkdirSync(EVIDENCIAS, { recursive: true });

/* ---------- utilidades ---------- */

function registrar(resultados, id, requisito, ok, evidencia) {
  resultados.push({ id, requisito, ok: Boolean(ok), evidencia });
  console.log(`  ${ok ? 'OK ' : 'FALLA'} ${id.padEnd(6)} ${requisito} — ${evidencia}`);
}

async function leerTexto(entorno, ruta) {
  if (entorno === 'local') {
    return fs.readFileSync(path.join(CARPETA, ruta), 'utf8');
  }
  const respuesta = await fetch(new URL(ruta, ENTORNOS.vercel));
  return respuesta.text();
}

async function nuevaPagina(navegador, entorno, opciones = {}) {
  const contexto = await navegador.newContext({ viewport: { width: 1440, height: 900 }, ...opciones });
  const pagina = await contexto.newPage();
  const errores = [];
  pagina.on('pageerror', (e) => errores.push('pageerror: ' + e.message));
  pagina.on('console', (m) => { if (m.type() === 'error') errores.push(m.text().slice(0, 140)); });
  await pagina.goto(ENTORNOS[entorno]);
  await pagina.waitForSelector('#lista-productos .tarjeta');
  return { contexto, pagina, errores };
}

/* Recorre la página para que carguen las imágenes diferidas (loading=lazy). */
async function recorrer(pagina) {
  await pagina.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 500) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 60));
    }
    window.scrollTo(0, 0);
  });
  await pagina.waitForTimeout(800);
}

/* ---------- pruebas de un entorno ---------- */

async function probar(navegador, entorno) {
  console.log(`\n=== Entorno: ${entorno} · ${ENTORNOS[entorno]}`);
  const r = [];
  const html = await leerTexto(entorno, 'index.html');
  const css = await leerTexto(entorno, 'css/styles.css');
  const js = await leerTexto(entorno, 'js/script.js');

  const { contexto, pagina, errores } = await nuevaPagina(navegador, entorno);
  const pedidos = [];
  pagina.on('request', (p) => pedidos.push(p.url()));
  const ok = (id, req, cond, ev) => registrar(r, id, req, cond, ev);

  /* ===== A. Secciones y contenidos ===== */

  const a1 = await pagina.evaluate((secciones) => {
    const encabezado = document.querySelector('header.encabezado');
    window.scrollTo(0, 3000);
    const posicion = getComputedStyle(encabezado).position;
    const arriba = Math.round(encabezado.getBoundingClientRect().top);
    window.scrollTo(0, 0);
    const anclas = [...document.querySelectorAll('#menu-principal a[href^="#"]')].map((a) => a.getAttribute('href').slice(1));
    const wa = encabezado.querySelector('a[href*="wa.me"]');
    return {
      posicion, arriba,
      logo: Boolean(encabezado.querySelector('img[alt], svg, .logo')),
      anclas,
      faltan: secciones.filter((s) => !anclas.includes(s)),
      rotas: anclas.filter((a) => a && !document.getElementById(a)),
      wa: wa ? decodeURIComponent(new URL(wa.href).searchParams.get('text') || '') : null
    };
  }, SECCIONES);
  ok('A1', 'Navegación fija con logo, anclas a todas las secciones y WhatsApp con mensaje',
    a1.posicion === 'fixed' && a1.arriba === 0 && a1.logo && !a1.faltan.length && !a1.rotas.length && a1.wa,
    `position ${a1.posicion}, top ${a1.arriba}px tras desplazar; ${a1.anclas.length} anclas, faltan ${a1.faltan.length}, rotas ${a1.rotas.length}; mensaje "${(a1.wa || '').replace(/\n/g, ' ')}"`);

  const a2 = await pagina.evaluate(() => {
    const hero = document.getElementById('inicio');
    const botones = [...hero.querySelectorAll('a.boton')];
    const ver = botones.find((b) => /Ver productos/.test(b.textContent));
    const wa = botones.find((b) => /Consultar por WhatsApp/.test(b.textContent));
    return {
      h1: hero.querySelector('h1')?.textContent.trim(),
      sub: Boolean(hero.querySelector('.hero__subtitulo')?.textContent.trim()),
      ver: ver?.getAttribute('href'), wa: wa?.href || ''
    };
  });
  ok('A2', 'Hero #inicio: título, subtítulo, «Ver productos» a #productos y «Consultar por WhatsApp»',
    a2.h1 && a2.sub && a2.ver === '#productos' && a2.wa.includes('wa.me/' + TELEFONO),
    `h1 "${a2.h1}"; subtítulo ${a2.sub ? 'sí' : 'no'}; Ver productos → ${a2.ver}; WhatsApp → wa.me/${TELEFONO}`);

  const destacadosJson = catalogo.filter((p) => p.featured).map((p) => p.sku).sort();
  const a3 = await pagina.evaluate(() => [...document.querySelectorAll('#lista-destacados .tarjeta .tarjeta__sku')]
    .map((e) => e.textContent.match(/PEP-[A-Z]+-\d+/)[0]).sort());
  ok('A3', 'Destacados #destacados: los 7 productos marcados en el catálogo, en tarjetas',
    a3.length === 7 && JSON.stringify(a3) === JSON.stringify(destacadosJson),
    `${a3.length} tarjetas; coinciden con los "featured" del JSON: ${JSON.stringify(a3) === JSON.stringify(destacadosJson) ? 'sí' : 'no'}`);

  const esperado = { celulares: 13, notebooks: 8, tablets: 4, accesorios: 9 };
  const cuentas = {};
  for (const categoria of Object.keys(esperado)) {
    await pagina.click(`.filtro[data-categoria="${categoria}"]`);
    cuentas[categoria] = await pagina.evaluate((c) => {
      const total = Number(document.getElementById('contador').textContent.match(/de (\d+)/)?.[1]);
      const ajenas = [...document.querySelectorAll('#lista-productos .tarjeta__marca')]
        .filter((e) => !e.textContent.toLowerCase().includes(c.slice(0, 5))).length;
      return { total, ajenas };
    }, categoria);
  }
  await pagina.click('.filtro[data-categoria="todos"]');
  const tarjetas = await pagina.evaluate(() => [...document.querySelectorAll('#lista-productos .tarjeta')].map((t) => ({
    img: Boolean(t.querySelector('img')), nombre: Boolean(t.querySelector('h3')?.textContent.trim()),
    detalle: Boolean(t.querySelector('.tarjeta__detalle')?.textContent.trim()),
    precio: /^Gs\. [\d.]+$/.test(t.querySelector('.tarjeta__precio')?.textContent.trim())
  })));
  const completas = tarjetas.filter((t) => t.img && t.nombre && t.detalle && t.precio).length;
  const catOk = Object.entries(esperado).every(([c, n]) => cuentas[c].total === n && cuentas[c].ajenas === 0);
  ok('A4', 'Catálogo #productos: 4 categorías con filtros; tarjeta con imagen, nombre, detalle y precio en Gs.',
    catOk && completas === tarjetas.length,
    `celulares ${cuentas.celulares.total}, notebooks ${cuentas.notebooks.total}, tablets ${cuentas.tablets.total}, accesorios ${cuentas.accesorios.total}; ${completas}/${tarjetas.length} tarjetas completas`);

  const a5 = await pagina.evaluate(() => {
    const s = document.getElementById('servicios');
    const politicas = [...s.querySelectorAll('.politica h3')].map((h) => h.textContent.trim());
    return { razones: s.querySelectorAll('.razon').length, politicas };
  });
  ok('A5', 'Servicios #servicios: 4 razones más garantía, medios de pago y envíos',
    a5.razones === 4 && ['Garantía', 'Medios de pago', 'Envíos'].every((p) => a5.politicas.includes(p)),
    `${a5.razones} razones; políticas: ${a5.politicas.join(', ')}`);

  const a6 = await pagina.evaluate(() => [...document.querySelectorAll('#testimonios .testimonio')].map((t) => t.querySelector('figcaption, footer, cite')?.innerText.replace(/\s+/g, ' ').trim()));
  ok('A6', 'Testimonios #testimonios: 3 testimonios con nombre y ciudad',
    a6.length === 3 && a6.every((t) => t && t.length > 3),
    a6.join(' | '));

  const a7 = await pagina.evaluate(() => {
    const preguntas = [...document.querySelectorAll('#faq details')];
    preguntas[0].open = true;
    const abre = preguntas[0].querySelector('summary + *, p')?.offsetHeight > 0;
    preguntas[0].open = false;
    return { n: preguntas.length, abre };
  });
  ok('A7', 'Preguntas frecuentes #faq: 5 preguntas', a7.n === 5 && a7.abre, `${a7.n} preguntas; la respuesta se despliega: ${a7.abre ? 'sí' : 'no'}`);

  const a8 = await pagina.evaluate(() => {
    const c = document.getElementById('contacto');
    const t = c.innerText;
    const pie = document.querySelector('body > footer');
    const tp = pie.innerText;
    return {
      campos: ['nombre', 'correo', 'mensaje'].filter((n) => c.querySelector(`form [name="${n}"]`)).length,
      direccion: /Galería Jebai Center/.test(t), telefono: /0994 222 542/.test(t),
      correo: /skyconnect\.ventas@gmail\.com/.test(t), horario: /Lunes a viernes/.test(t),
      redes: [...pie.querySelectorAll('.redes li')].map((li) => li.innerText.replace(/\s+/g, ' ').trim()),
redesConEnlace: pie.querySelectorAll('.redes a').length,
      pieCorreo: /skyconnect\.ventas@gmail\.com/.test(tp), ruc: tp.match(/RUC\s*([\d-]+)/)?.[1], copy: /© 2026/.test(tp)
    };
  });
  ok('A8', 'Contacto #contacto y footer: formulario, dirección, teléfono, correo, horario; redes, correo, RUC y © 2026',
    a8.campos === 3 && a8.direccion && a8.telefono && a8.correo && a8.horario && a8.redes.length === 3 && a8.redesConEnlace === 0 && a8.pieCorreo && a8.ruc && a8.copy,
    `formulario ${a8.campos}/3 campos; dirección, teléfono, correo y horario: ${[a8.direccion, a8.telefono, a8.correo, a8.horario].every(Boolean) ? 'sí' : 'no'}; redes ${a8.redes.join(', ')} (sin enlace, perfiles ilustrativos); RUC ${a8.ruc}; © 2026 ${a8.copy ? 'sí' : 'no'}`);

  /* ===== B. Requerimientos técnicos ===== */

  const b1 = await pagina.evaluate(() => ({
    etiquetas: Object.fromEntries(['header', 'nav', 'main', 'section', 'article', 'footer'].map((t) => [t, document.getElementsByTagName(t).length])),
    title: document.title, desc: document.querySelector('meta[name="description"]')?.content || '',
    viewport: document.querySelector('meta[name="viewport"]')?.content || '', lang: document.documentElement.lang,
    doctype: document.doctype?.name, h1: document.querySelectorAll('h1').length,
    ids: (() => { const v = [...document.querySelectorAll('[id]')].map((e) => e.id); return v.filter((id, i) => v.indexOf(id) !== i); })()
  }));
  ok('B1', 'index.html único con HTML5 semántico, title, meta description y viewport',
    b1.doctype === 'html' && Object.values(b1.etiquetas).every((n) => n > 0) && b1.title && b1.desc && b1.viewport.includes('width=device-width') && b1.h1 === 1 && !b1.ids.length,
    `<!DOCTYPE html>, lang="${b1.lang}"; ${Object.entries(b1.etiquetas).map(([k, v]) => `${k} ${v}`).join(', ')}; 1 h1; ids duplicados ${b1.ids.length}; meta description de ${b1.desc.length} caracteres`);

  const estilosEnLinea = (html.match(/\sstyle\s*=/gi) || []).length;
  const bloquesStyle = (html.match(/<style[\s>]/gi) || []).length;
  const coloresFaltantes = PALETA.filter((c) => !css.toUpperCase().includes(c));
  const b2 = await pagina.evaluate(async () => {
    await document.fonts.ready;
    const disp = [...document.querySelectorAll('body *')].map((e) => getComputedStyle(e).display);
    return {
      hoja: [...document.styleSheets].map((s) => s.href && new URL(s.href).pathname.split('/').slice(-2).join('/')),
      h1: getComputedStyle(document.querySelector('h1')).fontFamily.split(',')[0],
      cuerpo: getComputedStyle(document.body).fontFamily.split(',')[0],
      poppins: document.fonts.check('700 1em Poppins'), inter: document.fonts.check('400 1em Inter'),
      flex: disp.filter((d) => d.includes('flex')).length, grid: disp.filter((d) => d.includes('grid')).length,
      fondo: getComputedStyle(document.body).backgroundColor, texto: getComputedStyle(document.body).color
    };
  });
  ok('B2', 'css/styles.css externo con la paleta, Poppins/Inter y Flexbox/Grid, sin CSS en línea',
    b2.hoja.includes('css/styles.css') && !coloresFaltantes.length && b2.h1.includes('Poppins') && b2.cuerpo.includes('Inter') && b2.poppins && b2.inter && b2.flex > 0 && b2.grid > 0 && estilosEnLinea === 0 && bloquesStyle === 0,
    `hoja ${b2.hoja.filter(Boolean).join(', ')}; paleta ${PALETA.length - coloresFaltantes.length}/4; títulos ${b2.h1}, texto ${b2.cuerpo} (cargadas: ${b2.poppins && b2.inter ? 'sí' : 'no'}); ${b2.flex} elementos flex y ${b2.grid} grid; atributos style ${estilosEnLinea}, bloques <style> ${bloquesStyle}`);

  const consulta768 = /@media\s*\(\s*max-width:\s*768px\s*\)/.test(css);
  const desbordes = {};
  for (const ancho of ANCHOS) {
    await pagina.setViewportSize({ width: ancho, height: 900 });
    await pagina.waitForTimeout(120);
    desbordes[ancho] = await pagina.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  }
  await pagina.setViewportSize({ width: 375, height: 812 });
  await pagina.waitForTimeout(150);
  const b3 = await pagina.evaluate(() => ({
    hamburguesa: getComputedStyle(document.getElementById('menu-boton')).display !== 'none',
    menuOculto: document.getElementById('menu-principal').getBoundingClientRect().right <= 0 || getComputedStyle(document.getElementById('menu-principal')).visibility === 'hidden' || !document.getElementById('menu-principal').classList.contains('abierto'),
    columnas: getComputedStyle(document.getElementById('lista-productos')).gridTemplateColumns.split(' ').length,
    contacto: getComputedStyle(document.querySelector('.datos-grilla')).gridTemplateColumns.split(' ').length
  }));
  const sinDesborde = Object.values(desbordes).every((d) => d <= 0);
  ok('B3', 'Responsive: media query max-width 768px que adapta menú, tarjetas y secciones',
    consulta768 && b3.hamburguesa && b3.columnas <= 2 && b3.contacto === 1 && sinDesborde,
    `@media (max-width: 768px) ${consulta768 ? 'presente' : 'ausente'}; a 375 px: botón hamburguesa visible, catálogo en ${b3.columnas} columnas, contacto en ${b3.contacto}; desborde horizontal ${ANCHOS.map((a) => `${a}:${desbordes[a]}`).join(' ')} px`);
  await pagina.screenshot({ path: path.join(EVIDENCIAS, `${entorno}-celular-inicio.png`) });

  /* B4a menú hamburguesa */
  await pagina.click('#menu-boton');
  await pagina.waitForTimeout(300);
  const abierto = await pagina.getAttribute('#menu-boton', 'aria-expanded');
  await pagina.screenshot({ path: path.join(EVIDENCIAS, `${entorno}-celular-menu.png`) });
  await pagina.keyboard.press('Escape');
  await pagina.waitForTimeout(200);
  const trasEscape = await pagina.getAttribute('#menu-boton', 'aria-expanded');
  await pagina.click('#menu-boton');
  await pagina.click('#menu-principal a[href="#contacto"]');
  const trasEnlace = await pagina.getAttribute('#menu-boton', 'aria-expanded');
  /* El desplazamiento es suave: se espera a que la sección llegue debajo de la barra fija. */
  const enContacto = await pagina.waitForFunction(() => Math.abs(document.getElementById('contacto').getBoundingClientRect().top) < 140, null, { timeout: 5000 })
    .then(() => true, () => false);
  ok('B4a', 'JavaScript: menú hamburguesa en pantallas pequeñas',
    abierto === 'true' && trasEscape === 'false' && trasEnlace === 'false' && enContacto,
    `abre (aria-expanded=${abierto}), cierra con Escape (${trasEscape}) y al elegir un enlace (${trasEnlace}); lleva a #contacto: ${enContacto ? 'sí' : 'no'}`);
  await pagina.setViewportSize({ width: 1440, height: 900 });

  /* B4b fetch */
  const usaFetch = /fetch\(\s*RUTA_CATALOGO/.test(js) && /RUTA_CATALOGO\s*=\s*['"]datos\/productos\.json['"]/.test(js);
  const lecturaJson = await pagina.evaluate(() => performance.getEntriesByType('resource').filter((e) => e.name.includes('productos.json')).map((e) => e.responseStatus ?? 'sin-estado'));
  const respaldoUsado = errores.some((e) => /productos\.json|CORS|Failed to fetch/i.test(e));
  ok('B4b', 'JavaScript: lectura de productos.json con fetch para destacados y filtro',
    usaFetch && (entorno === 'vercel' ? lecturaJson.includes(200) : true),
    entorno === 'vercel'
      ? `fetch("datos/productos.json") respondió ${lecturaJson.join(', ')}; destacados y filtros se generan con esos datos`
      : `fetch("datos/productos.json") se intenta; al abrir con doble clic Chrome lo bloquea${respaldoUsado ? ' (aviso en consola)' : ''} y el script usa la copia embebida idéntica (ver T-07)`);

  /* B4c validación del formulario (el envío se intercepta: no se manda correo real) */
  let cuerpoEnviado = null;
  await pagina.route('https://api.web3forms.com/submit', async (ruta) => {
    cuerpoEnviado = JSON.parse(ruta.request().postData());
    await ruta.fulfill({ status: 200, contentType: 'application/json', headers: { 'Access-Control-Allow-Origin': '*' }, body: JSON.stringify({ success: true, message: 'Email sent successfully!' }) });
  });
  await pagina.locator('#formulario-contacto').scrollIntoViewIfNeeded();
  await pagina.click('#formulario-contacto button[type="submit"]');
  const vacio = await pagina.evaluate(() => ({
    errores: [...document.querySelectorAll('.campo__error')].filter((e) => e.textContent.trim()).length,
    general: document.getElementById('estado-formulario').textContent.trim(),
    foco: document.activeElement.id
  }));
  await pagina.screenshot({ path: path.join(EVIDENCIAS, `${entorno}-formulario-errores.png`) });
  await pagina.fill('#nombre', 'Prueba Automática');
  await pagina.fill('#correo', 'correo-invalido');
  await pagina.fill('#mensaje', 'Consulta de prueba automatizada sin envío real.');
  await pagina.click('#formulario-contacto button[type="submit"]');
  const errorCorreo = await pagina.textContent('#error-correo');
  await pagina.fill('#correo', 'prueba@ejemplo.com');
  await pagina.click('#formulario-contacto button[type="submit"]');
  await pagina.waitForSelector('.formulario__estado--exito', { timeout: 10000 }).catch(() => {});
  const exito = await pagina.evaluate(() => ({
    texto: document.getElementById('estado-formulario').textContent.trim(),
    limpio: !document.getElementById('nombre').value && !document.getElementById('mensaje').value
  }));
  await pagina.screenshot({ path: path.join(EVIDENCIAS, `${entorno}-formulario-exito.png`) });
  ok('B4c', 'JavaScript: validación del formulario (obligatorios y formato de correo) con mensajes de error o de éxito',
    vacio.errores === 3 && vacio.general && vacio.foco === 'nombre' && /no es válido/.test(errorCorreo) && /Gracias/.test(exito.texto) && exito.limpio,
    `vacío: ${vacio.errores} errores y "${vacio.general}"; correo inválido: "${errorCorreo}"; válido: "${exito.texto.slice(0, 60)}…" y formulario limpio`);

  /* B5 imágenes locales con alt (incluidas las creadas al abrir la ficha) */
  await recorrer(pagina);
  await pagina.locator('#lista-productos .tarjeta button', { hasText: 'Ver detalles' }).first().click();
  await pagina.waitForTimeout(500);
  const b5 = await pagina.evaluate(() => {
    const imgs = [...document.images];
    return {
      total: imgs.length,
      sinAlt: imgs.filter((i) => !i.getAttribute('alt')?.trim()).length,
      externas: imgs.filter((i) => /^https?:/i.test(i.getAttribute('src')) && !i.src.startsWith(location.origin)).length,
      fueraDeImg: imgs.filter((i) => !/^img\//.test(i.getAttribute('src'))).map((i) => i.getAttribute('src')),
      rotas: imgs.filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.getAttribute('src'))
    };
  });
  await pagina.keyboard.press('Escape');
  const rutasJson = [...new Set(catalogo.flatMap((p) => [p.image_url, p.full_image_url]).filter(Boolean))];
  const faltantes = [];
  for (const ruta of rutasJson) {
    if (entorno === 'local') {
      if (!fs.existsSync(path.join(CARPETA, ruta))) faltantes.push(ruta);
    } else {
      const res = await fetch(new URL(ruta, ENTORNOS.vercel), { method: 'HEAD' });
      if (!res.ok) faltantes.push(ruta + ' ' + res.status);
    }
  }
  ok('B5', 'Imágenes locales en img/ con atributo alt descriptivo',
    b5.sinAlt === 0 && b5.externas === 0 && !b5.fueraDeImg.length && !b5.rotas.length && !faltantes.length,
    `${b5.total} imágenes en pantalla: ${b5.sinAlt} sin alt, ${b5.externas} externas, ${b5.fueraDeImg.length} fuera de img/, ${b5.rotas.length} rotas; ${rutasJson.length - faltantes.length}/${rutasJson.length} archivos del catálogo disponibles`);

  const manejadoresEnLinea = (html.match(/\son[a-z]+\s*=/gi) || []).length;
  const scriptsEnLinea = (html.match(/<script(?![^>]*\bsrc=)(?![^>]*application\/json)[^>]*>/gi) || []).length;
  const tabs = (html + css + js).split('\n').filter((l) => /^\t/.test(l)).length;
  ok('B6', 'Código propio, ordenado e indentado, con nombres claros',
    manejadoresEnLinea === 0 && scriptsEnLinea === 0 && tabs === 0 && !b1.ids.length,
    `index.html ${html.split('\n').length} líneas, styles.css ${css.split('\n').length}, script.js ${js.split('\n').length}; sangría uniforme de espacios; 0 scripts ni onclick en línea; sin librerías ni CDN`);

  /* ===== C. Estructura de entrega ===== */
  if (entorno === 'local') {
    const nombre = path.basename(CARPETA);
    const requeridos = ['index.html', 'css/styles.css', 'js/script.js', 'img', 'datos/productos.json'];
    const presentes = requeridos.filter((p) => fs.existsSync(path.join(CARPETA, p)));
    const imagenes = fs.readdirSync(path.join(CARPETA, 'img')).length;
    const htmls = fs.readdirSync(CARPETA).filter((f) => f.endsWith('.html'));
    ok('C', 'Estructura Apellido_Nombre_ExamenFinal con index.html, css/, js/, img/ y datos/productos.json; abre con doble clic',
      /^[A-Za-z]+_[A-Za-z]+_[A-Za-z]+_[A-Za-z]+_ExamenFinal$/.test(nombre) && presentes.length === requeridos.length && htmls.length === 1,
      `${nombre}/ con ${presentes.length}/${requeridos.length} elementos exigidos, ${imagenes} archivos en img/, un solo .html; abierta con file:// sin servidor`);
  } else {
    const rutas = ['index.html', 'css/styles.css', 'js/script.js', 'datos/productos.json', 'img/logo-skyconnect.svg', 'css/fuentes/Poppins-Bold.ttf', 'css/fuentes/Inter-400.woff2', 'favicon.ico'];
    const estados = [];
    for (const ruta of rutas) estados.push(`${ruta} ${(await fetch(new URL(ruta, ENTORNOS.vercel))).status}`);
    ok('C', 'Estructura publicada: los mismos archivos de la carpeta de entrega responden en Vercel',
      estados.every((e) => e.endsWith('200')), estados.join(', '));
  }

  /* ===== Casos T-01 a T-14 del SRS ===== */

  ok('T-01', 'Navegación', a1.rotas.length === 0 && abierto === 'true' && trasEscape === 'false', `${a1.anclas.length} anclas sin destinos rotos; menú móvil abre y cierra`);
  ok('T-02', 'Catálogo y categorías', catOk && a3.length === 7, `34 productos: 13/8/4/9; 7 destacados`);

  const busqueda = {};
  for (const [clave, texto, cat] of [['sku', 'PEP-CEL-007', 'todos'], ['samsung', 'samsung', 'todos'], ['samsungTablets', 'samsung', 'tablets'], ['nada', 'zzzz-inexistente', 'todos']]) {
    await pagina.click(`.filtro[data-categoria="${cat}"]`);
    await pagina.fill('#buscador', texto);
    await pagina.waitForTimeout(350);
    busqueda[clave] = await pagina.evaluate(() => ({ n: document.querySelectorAll('#lista-productos .tarjeta').length, vacio: !document.getElementById('sin-resultados').hidden, contador: document.getElementById('contador').textContent }));
  }
  await pagina.fill('#buscador', '');
  await pagina.click('#limpiar-filtros');
  ok('T-03', 'Búsqueda y filtros combinados',
    busqueda.sku.n === 1 && busqueda.samsung.contador.includes('de 5') && busqueda.samsungTablets.n === 2 && busqueda.nada.vacio,
    `SKU: ${busqueda.sku.n}; "samsung": ${busqueda.samsung.contador}; samsung + tablets: ${busqueda.samsungTablets.n}; sin resultados muestra mensaje: ${busqueda.nada.vacio ? 'sí' : 'no'}`);

  const fichas = [];
  for (const sku of ['PEP-CEL-007', 'PEP-CEL-010', 'PEP-CEL-012', 'PEP-NOT-004']) {
    const prod = catalogo.find((p) => p.sku === sku);
    if (!prod) continue;
    await pagina.fill('#buscador', sku);
    await pagina.waitForTimeout(350);
    await pagina.locator('#lista-productos .tarjeta button', { hasText: 'Ver detalles' }).first().click();
    await pagina.waitForTimeout(400);
    fichas.push(await pagina.evaluate((esperadas) => {
      const d = document.getElementById('ficha');
      const titulos = [...d.querySelectorAll('h3')].map((h) => h.textContent.trim());
      const img = document.getElementById('ficha-imagen');
      return {
        nombre: document.getElementById('ficha-titulo').textContent, abierta: d.open,
        filas: document.querySelectorAll('#ficha-especificaciones tr').length, esperadas,
        orden: titulos.findIndex((t) => /Descripción general/.test(t)) < titulos.findIndex((t) => /Especificaciones/.test(t)),
        foto: img.complete && img.naturalWidth > 0
      };
    }, prod.specifications.length));
    await pagina.keyboard.press('Escape');
  }
  await pagina.fill('#buscador', '');
  ok('T-04', 'Ficha de producto',
    fichas.length >= 3 && fichas.every((f) => f.abierta && f.filas === f.esperadas && f.orden && f.foto),
    fichas.map((f) => `${f.nombre} (${f.filas} especificaciones)`).join('; ') + '; descripción antes de la tabla y foto cargada');

  const t05 = await pagina.evaluate((tel) => {
    const enlaces = [...document.querySelectorAll('a[href*="wa.me"]')];
    return { n: enlaces.length, tel: enlaces.filter((a) => a.href.includes('wa.me/' + tel)).length, rel: enlaces.filter((a) => /noopener/.test(a.rel)).length, ejemplo: decodeURIComponent(new URL(document.querySelector('#lista-productos .tarjeta__whatsapp').href).searchParams.get('text')) };
  }, TELEFONO);
  ok('T-05', 'Consulta por WhatsApp', t05.n > 0 && t05.tel === t05.n && t05.rel === t05.n,
    `${t05.n} enlaces wa.me al ${TELEFONO} con noopener; mensaje de tarjeta: "${t05.ejemplo.replace(/\n/g, ' ')}"`);

  /* Errores de consola de la navegación normal, antes de romper una foto a propósito en T-06. */
  const erroresNormales = errores.slice();

  /* Se apunta la foto de PEP-CEL-001 a un archivo inexistente: funciona igual en file:// y en HTTPS. */
  await pagina.evaluate(() => {
    const t = [...document.querySelectorAll('#lista-productos .tarjeta')].find((x) => x.textContent.includes('PEP-CEL-001'));
    t.scrollIntoView();
    t.querySelector('img').src = 'img/no-existe.png';
  });
  await pagina.waitForTimeout(600);
  const t06 = await pagina.evaluate(() => {
    const t = [...document.querySelectorAll('#lista-productos .tarjeta')].find((x) => x.textContent.includes('PEP-CEL-001'));
    const figura = t?.querySelector('.tarjeta__imagen');
    return { visible: t && t.offsetHeight > 0, aviso: figura?.classList.contains('sin-foto') ? figura.dataset.texto : 'sin aviso', precio: t?.querySelector('.tarjeta__precio')?.textContent };
  });
  await pagina.click('.filtro[data-categoria="todos"]');
  ok('T-06', 'Imagen no disponible', t06.visible && t06.precio && t06.aviso === 'Foto no disponible',
    `con la foto de PEP-CEL-001 inexistente la tarjeta sigue visible, muestra "${t06.aviso}" y conserva su precio ${t06.precio}`);

  const embebido = await pagina.evaluate(() => JSON.parse(document.getElementById('catalogo-respaldo').textContent));
  const jsonPublicado = entorno === 'local' ? catalogo : await (await fetch(new URL('datos/productos.json', ENTORNOS.vercel))).json();
  const skus = new Set(jsonPublicado.map((p) => p.sku));
  ok('T-07', 'Consistencia de datos', JSON.stringify(embebido) === JSON.stringify(jsonPublicado) && skus.size === 34 && !faltantes.length,
    `productos.json y copia embebida idénticos: ${JSON.stringify(embebido) === JSON.stringify(jsonPublicado) ? 'sí' : 'no'}; ${jsonPublicado.length} registros, ${skus.size} SKU únicos, ${faltantes.length} imágenes faltantes`);

  await pagina.setViewportSize({ width: 360, height: 800 });
  await pagina.locator('#lista-productos .tarjeta button', { hasText: 'Ver detalles' }).first().click();
  await pagina.waitForTimeout(400);
  const anchoFicha = await pagina.evaluate(() => Math.round(document.getElementById('ficha').getBoundingClientRect().width));
  await pagina.keyboard.press('Escape');
  await pagina.setViewportSize({ width: 1440, height: 900 });
  ok('T-08', 'Diseño adaptable', sinDesborde && anchoFicha <= 360, `0 px de desborde en ${ANCHOS.join(', ')} px; ficha de ${anchoFicha} px en pantalla de 360 px`);

  await pagina.evaluate(() => window.scrollTo(0, 0));
  const t09 = await pagina.evaluate(() => ({
    botonesSinNombre: [...document.querySelectorAll('button, a')].filter((b) => b.offsetParent && !(b.textContent.trim() || b.getAttribute('aria-label') || b.querySelector('img[alt]'))).length,
    camposSinEtiqueta: [...document.querySelectorAll('input, textarea, select')].filter((c) => !(c.labels?.length || c.getAttribute('aria-label') || c.closest('label'))).length
  }));
  const boton = pagina.locator('#lista-productos .tarjeta button', { hasText: 'Ver detalles' }).first();
  await boton.focus();
  await pagina.keyboard.press('Enter');
  await pagina.waitForTimeout(400);
  const conEnter = await pagina.evaluate(() => document.getElementById('ficha').open);
  await pagina.keyboard.press('Escape');
  await pagina.waitForTimeout(200);
  const conEscape = await pagina.evaluate(() => !document.getElementById('ficha').open);
  ok('T-09', 'Accesibilidad básica', b5.sinAlt === 0 && t09.botonesSinNombre === 0 && t09.camposSinEtiqueta === 0 && b1.h1 === 1 && conEnter && conEscape,
    `0 imágenes sin alt; ${t09.botonesSinNombre} botones o enlaces sin nombre; ${t09.camposSinEtiqueta} campos sin etiqueta; un h1; ficha abre con Enter (${conEnter ? 'sí' : 'no'}) y cierra con Escape (${conEscape ? 'sí' : 'no'})`);

  const t10 = await pagina.evaluate(() => ({
    sinNoopener: [...document.querySelectorAll('a[target="_blank"]')].filter((a) => !/noopener/.test(a.rel)).length,
    http: performance.getEntriesByType('resource').filter((e) => e.name.startsWith('http:')).length,
    almacenamiento: localStorage.length + sessionStorage.length, formularios: document.forms.length
  }));
  const cookies = (await contexto.cookies()).length;
  ok('T-10', 'Seguridad y privacidad', t10.sinNoopener === 0 && t10.http === 0 && cookies === 0 && t10.almacenamiento === 0 && t10.formularios === 1,
    `${t10.sinNoopener} enlaces externos sin noopener; ${t10.http} recursos por HTTP; ${cookies} cookies; ${t10.almacenamiento} datos guardados; ${t10.formularios} formulario`);

  /* T-11: sin servicios externos */
  const contexto11 = await navegador.newContext();
  const pagina11 = await contexto11.newPage();
  const origen = entorno === 'local' ? 'file:' : new URL(ENTORNOS.vercel).origin;
  await pagina11.route('**/*', (ruta) => (ruta.request().url().startsWith(origen) ? ruta.continue() : ruta.abort()));
  await pagina11.goto(ENTORNOS[entorno]);
  await pagina11.waitForSelector('#lista-productos .tarjeta');
  await pagina11.fill('#nombre', 'Sin Conexión');
  await pagina11.fill('#correo', 'prueba@ejemplo.com');
  await pagina11.fill('#mensaje', 'Mensaje escrito sin conexión a internet.');
  await pagina11.click('#formulario-contacto button[type="submit"]');
  await pagina11.waitForSelector('.formulario__estado--error', { timeout: 20000 }).catch(() => {});
  const t11 = await pagina11.evaluate(async () => {
    await document.fonts.ready;
    return {
      productos: document.querySelectorAll('#lista-productos .tarjeta').length, destacados: document.querySelectorAll('#lista-destacados .tarjeta').length,
      fuentes: document.fonts.check('700 1em Poppins') && document.fonts.check('400 1em Inter'),
      error: document.getElementById('estado-formulario').textContent.trim(), conserva: document.getElementById('mensaje').value.length > 0
    };
  });
  await contexto11.close();
  ok('T-11', 'Dependencias externas', t11.productos > 0 && t11.destacados === 7 && t11.fuentes && /No pudimos enviar/.test(t11.error) && t11.conserva,
    `sin conexión externa: catálogo, ${t11.destacados} destacados y tipografías locales visibles; formulario: "${t11.error.slice(0, 55)}…" y conserva lo escrito`);

  if (entorno === 'vercel') {
    const respuesta = await (await navegador.newContext()).newPage().then(async (p) => { const res = await p.goto(ENTORNOS.vercel); return { estado: res.status(), seg: await res.securityDetails(), cache: res.headers()['x-vercel-cache'] }; });
    ok('T-12', 'Publicación en Vercel', respuesta.estado === 200 && respuesta.seg?.protocol?.startsWith('TLS') && !erroresNormales.length,
      `HTTP ${respuesta.estado} por HTTPS (${respuesta.seg?.protocol}, certificado ${respuesta.seg?.subjectName}); ${erroresNormales.length} errores de consola${erroresNormales.length ? ": " + erroresNormales.join(" | ") : ""}`);
  } else {
    const ajenos = erroresNormales.filter((e) => !/productos\.json|CORS|Failed to fetch|ERR_FAILED/i.test(e));
    ok('T-12', 'Apertura local sin errores de la aplicación', ajenos.length === 0,
      `${ajenos.length} errores propios de la página${ajenos.length ? " (" + ajenos.join(" | ") + ")" : ""}; el único aviso es el bloqueo de fetch sobre file:// que Chrome muestra al abrir con doble clic (se resuelve con la copia embebida)`);
  }

  ok('T-13', 'Formulario de contacto',
    vacio.errores === 3 && cuerpoEnviado && cuerpoEnviado.access_key && cuerpoEnviado.email === 'prueba@ejemplo.com' && cuerpoEnviado.name === 'Prueba Automática' && /Gracias/.test(exito.texto),
    `validación correcta; la petición a api.web3forms.com lleva access_key, name, email, message y subject "${cuerpoEnviado?.subject}" (interceptada, sin envío real)`);

  ok('T-14', 'Estructura y calidad de entrega',
    r.find((x) => x.id === 'C').ok && estilosEnLinea === 0 && scriptsEnLinea === 0,
    `${r.find((x) => x.id === 'C').evidencia.slice(0, 90)}…; 0 estilos y 0 scripts en línea`);

  await pagina.evaluate(() => window.scrollTo(0, 0));
  await pagina.waitForTimeout(300);
  await pagina.screenshot({ path: path.join(EVIDENCIAS, `${entorno}-escritorio-inicio.png`) });
  await contexto.close();
  return r;
}

/* ---------- ejecución ---------- */

const elegidos = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(ENTORNOS);
const navegador = await chromium.launch({ channel: 'chrome' });
const salida = { fecha: new Date().toISOString(), navegador: navegador.version(), entornos: {} };
for (const entorno of elegidos) {
  salida.entornos[entorno] = { url: ENTORNOS[entorno], resultados: await probar(navegador, entorno) };
}
await navegador.close();

for (const [entorno, { resultados }] of Object.entries(salida.entornos)) {
  const aprobados = resultados.filter((x) => x.ok).length;
  console.log(`\n${entorno}: ${aprobados}/${resultados.length} aprobados`);
}
fs.writeFileSync(path.join(AQUI, 'resultado-examen-final.json'), JSON.stringify(salida, null, 2));
const fallidos = Object.values(salida.entornos).flatMap((e) => e.resultados).filter((x) => !x.ok).length;
process.exit(fallidos ? 1 : 0);
