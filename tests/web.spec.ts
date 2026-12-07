import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const PAGINAS = [
  { nombre: 'inicio', ruta: '/' },
  { nombre: 'articulos', ruta: '/articulos/' },
  { nombre: 'articulo-pma', ruta: '/articulos/que-es-un-pma/' },
  { nombre: 'articulo-decidir', ruta: '/articulos/decidir-bajo-presion/' },
  { nombre: 'pilares', ruta: '/pilares/' },
  { nombre: 'pilar-dispositivos', ruta: '/pilares/dispositivos/' },
  { nombre: 'proyecto', ruta: '/proyecto/' },
  { nombre: 'autor', ruta: '/autor/' },
  { nombre: 'contacto', ruta: '/contacto/' },
  { nombre: 'aviso-legal', ruta: '/aviso-legal/' },
  { nombre: 'privacidad', ruta: '/privacidad/' },
  { nombre: 'cookies', ruta: '/cookies/' },
  { nombre: '404', ruta: '/esta-pagina-no-existe/' },
];

function vigilarConsola(page: Page) {
  const errores: string[] = [];
  page.on('console', (m) => { if (m.type() === 'error') errores.push(m.text()); });
  page.on('pageerror', (e) => errores.push(e.message));
  return errores;
}

for (const p of PAGINAS) {
  test(`${p.nombre}: carga, accesibilidad y captura`, async ({ page }, info) => {
    const errores = vigilarConsola(page);
    const resp = await page.goto(p.ruta);
    expect(resp?.status(), 'código HTTP').toBe(p.nombre === '404' ? 404 : 200);
    await page.evaluate(() => document.fonts.ready);

    // Estructura: un solo h1, idioma y título
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('html')).toHaveAttribute('lang', 'es');
    await expect(page).toHaveTitle(/Dentro de las Emergencias/);

    // Todas las imágenes con alt (puede ser vacío solo si son decorativas)
    const sinAlt = await page.locator('img:not([alt])').count();
    expect(sinAlt, 'imágenes sin atributo alt').toBe(0);

    // Sin desbordamiento horizontal
    const anchoExtra = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(anchoExtra, 'scroll horizontal').toBeLessThanOrEqual(0);

    // Espera a que terminen las animaciones de entrada (las infinitas no cuentan): axe mide colores reales
    await page.evaluate(() => Promise.all(document.getAnimations()
      .filter((a) => a.effect?.getComputedTiming().iterations !== Infinity)
      .map((a) => a.finished.catch(() => null))));

    // WCAG 2.2 AA con axe
    const axe = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
    const resumen = axe.violations.map((v) => `${v.id} (${v.nodes.length}): ${v.help}\n   ${v.nodes.slice(0, 3).map((n) => n.target.join(' ')).join('\n   ')}`);
    expect(resumen, 'infracciones de accesibilidad').toEqual([]);

    // En la página 404 el navegador anota en consola el propio código 404 del documento: es lo esperado.
    const reales = p.nombre === '404' ? errores.filter((e) => !e.includes('status of 404')) : errores;
    expect(reales, 'errores de consola').toEqual([]);

    await page.screenshot({ path: `capturas/${info.project.name}/${p.nombre}.png`, fullPage: true, animations: 'disabled' });
  });
}

test('enlaces internos sin romper', async ({ page, request }, info) => {
  test.skip(info.project.name !== 'escritorio-1440', 'basta con una resolución');
  const vistos = new Set<string>();
  const pendientes = ['/'];
  const rotos: string[] = [];
  while (pendientes.length) {
    const ruta = pendientes.shift()!;
    if (vistos.has(ruta)) continue;
    vistos.add(ruta);
    const r = await request.get(ruta);
    if (r.status() >= 400) { rotos.push(`${ruta} → ${r.status()}`); continue; }
    if (!(r.headers()['content-type'] ?? '').includes('text/html')) continue;
    await page.goto(ruta);
    const hrefs = await page.$$eval('a[href]', (as) => as.map((a) => (a as HTMLAnchorElement).href));
    for (const h of hrefs) {
      const u = new URL(h);
      if (u.origin !== 'http://127.0.0.1:4330' || u.protocol === 'mailto:') continue;
      if (!vistos.has(u.pathname)) pendientes.push(u.pathname);
    }
  }
  expect(rotos).toEqual([]);
  expect(vistos.size).toBeGreaterThan(10);
});

