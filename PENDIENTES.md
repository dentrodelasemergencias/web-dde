# PENDIENTES — Web de Dentro de las Emergencias

Estado: la web está construida con Astro y pasa todas las comprobaciones automáticas (accesibilidad WCAG 2.2 AA con axe, enlaces, menú, filtro, SEO) a 390 y 1440 px. Falta el contenido real y publicarla.

En la web, todo lo que falta aparece marcado como `[PENDIENTE: …]` con un recuadro naranja discontinuo.

## Decisiones tomadas

- **Naranja en texto: #E05A00** (decidido por Marcos). Los botones, divisores y bloques siguen en #FF6B00.
- **Texto de los botones naranjas en negro técnico #111111.** Es provisional, porque ni el blanco ni el azul cumplen contraste sobre #FF6B00.
- **Etiqueta de pilar.** Cuadrado naranja con el texto en negro. Es provisional, por contraste.
- **Gris medio #6B7280** solo sobre blanco. En los fondos grises el texto va en #111111.
- **Nombres de los pilares.** Los del manual (§64), que prevalece sobre el brief.
- **Contacto.** Solo enlace de correo (`mailto:`), sin formulario, según el brief.

- **Rediseño 2.0 (7/12/2026).** Portada con trazo ECG → ondas animado y panel «Última edición»; cubiertas generativas por pilar (sustituyen al número gigante mientras no haya fotos); banda de newsletter con las últimas ediciones; transiciones entre páginas. Todo respeta `prefers-reduced-motion`.
- **Sincronización con la newsletter:** tarea programada semanal (domingo, tras publicar a las 20:30) que revisa la newsletter y añade la ficha nueva. La portada, la banda y el RSS se actualizan solos a partir de las fichas.
- **Instagram:** enlace y llamada a la acción, sin feed incrustado (sin terceros ni cookies).
- **Periodicidad en la web:** «los domingos». En LinkedIn la newsletter sigue configurada como «Publicación quincenal»: conviene cambiarlo a semanal si se mantiene el ritmo.

- **Rediseño 3.0 (7/12/2026).** Las 25 portadas de Instagram son la imagen de cada artículo (tarjetas en formato cartel 4:5, cabecera del artículo, pila del inicio y muro de Instagram). Dirección visual con la skill design-taste-frontend (momentos repartidos: «pinned-chapters» en la serie de Semana Santa y «picture-develops» en «Lo que hay detrás»), revisión con las guías de interfaz de Vercel y comprobación con Playwright.
- **Al publicar un artículo nuevo** hay que añadir su portada de Instagram a `src/assets/fotos/` y los campos `imagen`, `alt` e `instagram` en la ficha (lo hará la tarea programada).

## Decisiones que siguen abiertas

1. **Tipografía.** Ahora se usa Montserrat, la sustituta aprobada en el manual (§16.3). La otra opción es comprar licencia web de Futura PT.
2. **Dominio** dentrodelasemergencias.es: dónde están las DNS y si se usa en la web. Por ahora se publica en la dirección gratuita de GitHub. El archivo `CNAME.pendiente` está preparado y **sin activar**.
3. **Textos legales.** Son plantillas que debe revisar alguien con conocimientos legales.

## Contenido

- [x] Los 25 artículos de la newsletter están enlazados como fichas: fecha, pilar, resumen breve y botón «Leer el artículo completo» en LinkedIn
- [x] URL de la newsletter
- [x] Bio de la página de autor, redactada a partir del «Acerca de» de LinkedIn. **Revísala.**
- [ ] **Revisar los resúmenes y el pilar de cada artículo.** Los he escrito y asignado yo, así que conviene revisarlos.
- [ ] El texto de la ficha «Planes específicos de autoprotección» en LinkedIn empieza igual que «Coordinación entre servicios y mandos». Revisa si es un error de copia en LinkedIn.
- [ ] Opcional: pegar el texto completo de los artículos en la web. Basta con añadirlo debajo de la ficha y la página pasa a mostrar el artículo entero.
- [x] Imágenes: portadas de Instagram de los 25 artículos.
- [ ] Revisar los textos alternativos (`alt`) de cada portada.
- [ ] Logo vectorial (SVG/PDF) y versión en blanco. Hasta que exista, no hay logo sobre fondos oscuros ni sobre fotos.
- [ ] Usuarios de X y Facebook, si siguen activos (`src/data/sitio.json`)
- [ ] Correo de contacto público (`src/data/sitio.json`)
- [ ] Datos del titular para los textos legales: nombre, NIF, domicilio y correo para RGPD
- [x] Cuenta de GitHub: `dentrodelasemergencias`

## Técnico

- [x] Node.js y Git instalados
- [x] Pruebas automáticas con Playwright (`npm test`)
- [x] Repositorio público en GitHub con publicación automática: https://dentrodelasemergencias.github.io/web-dde/
- [ ] Figma: la cuenta conectada tiene asiento de **solo lectura** («View») en el plan Starter, así que no permite crear ni editar diseños. Hace falta un asiento de edición si se quiere llevar el diseño a Figma.
