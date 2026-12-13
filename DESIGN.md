---
name: "Al Barril · Oye Bonita"
description: "Menú experimental al barril de La Casa del Vallenato, tocado sobre un acordeón de botones."
colors:
  achiote: "#a8321a"
  achiote-deep: "#8a2713"
  achiote-shade: "#6f1f10"
  calendula: "#fbb930"
  hueso: "#f6ebdd"
  hueso-soft: "#f0d5c3"
  hueso-line: "rgba(246, 235, 221, 0.3)"
  rejilla: "#1b1413"
  nacar-light: "#fffaf0"
  nacar: "#efe2cc"
  nacar-edge: "#bfa98a"
typography:
  display:
    fontFamily: "Sofia Sans Extra Condensed, Arial Narrow, sans-serif"
    fontSize: "clamp(5rem, 28vw, 9.5rem)"
    fontWeight: 900
    lineHeight: 0.8
    letterSpacing: "-0.015em"
  headline:
    fontFamily: "Sofia Sans Extra Condensed, Arial Narrow, sans-serif"
    fontSize: "clamp(3.4rem, 17vw, 5.75rem)"
    fontWeight: 900
    lineHeight: 0.84
    letterSpacing: "-0.01em"
  headline-sm:
    fontFamily: "Sofia Sans Extra Condensed, Arial Narrow, sans-serif"
    fontSize: "clamp(2.2rem, 10vw, 3.5rem)"
    fontWeight: 900
    lineHeight: 0.9
  title:
    fontFamily: "Sofia Sans Extra Condensed, Arial Narrow, sans-serif"
    fontSize: "clamp(1.45rem, 6.6vw, 2rem)"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "0.005em"
  price:
    fontFamily: "Sofia Sans Extra Condensed, Arial Narrow, sans-serif"
    fontSize: "clamp(1.45rem, 6.6vw, 2rem)"
    fontWeight: 800
    lineHeight: 1
    fontFeature: "\"tnum\" 1, \"lnum\" 1"
  body:
    fontFamily: "Sofia Sans, system-ui, sans-serif"
    fontSize: "1.2rem"
    fontWeight: 500
    lineHeight: 1.42
  body-sm:
    fontFamily: "Sofia Sans, system-ui, sans-serif"
    fontSize: "1.05rem"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Sofia Sans Extra Condensed, Arial Narrow, sans-serif"
    fontSize: "0.95rem"
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: "0.08em"
rounded:
  focus: "2px"
  button: "50%"
spacing:
  gutter: "0.6rem"
  margin-column: "2.6rem"
  page: "clamp(1.25rem, 5vw, 3rem)"
  cut: "2.75rem"
  section: "clamp(4.5rem, 18vw, 8rem)"
components:
  nacar-button:
    backgroundColor: "{colors.nacar}"
    textColor: "{colors.achiote-shade}"
    typography: "{typography.title}"
    rounded: "{rounded.button}"
    size: "2.1rem"
  nacar-button-active:
    backgroundColor: "{colors.calendula}"
    textColor: "{colors.achiote-shade}"
    rounded: "{rounded.button}"
    size: "2.1rem"
  nacar-badge:
    backgroundColor: "{colors.nacar}"
    textColor: "{colors.achiote-shade}"
    rounded: "{rounded.button}"
    size: "2.5rem"
  track-row:
    backgroundColor: "{colors.achiote}"
    textColor: "{colors.hueso}"
    typography: "{typography.title}"
    padding: "0.55rem 0.15rem"
    height: "3.6rem"
  price:
    textColor: "{colors.calendula}"
    typography: "{typography.price}"
  bellows-strip:
    backgroundColor: "{colors.rejilla}"
    height: "14px"
  credits-call:
    textColor: "{colors.calendula}"
    typography: "{typography.headline}"
---

# Design System: Al Barril · Oye Bonita

## Overview

**Creative North Star: "El acordeón de la casa"**

La página es la contracarátula de un disco vallenato impresa en una sola tinta, y el objeto que la preside es un acordeón de botones dibujado a mano en SVG. Las tres hileras del teclado son los tres platos: tocar un plato aprieta el fuelle y enciende su hilera en oro. Todo lo demás es tipografía condensada sobre rojo achiote con grano de offset, sin fotos y sin tarjetas.

