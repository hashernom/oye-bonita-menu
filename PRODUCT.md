# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Comensales sentados en Oye Bonita (La Casa del Vallenato) que escanean con el celular un QR impreso en la mesa. Están decidiendo qué pedir, con el mesero cerca, en un local nocturno con música en vivo y luz baja.

## Product Purpose
Menú digital del restaurante. Durante una temporada, el sitio muestra única y exclusivamente un menú experimental al barril de tres platos. Éxito: que el comensal entienda los tres platos de un vistazo, se le antoje alguno y lo pida, sin fotos que lo ayuden.

## Positioning
Es la cocina al barril propia de Oye Bonita: tres preparaciones de cerdo con acompañamientos de autor, ofrecidas como edición experimental y temporal dentro de una casa vallenata.

## Operating Context
- Se abre desde dos QR ya impresos que no se pueden cambiar: `https://oye-bonita-90v.pages.dev` (raíz) y `https://oye-bonita-90v.pages.dev/menu-comidas.html`. Ambos deben mostrar el menú al barril.
- Uso casi siempre en celular, en vertical, una mano, red móvil variable.
- El pedido se hace al mesero; la página no toma pedidos ni pagos.

## Capabilities and Constraints
- Sitio estático (HTML/CSS/JS sin build), servido por Cloudflare Pages. Se publica con subida manual o `wrangler pages deploy`, no por push a GitHub.
- El menú anterior (carta completa y menú de comidas) se conserva en la rama `master`; este menú vive en la rama `menu-barril` y sale del sitio la carta clásica mientras dure la temporada.
- Sin imágenes de los platos: la presentación tipográfica y gráfica tiene que vender sola.
- Mobile first.

## Brand Commitments
- Nombre: Oye Bonita — La Casa del Vallenato.
- Logo dorado existente: `logo-oye-bonita.png` (PNG transparente, letras y pentagrama con nota musical).
- Datos de contacto publicados en el sitio anterior: Calle 5 No. 31-45, 318 789 9803.

## Evidence on Hand
- Contenido del menú experimental, que se usa al pie de la letra (decisión del cliente, incluida la redacción "embalsamada" y "empotrada"):
  - Costillas al Barril — $35.000
  - Chicharrón al Barril — $38.000
  - Bondiola al Barril — $30.000
  con sus descripciones exactas.
- No hay fotografías de platos, testimonios ni fechas de la temporada. No se inventan.

## Product Principles
- El texto del cliente es intocable; el diseño lo hace apetecible.
- Tres platos, cero ruido: nada compite con elegir.
- Rápido de cargar en la mesa: el comensal no espera una intro.
- Temporal y reversible: volver a la carta clásica debe ser trivial.

## Accessibility & Inclusion
Lectura cómoda en luz baja y pantallas pequeñas: contraste AA, tamaños de texto generosos, respeta `prefers-reduced-motion`.
