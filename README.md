# OYE BONITA — Menú experimental «Al Barril»

Esta rama (`menu-barril`) reemplaza temporalmente el menú digital por el menú experimental al barril: tres platos y nada más. La carta clásica completa sigue intacta en la rama `master`.

## Qué se publica

Solo la carpeta `public/`:

| Archivo | Qué es |
|---------|--------|
| `public/index.html` | El menú al barril (platos, precios y descripciones) |
| `public/barril.css` | Diseño: colores, tipografía y el acordeón |
| `public/barril.js` | El fuelle que respira y la hilera de botones que se enciende |
| `public/_redirects` | Hace que el QR de "solo comidas" (`/menu-comidas.html`) también abra este menú |
| `public/fonts/` | Sofia Sans y Sofia Sans Extra Condensed (licencia OFL) |
| `public/logo-oye-bonita.webp` | Logo, versión liviana |
| `public/favicon.svg` | Ícono de la pestaña |

Lo que queda fuera de `public/` (README, PRODUCT.md, `.impeccable/`, `generar-qr.html`, los PNG de los QR, el logo original) no se sube.

## Cambiar un precio o un texto

Abre `public/index.html` y busca el plato. Cada precio aparece **dos veces**: en la lista de arriba (`track__price`) y en las notas del plato (`cut__price`). Cambia los dos.

## Publicar

El proyecto de Cloudflare Pages se llama `oye-bonita` y su rama de producción es `main` (se sube a mano, no está conectado a GitHub).

Vista previa privada para revisar antes (queda en `menu-barril.oye-bonita-90v.pages.dev`):

```bash
wrangler pages deploy public --project-name oye-bonita --branch menu-barril
```

Producción (lo que abren los QR):

```bash
wrangler pages deploy public --project-name oye-bonita --branch main
```

## Volver a la carta clásica

Opción rápida: en el panel de Cloudflare Pages → proyecto `oye-bonita` → Deployments, haz «Rollback» al último despliegue anterior al menú al barril.

Opción desde el repo (con los cambios de `menu-barril` ya guardados en su commit):

```bash
git switch master
```

Luego sube la carpeta del proyecto como se hacía antes (el menú clásico vive en la raíz del repo, no en `public/`).

Las redirecciones de `_redirects` son temporales (302): al volver a la carta clásica, `/menu-comidas.html` vuelve a abrir el menú de comidas sin que los celulares guarden la redirección vieja.

---

*Oye Bonita — La Casa del Vallenato*