La densidad es de cartel: pocos elementos, enormes, en una sola columna en el teléfono. La lectura va de la lista numerada (nombre y precio) a las notas de cada plato y cierra con los créditos de la casa. El color vive en la tinta; el brillo vive en los materiales del instrumento (hueso, nácar, oro, rejilla negra) y en los precios.

Rechazo confirmado: la carta oscura de asadero con serif dorada, humo y tarjetas apiladas. El vinilo de la primera tirada también quedó atrás a pedido del usuario: no se leía vallenato.

**Key Characteristics:**
- Una sola tinta de fondo, rojo achiote, con grano de offset y viñeta en los bordes.
- Acordeón de botones SVG como objeto central, con fuelle que respira.
- Botón de nácar como marcador de cada plato; el activo se hunde en oro.
- Sofia Sans Extra Condensed en mayúsculas para todo lo que se elige; Sofia Sans para lo que se lee.
- Tira de fuelle negra con esquineros dorados como único separador ornamental.

## Colors

Una tinta roja en tres densidades, papel hueso para el texto y los materiales del acordeón como acentos.

### Primary
- **Rojo achiote** (achiote): fondo de toda la página y `theme-color`. Es la tinta única de la carátula.
- **Achiote hondo** (achiote-deep): letras sobre la placa dorada del acordeón y carril de la barra de scroll.
- **Achiote sombra** (achiote-shade): cifras dentro de los botones de nácar y texto sobre la selección dorada.

### Secondary
- **Caléndula** (calendula): el oro del logo. Precios, llamado final "Pídelo a tu mesero", hilera activa del teclado, botón hundido, placa y ribetes del acordeón, esquineros del fuelle, anillo de foco y subrayado del teléfono.

### Tertiary
- **Nácar** (nacar-light, nacar, nacar-edge): gradiente radial con luz arriba a la izquierda (36 % 30 %) que forma cada botón del teclado, el marcador de cada fila y la insignia de cada nota.
- **Rejilla** (rejilla): el negro del instrumento. Tablero de botones, anillo de la insignia de nota, fondo de la rejilla con rombos y del fuelle.

### Neutral
- **Hueso** (hueso): texto principal, títulos y el cuerpo del acordeón.
- **Hueso suave** (hueso-soft): texto secundario (acompañamientos, etiquetas de créditos, "Edición experimental", subtítulo).
- **Línea hueso** (hueso-line): filetes de 1px entre filas de la lista y sobre los créditos en pantalla ancha.

### Named Rules
**La Regla de la Tinta Única.** El fondo es achiote en toda la página; ninguna sección cambia de fondo ni lleva bloque de color propio. La profundidad sale del grano y la viñeta, no de otro tono.

**La Regla del Oro Grande.** La caléndula sobre achiote da 3.85:1: solo va en texto grande (precios desde 1.45rem a peso 800, el llamado final) o en piezas no textuales. Nunca en texto de lectura.

## Typography

**Display Font:** Sofia Sans Extra Condensed (con Arial Narrow, sans-serif), servida local, pesos 600 a 900.
**Body Font:** Sofia Sans (con system-ui, sans-serif), servida local, pesos 400 a 700.

**Character:** Una condensada negra de cartel de verbena que pide ser gritada, y su hermana de texto, cálida y legible a media luz. Misma familia, así que la pareja nunca choca.

