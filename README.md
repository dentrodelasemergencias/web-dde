# Web de Dentro de las Emergencias

Web estática hecha con [Astro](https://astro.build) y publicada gratis en GitHub Pages.
No tiene base de datos, formularios, cookies ni analítica.

Esta guía explica cómo cambiar contenidos **sin tocar el diseño**.

---

## 1. Dónde está cada cosa

| Quiero cambiar… | Archivo |
|---|---|
| Un artículo | `src/content/articulos/<nombre>.md` |
| Crear un artículo nuevo | Copia `src/content/articulos/_plantilla.md` |
| Textos de la portada | `src/data/inicio.json` |
| Redes, correo de contacto, nombre del autor | `src/data/sitio.json` |
| Los cinco pilares | `src/data/pilares.json` |
| «Qué es DDE», «Autor» y los textos legales | `src/content/paginas/*.md` |
| Fotos | `src/assets/fotos/` |
| Colores o tipografía | Solo las variables del principio de `src/styles/dde.css` |

Los archivos `.md` son texto normal: se pueden abrir con el Bloc de notas o editar directamente en la web de GitHub (botón del lápiz).

---

## 2. Añadir un artículo

1. Entra en `src/content/articulos/`.
2. Copia `_plantilla.md` y ponle un nombre nuevo, en minúsculas y con guiones: por ejemplo `dispositivo-semana-santa.md`. Ese nombre será la dirección: `/articulos/dispositivo-semana-santa/`.
3. Rellena los datos de arriba (entre las dos líneas `---`). Cada dato está explicado en la propia plantilla:
   - `titulo`: el título.
   - `clave`: la palabra del título que va en naranja. Una sola, y tiene que aparecer igual en el título.
   - `bajada`: una o dos frases que completan el título.
   - `pilar`: `sistema`, `dispositivos`, `comunicaciones`, `cultura-profesional` o `analisis`.
   - `fecha`: año-mes-día, por ejemplo `2026-12-15`.
   - `imagen` y `alt`: la foto destacada y su descripción (ver el apartado 3).
   - `borrador`: `true` = solo se ve en tu ordenador; `false` = se publica.
4. Escribe el texto debajo. Cada línea que empieza por `## ` crea un apartado y aparece en el índice lateral.
5. Guarda y publica (apartado 5).

**Formato básico del texto:**

```
## Título de apartado
Texto normal. **Negrita**. [Texto del enlace](https://direccion.com)
- Elemento de lista
> Cita destacada
```

---

## 3. Añadir fotos

1. Guarda la foto en `src/assets/fotos/`, en JPG, con al menos 1600 px de ancho y con un nombre como `DDE_web_PMA_01.jpg` (sin espacios ni tildes).
2. **En un artículo:** en los datos de arriba escribe
   ```
   imagen: ../../assets/fotos/DDE_web_PMA_01.jpg
   alt: "Puesto de mando avanzado con técnicos coordinando recursos"
   ```
3. **En la portada:** en `src/data/inicio.json`, dentro de `portada`, escribe el nombre del archivo en `"foto"` y la descripción en `"alt"`. Elige una foto horizontal con la zona de arriba despejada: el titular va encima.

La web convierte las fotos sola a formatos ligeros (WebP) y en varios tamaños. No hace falta reducirlas.

**Texto alternativo (`alt`):** describe lo que se ve, para quien no puede ver la imagen. Ejemplo: «Ambulancias y personal sanitario junto a un puesto de mando durante una procesión».

**Requisitos (manual de marca):** fotos reales y documentales, sin filtros fuertes ni marcas de agua. Que no aparezcan pacientes ni personas reconocibles sin su consentimiento, ni matrículas o datos sensibles legibles. Nada de fotos de banco de imágenes ni generadas con IA.

---

## 4. Ver la web en tu ordenador antes de publicar

Solo la primera vez: instala [Node.js](https://nodejs.org) (versión LTS) y, en una terminal abierta en esta carpeta, ejecuta:

```
npm install
```

Después, cada vez que quieras verla:

```
npm run dev
```

Abre <http://localhost:4321> en el navegador. Los cambios se ven al guardar. Aquí también aparecen los **borradores**, marcados con una etiqueta negra «Borrador». Para parar, pulsa `Ctrl + C` en la terminal.

---

## 5. Cómo se publica

La web se publica sola cada vez que se sube un cambio a la rama `main` de GitHub:

- **Desde la web de GitHub:** abre el archivo, pulsa el lápiz, edita y pulsa «Commit changes».
- **Desde tu ordenador:** sube los cambios con Git o con GitHub Desktop.

En un par de minutos, la pestaña **Actions** del repositorio muestra el proceso. Si aparece una cruz roja, ábrela: casi siempre es un dato mal escrito en un artículo, como un pilar inexistente o una fecha con formato incorrecto.

**Configuración inicial (una sola vez):** en el repositorio, ve a *Settings → Pages → Build and deployment → Source* y elige **GitHub Actions**.

**Dominio propio (todavía sin activar):** el archivo `CNAME.pendiente` contiene `dentrodelasemergencias.es`. No hace nada mientras se llame así. Cuando se decida usar el dominio, primero hay que configurar las DNS donde esté contratado (paso a paso y con confirmación). Después se pone el dominio en *Settings → Pages → Custom domain*.

---

## 6. Comprobaciones automáticas

```
npm run build   # construye la web en la carpeta dist/
npm test        # revisa todas las páginas a 390 y 1440 px: enlaces rotos, errores, accesibilidad, menú y filtro
```

Las capturas de cada página se guardan en `capturas/`.

---

## 7. Reglas de marca que conviene no romper

- El **azul** domina y el **naranja** es solo acento: una palabra por titular.
- En los textos, el naranja es `#E05A00`, que cumple el contraste. En botones y divisores se usa el naranja de marca `#FF6B00`.
- Titulares en mayúsculas, sin cursivas, sombras ni contornos.
- El logotipo solo existe en color, así que no debe ir sobre fotos ni fondos oscuros.
- El manual de marca (PDF) **no se sube** al repositorio, que es público.

Lo que falta por completar está en `PENDIENTES.md`.
