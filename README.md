# Libros Tec

Sitio web de catálogo y presentación de **Libros Tec**: manuales integrales de ingeniería y marketing digital, y la novela *Nueva Nación VI: Crónica de un gobierno improbable*, del autor Andrés Felipe Osorio Quintero.

La página fue creada con **HTML5, CSS3 y JavaScript** puro, sin frameworks ni librerías externas. Es responsive y utiliza una paleta de fondo blanco con azules cielo.

## Estructura del proyecto

```
libros-tec/
├── index.html
├── styles.css
├── script.js
├── README.md
└── img/
    ├── logo.jpeg
    ├── software.png
    ├── frontend.png
    ├── backend.png
    ├── datos.png
    ├── marketing.png
    ├── nn-portada.jpg
    ├── nn-contraportada.png
    └── qr-instagram.jpeg
```

## Secciones del sitio

1. Inicio con portadas animadas y contadores
2. Catálogo filtrable y con buscador
3. Laboratorio interactivo con cinco demostraciones
4. Presentación de la novela con portada giratoria
5. Cómo comprar
6. Preguntas frecuentes
7. Instagram y código QR
8. Sobre el autor

## Tecnologías utilizadas

### HTML5

Etiquetas principales:

| Etiqueta | Uso |
|---|---|
| `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>` | Estructura semántica |
| `<h1>` a `<h5>`, `<p>`, `<ul>`, `<li>` | Contenido textual |
| `<img>` con `alt` y `loading="lazy"` | Portadas, logo y QR |
| `<button>`, `<input>`, `<select>`, `<label>` | Controles interactivos |
| `<details>` y `<summary>` | Acordeón de preguntas frecuentes |
| `<table>`, `<thead>`, `<tbody>` | Tabla de datos del laboratorio |
| `<pre>` | Bloques de código y consola |
| `<meta name="viewport">` | Diseño responsive |
| `<link>` y `<script>` | Enlace de hoja de estilos, fuentes y script |

Otros recursos: atributos `data-*`, atributos ARIA (`aria-label`, `aria-expanded`, `aria-modal`), enlaces con `target="_blank"` y `rel="noopener"`.

### CSS3

- **Variables personalizadas** en `:root` (`--sky`, `--blue`, `--navy`, `--shadow`, `--r`)
- **Selectores**: de elemento, clase, id, descendiente, hijo directo, atributo (`input[type=range]`, `details[open]`), pseudoclases (`:hover`, `:focus`, `:nth-child`) y pseudoelementos (`::after`, `::before`)
- **Diseño**: Flexbox y CSS Grid con `repeat(auto-fill, minmax())`
- **Funciones**: `clamp()`, `linear-gradient()`, `hsl()`, `rgba()`, `url()`
- **Efectos**: `transition`, `@keyframes`, `transform` (`rotate`, `translate`, `scale`, `rotateY`), `perspective`, `backdrop-filter`, `filter: blur()`
- **Posicionamiento**: `sticky`, `fixed`, `absolute`
- **Responsive**: media queries en 900 px y 520 px, y `prefers-reduced-motion`
- **Tipografías**: Poppins e Inter desde Google Fonts

### JavaScript

- **Variables y constantes**: `const`, `let`, arreglos de objetos (`books`, `sdlc`, `ventas`) y objetos (`db`, `principles`)
- **Funciones**: declaradas y flecha, funciones auxiliares `$` y `$$` sobre `querySelector`
- **DOM**: `querySelector`, `querySelectorAll`, `classList`, `innerHTML`, `textContent`, `dataset`, `setAttribute`
- **Eventos**: `DOMContentLoaded`, `click`, `input`, `change`, `scroll`, `keydown`, `toggle`
- **Métodos de arreglos**: `map`, `filter`, `find`, `reduce`, `sort`, `forEach`, `join`
- **Plantillas literales** para generar tarjetas y tablas
- **APIs del navegador**: `IntersectionObserver`, `Clipboard API`, `setTimeout`, `setInterval`, `scrollTo`
- **Utilidades**: `JSON.stringify`, `toLocaleString`, `Math.max` y `Math.round`
- `'use strict'` y manejo de errores con `try / catch`

## Funcionalidades interactivas

- Menú hamburguesa en móviles y resaltado de la sección activa
- Barra de progreso de lectura y botón para volver arriba
- Animaciones de aparición al hacer scroll y contadores animados
- Catálogo con filtros por categoría, búsqueda en tiempo real y ventana modal con enlaces de compra
- Ciclo de vida del software con pasos navegables
- Taller de CSS en vivo con generación de código y botón de copiar
- Simulador de API REST con códigos de estado HTTP
- Consulta de datos con filtros, orden, SQL generado y agregaciones
- Calculadora de embudo de marketing
- Portada y contraportada giratorias de la novela y selector de principios
- Acordeón de preguntas frecuentes

## Ejecución

1. Clonar o descargar el repositorio.
2. Abrir `index.html` en un navegador o servirlo con cualquier servidor estático.

No requiere instalación de dependencias.

## Autor

**Andrés Felipe Osorio Quintero**, ingeniero de software, docente y escritor.

- SODEVWEB: https://andresfelipeoq.github.io/sodevweb/
- Portafolio de cursos: https://andresfelipeoq.github.io/Portafolio-de-Cursos/
- Instagram: https://www.instagram.com/libros_tec