test('menú móvil: abre, cierra con Escape y devuelve el foco', async ({ page }, info) => {
  test.skip(info.project.name !== 'movil-390', 'solo en móvil');
  await page.goto('/');
  const boton = page.getByRole('button', { name: 'Menú' });
  await expect(page.getByRole('navigation', { name: 'Principal' })).toBeHidden();
  await boton.click();
  await expect(boton).toHaveAttribute('aria-expanded', 'true');
  await expect(page.getByRole('link', { name: 'Artículos', exact: true }).first()).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(boton).toHaveAttribute('aria-expanded', 'false');
  await expect(boton).toBeFocused();
});

test('navegación de escritorio visible y página actual marcada', async ({ page }, info) => {
  test.skip(info.project.name !== 'escritorio-1440', 'solo en escritorio');
  await page.goto('/articulos/');
  const nav = page.getByRole('navigation', { name: 'Principal' });
  await expect(nav).toBeVisible();
  await expect(nav.getByRole('link', { name: 'Artículos' })).toHaveAttribute('aria-current', 'page');
});

test('archivo: el filtro por pilar funciona', async ({ page }) => {
  await page.goto('/articulos/');
  const total = await page.locator('[data-pilar]').count();
  expect(total).toBeGreaterThanOrEqual(25);
  await expect(page.locator('#archivo-estado')).toHaveText(`${total} artículos`);
  const boton = page.getByRole('button', { name: /Comunicaciones/ });
  const esperado = Number(await boton.locator('.filtro__n').textContent());
  await boton.click();
  await expect(page.locator('#archivo-estado')).toHaveText(esperado === 1 ? '1 artículo' : `${esperado} artículos`);
  await expect(page.locator('[data-pilar]:visible')).toHaveCount(esperado);
  await expect(boton).toHaveAttribute('aria-pressed', 'true');
});

test('archivo: el buscador encuentra sin tildes y combina con el pilar', async ({ page }) => {
  await page.goto('/articulos/');
  await page.getByLabel('Buscar en los artículos').fill('proteccion civil');
  await expect(page.locator('[data-pilar]:visible')).toHaveCount(1);
  await expect(page.locator('[data-pilar]:visible')).toContainText('Protección Civil');
  await page.getByLabel('Buscar en los artículos').fill('zzzz');
  await expect(page.locator('#archivo-estado')).toHaveText('0 artículos');
  await expect(page.locator('#archivo-vacio')).toBeVisible();
});

test('ficha enlazada: lleva al artículo completo en LinkedIn', async ({ page }) => {
  await page.goto('/articulos/dmr-y-tetra/');
  const enlace = page.getByRole('link', { name: /Leer el artículo completo/ });
  await expect(enlace).toHaveAttribute('href', /^https:\/\/www\.linkedin\.com\/pulse\//);
  await expect(page.getByRole('link', { name: /Suscribirse a la newsletter/ }).first()).toHaveAttribute('href', /linkedin\.com\/newsletters\//);
});

test('serie: muestra las entregas y marca la actual', async ({ page }) => {
  await page.goto('/articulos/comunicaciones-operativas/');
  const serie = page.getByRole('navigation', { name: /Semana Santa y emergencias/ });
  await expect(serie.getByRole('link')).toHaveCount(7);
  await expect(serie.locator('[aria-current="page"]')).toHaveText('Comunicaciones operativas');
});

test('compartir: copia el enlace y lo anuncia', async ({ page, context }, info) => {
  test.skip(info.project.name !== 'escritorio-1440', 'basta con una resolución');
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('/articulos/que-es-un-pma/');
  await page.getByRole('button', { name: 'Copiar enlace' }).click();
  await expect(page.locator('#compartir-aviso')).toHaveText('Enlace copiado');
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain('/articulos/que-es-un-pma/');
});

test('los titulares partidos en líneas se leen con espacios', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('h1')).toHaveText(/^\s*Más allá de lo visible\s*$/);
  await expect(page.locator('#t-pilares')).toHaveText(/pilares editoriales/i);
  await page.goto('/pilares/');
  await expect(page.locator('h1')).toHaveText(/pilares editoriales/i);
});

test('se puede recorrer con teclado: saltar al contenido', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('Tab');
  const saltar = page.getByRole('link', { name: 'Saltar al contenido' });
  await expect(saltar).toBeFocused();
  await expect(saltar).toBeInViewport();
});

test('SEO básico: descripción, canónica, Open Graph, RSS, sitemap y robots', async ({ page, request }, info) => {
  test.skip(info.project.name !== 'escritorio-1440', 'basta con una resolución');
  await page.goto('/');
  await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /.{50,}/);
  await expect(page.locator('link[rel="canonical"]')).toHaveCount(1);
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', /og-dde\.png/);
  for (const ruta of ['/rss.xml', '/sitemap-index.xml', '/robots.txt', '/manifest.webmanifest', '/og-dde.png', '/favicon.ico']) {
    expect((await request.get(ruta)).status(), ruta).toBe(200);
  }
});