### Hierarchy
- **Display** (900, clamp 5 a 9.5rem; 6.5 a 11rem en pantalla ancha; interlineado 0.8): "AL BARRIL", a todo el ancho, en una sola línea.
- **Headline** (900, clamp 3.4 a 5.75rem, 0.84): nombre de cada plato en sus notas, con `text-wrap: balance`. El llamado de créditos usa la misma voz (clamp 3 a 6rem, 0.86) en caléndula.
- **Headline-sm** (900, clamp 2.2 a 3.5rem, 0.9): título de sección "Nota por nota".
- **Title** (800, clamp 1.45 a 2rem, 1): nombre del plato en la lista.
- **Price** (800, mismo tamaño que Title; 2.1 a 2.75rem en las notas): cifras tabulares y de caja alta, siempre en caléndula.
- **Body** (500, 1.2rem, 1.42, máx. 36ch): la preparación del plato, texto literal del cliente.
- **Body-sm** (400, 1.05rem, 1.55, máx. 40ch): acompañamientos, en hueso suave; abre con "Acompañada de" en condensada 800 mayúscula.
- **Label** (700, 0.95rem, 0.08em, mayúsculas): etiquetas de créditos y la marca "Edición experimental" del encabezado.

### Named Rules
**La Regla de las Dos Voces.** Lo que se elige (títulos, platos, precios, números) va en la condensada y en mayúsculas; lo que se lee (preparación, acompañamientos, datos) va en Sofia Sans en caja normal. No se cruzan.

**La Regla de la Cifra Quieta.** Todo precio lleva `tabular-nums lining-nums`, para que la columna de la lista no baile.

## Layout

Una columna en el teléfono, dentro de un contenedor de 76rem máximo con margen lateral fluido (page). La primera pantalla, en 390x844, muestra logo y marca, "AL BARRIL", el acordeón y la lista completa con precios.

La retícula de margen numerado se repite en todo el menú: una columna de 2.6rem para el botón de nácar, un respiro de 0.6rem y el contenido. Las filas de la lista tienen 3.6rem de alto mínimo, cómodas para el pulgar.

El acordeón se desborda a la derecha (hasta 112vw, máximo 36rem) para que el teclado completo quede pegado al borde, como si el instrumento entrara a cuadro.

Desde 56rem la carátula pasa a dos columnas (1.05fr / 1fr): título, subtítulo y lista a la izquierda, acordeón a la derecha. Las tres notas se acomodan en tres columnas, la tira de fuelle entre notas desaparece y los créditos se parten en llamado y datos sobre un filete hueso.

Ritmo vertical: secciones separadas por un salto grande (section); notas con 2.75rem arriba y 3rem más la tira abajo.

## Elevation & Depth

Plano por defecto. La página no tiene superficies elevadas: la profundidad es física y pertenece solo al instrumento y a sus botones. El fondo gana cuerpo con grano fractal y una viñeta radial oscura en los bordes.

### Shadow Vocabulary
- **Botón en reposo** (`box-shadow: 0 0.12rem 0.25rem rgba(40, 8, 2, 0.45)`): el nácar de cada fila asoma sobre el papel.
- **Botón hundido** (`box-shadow: inset 0 0.14rem 0.3rem rgba(90, 40, 0, 0.55)`): el plato activo, oro presionado hacia adentro.
- **Insignia engastada** (`box-shadow: 0 0 0 3px #1b1413, 0 0.35rem 0.6rem -0.1rem rgba(40, 8, 2, 0.6)`): el botón de cada nota, montado en su anillo negro.
- **Sombra del fuelle** (`box-shadow: 0 0.3rem 0.5rem -0.2rem rgba(40, 8, 2, 0.5)`): la tira de fuelle sobre el papel.
- **Sombra del instrumento**: una elipse radial `rgba(45, 9, 3, 0.55)` bajo el acordeón.

### Named Rules
**La Regla del Objeto.** Solo los objetos del acordeón (botones, fuelle, instrumento) proyectan sombra. Texto, filas y secciones son tinta sobre papel y van planos.

## Shapes

Dos geometrías: el círculo del botón y el rectángulo recto de la página. Los botones de nácar son círculos perfectos (50 %); las filas, secciones y filetes no tienen radio. Las piezas del acordeón conservan los redondeos de un instrumento (12, 7 y 4 unidades del viewBox en cuerpo, ribete y rejilla). El único ornamento repetible es el rombo dorado: en la rejilla del acordeón y en los esquineros del fuelle. El anillo de foco tiene 2px de radio.

## Components

