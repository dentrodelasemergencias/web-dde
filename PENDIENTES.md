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

## Decisiones que siguen abiertas

1. **Tipografía.** Ahora se usa Montserrat, la sustituta aprobada en el manual (§16.3). La otra opción es comprar licencia web de Futura PT.
2. **Dominio** dentrodelasemergencias.es: dónde están las DNS y si se usa en la web. Por ahora se publica en la dirección gratuita de GitHub. El archivo `CNAME.pendiente` está preparado y **sin activar**.
3. **Textos legales.** Son plantillas que debe revisar alguien con conocimientos legales.

## Contenido que falta

- [ ] 8–12 fotografías reales con derechos de uso (ver `src/assets/fotos/LEEME.md`)
- [ ] Logo vectorial (SVG/PDF) y versión en blanco. Hasta que exista, no hay logo sobre fondos oscuros ni sobre fotos.
- [ ] Texto completo de «¿Qué es un PMA y qué ocurre dentro de él?» y de «Decidir bajo presión…» (ahora son borradores y no salen en la web publicada)
- [ ] Fechas de publicación de esos artículos
- [ ] URL de la newsletter de LinkedIn
- [ ] Usuarios de X y Facebook, si siguen activos (`src/data/sitio.json`)
- [ ] Correo de contacto público (`src/data/sitio.json`)
- [ ] Datos del titular para los textos legales: nombre, NIF, domicilio y correo para RGPD
- [ ] Bio breve para la página de autor
- [ ] Cuenta de GitHub para el repositorio

## Técnico

- [x] Node.js y Git instalados
- [x] Pruebas automáticas con Playwright (`npm test`)
- [ ] Crear el repositorio público en GitHub y activar Pages (Settings → Pages → GitHub Actions)
- [ ] Figma: la cuenta conectada tiene asiento de **solo lectura** («View») en el plan Starter, así que no permite crear ni editar diseños. Hace falta un asiento de edición si se quiere llevar el diseño a Figma.