### Acordeón de botones (componente de firma)
SVG de 404 × 244, decorativo (`aria-hidden`). De izquierda a derecha: caja de bajos en hueso con ribete caléndula y rejilla negra de rombos dorados; fuelle de 24 pliegues alternando luz y sombra, con cintas hueso arriba y abajo y esquineros caléndula; caja de pitos con placa caléndula "OYE BONITA" y "LA CASA DEL VALLENATO" en achiote hondo; tablero negro con tres hileras de botones de nácar (10, 11 y 10) numeradas 1, 2, 3.
- **Reposo:** el fuelle respira (escala horizontal a 0.93 en 4.2s, ida y vuelta) y la caja de pitos lo acompaña; solo corre cuando el acordeón está en pantalla.
- **Activo:** la hilera del plato seleccionado se llena de caléndula (transición de 0.4s).
- **Al tocar un plato:** apretón de fuelle de 0.75s (a 0.82 y rebote a 1.03) y pasada por la hilera, cada botón se encoge a 0.72 con 38ms de desfase entre uno y otro.
- **Teléfono:** el plato que ocupa el centro de la pantalla enciende su hilera mientras se leen las notas; en pantalla ancha manda solo el toque.

### Botón de nácar
- **Forma:** círculo de 2.1rem en la lista, 2.5rem como insignia de nota.
- **Reposo:** gradiente de nácar con luz arriba a la izquierda, cifra condensada 900 en achiote sombra.
- **Activo (`aria-current`):** gradiente caléndula con luz abajo, sombra interior; se ve hundido. Transición de 0.35s.
- **Insignia de nota:** el mismo nácar engastado en un anillo negro de 3px.

### Lista de platos
- **Estructura:** fila completa como enlace: botón, nombre en Title hueso, precio en caléndula alineado a la derecha.
- **Separación:** filete hueso-line de 1px arriba de cada fila y al cierre de la lista.
- **Hover / toque:** velo achiote oscuro (`rgba(60, 12, 4, 0.18)` en hover, 0.24 al presionar), transición de 0.25s.
- **Acción:** marca el plato, aprieta el fuelle y a los 520ms desplaza a su nota y le pasa el foco.

### Tira de fuelle
Banda de 14px que se repite cada 16px: pliegue claro y oscuro, cinta hueso de 2px arriba y abajo, rombo caléndula partido en cada borde. Va bajo "Nota por nota" y bajo cada nota en el teléfono. Es el único separador decorativo del sistema.

### Notas del plato
Margen numerado con la insignia de nácar; luego nombre en Headline, precio grande en caléndula, preparación en Body (máx. 36ch) y acompañamientos en Body-sm hueso suave con la entrada en condensada mayúscula.

### Créditos
Llamado "Pídelo a tu mesero" en Headline caléndula y una lista de definiciones: etiqueta en Label hueso suave (columna de 6.5rem), dato en Sofia Sans 1rem. El teléfono se subraya en caléndula (1.5px, separación 0.25em).

### Foco
Anillo caléndula de 2px con 4px de separación en todo lo enfocable.

## Do's and Don'ts

### Do:
- **Do** dejar el fondo en achiote con su grano en toda la página.
- **Do** marcar cada plato con su botón de nácar y conservar la correspondencia plato = hilera del teclado.
- **Do** usar caléndula para precios, el llamado final y las partes metálicas del instrumento.
- **Do** separar con filetes hueso-line de 1px o con la tira de fuelle; nada más.
- **Do** respetar `prefers-reduced-motion`: sin respiración, sin apretón, sin pasada por la hilera, desplazamiento instantáneo.
- **Do** pausar las animaciones del acordeón cuando sale de pantalla.

### Don't:
- **Don't** usar caléndula en texto de lectura (contraste 3.85:1 sobre achiote).
- **Don't** introducir un segundo color de fondo, tarjetas o paneles con radio.
- **Don't** poner sombras en texto, filas o secciones; la sombra es solo del instrumento.
- **Don't** volver a la carta oscura de asadero: serif dorada, humo, tarjetas apiladas.
- **Don't** agregar fotos de platos ni ilustraciones ajenas al acordeón.
- **Don't** reemplazar el acordeón por otro objeto central (el vinilo ya se descartó por no leerse vallenato).
