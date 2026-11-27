# Portfolio Web Personal — Manu (devManuD)

[![GitHub Pages](https://img.shields.io/badge/Deploy-GitHub_Pages-141413?style=flat-square&logo=githubpages&logoColor=white)](https://mdpozo.github.io/)
[![HTML5](https://img.shields.io/badge/HTML5-Semántico-C83E2B?style=flat-square&logo=html5&logoColor=white)](https://developer.mozilla.org/es/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-Grid_%26_Variables-141413?style=flat-square&logo=css3&logoColor=white)](https://developer.mozilla.org/es/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-Vanilla_ES6+-141413?style=flat-square&logo=javascript&logoColor=white)](https://developer.mozilla.org/es/docs/Web/JavaScript)

---

## Propósito y Perfil a Proyectar

Este repositorio contiene el código fuente de mi **sitio web portfolio personal**, diseñado y programado desde cero para ser publicado en **GitHub Pages** (`https://mdpozo.github.io/`).

Está concebido como carta de presentación ante agencias de marketing digital, estudios de diseño de interfaces y consultoras tecnológicas (con foco especial en Cáceres y Extremadura, así como en equipos remotos) para mi incorporación a las **prácticas de FCT de 2º de Desarrollo de Aplicaciones Multiplataforma (DAM)**.

### Propuesta de Valor Híbrida
- **Titulado en Imagen y Diseño Gráfico:** Criterio tipográfico, composición editorial, jerarquía visual, diseño de sistemas y maquetación al píxel.
- **Estudiante de 2º de DAM:** Arquitectura de software limpia, patrones de diseño (MVC, MVVM, DAO), componentes modulares y versatilidad multiplataforma (TypeScript, Kotlin Compose, Flutter, JavaFX, Python Odoo).

---

## Decisiones de Diseño UI/UX & Dirección de Arte

La interfaz adopta una estética **Editorial Suiza & Estudio de Diseño / Ingeniería**, alejada de tarjetas genéricas redondeadas y degradados de plantilla, estructurando el contenido mediante retícula asimétrica, espacio negativo y filetes divisorios (`1px solid`), con soporte dual de temas (Modo Claro por defecto + Modo Oscuro mediante selector en cabecera).

### 1. Paleta Cromática y Tokens de Diseño
- **Modo Claro (Papel & Tinta, predeterminado):**
  - **Fondo Base (`#F5F3EE`):** Tono papel cálido hueso.
  - **Superficie Secundaria (`#ECE9E1` / `#FAF9F5`):** Contraste sutil sin sombras difuminadas.
  - **Texto Principal (`#141413`) y Secundario (`#4D4C48`):** Tinta carbón para lectura cómoda.
  - **Acento Único (`#C83E2B`):** Bermellón internacional para foco editorial y estados activos.
- **Modo Oscuro (Grafito & Papel):**
  - **Fondo Base (`#111110`):** Grafito mate con superficies en `#181816`.
  - **Texto (`#F2EFE9`) y Acento (`#FF5A3C`):** Alto contraste sin saturación excesiva.
- **Selector de Tema:** Alternancia instantánea con persistencia en `localStorage` y script inline anti-FOUT en `<head>`.

### 2. Jerarquía Tipográfica
- **Space Grotesk:** Titulares y estructura principal con tracking ajustado (`-0.03em` / `-0.04em`).
- **Instrument Serif (Italic):** Acento editorial puntual en el titular principal.
- **Inter:** Cuerpo de texto y descripciones técnicas.
- **JetBrains Mono:** Índices numéricos (`01`, `02`), etiquetas técnicas y metadatos.

### 3. Componentes e Interactividad
- **Hero Asimétrico de 12 Columnas:** Titular dominante junto a bloque lateral de perfil y franja de 3 disciplinas separadas por filetes.
- **Proyectos con Jerarquía Visual:** Proyecto destacado (**QuestFit**) en formato horizontal a ancho completo seguido de cuadrícula editorial (**A Punto**, **Alquiler de Patinetes**, **MercatoWeb**) con filtro tipográfico por categoría.
- **Perfil Híbrido (El Puente Diseño + Código):** Columna izquierda fija (`sticky`) y filas horizontales con listas de definición (`<dl>`).
- **Modal Ficha Técnica (WAI-ARIA):** Dossier desplegable con soporte de teclado (`Esc`) y foco accesible.
- **Copia de Email al Portapapeles:** Botón directo con notificación *toast*.

---

## Rendimiento & SEO Técnico (WPO)

- **Cero frameworks CSS/JS:** HTML5 semántico, CSS3 moderno y JavaScript Vanilla ES6+.
- **Metadatos Open Graph & Twitter Cards:** Previsualizaciones preparadas para LinkedIn y mensajería.
- **Assets Vectoriales (SVG):** Mockups y favicon escalables sin pérdida de nitidez.

---

## Estructura del Proyecto

```plaintext
PortfolioWeb/
├── assets/
│   ├── cv/                          # Currículum descargable
│   │   ├── CV_Manuel_Pozo_DAM.pdf
│   │   └── README.md
│   └── img/                         # Recursos gráficos vectoriales (SVG)
│       ├── favicon.svg
│       ├── og-preview.svg
│       ├── proyecto-questfit.svg
│       ├── proyecto-todolist.svg
│       ├── proyecto-patinetes.svg
│       └── proyecto-mercatoweb.svg
├── css/
│   └── styles.css                   # Sistema editorial, tokens light/dark y responsive
├── js/
│   └── main.js                      # Tema, menú móvil, filtros, modal y clipboard
├── .gitignore
├── index.html
└── README.md
```

---

## Despliegue en GitHub Pages (`mdpozo.github.io`)

El repositorio está conectado a `https://github.com/mdpozo/mdpozo.github.io.git` en la rama `main`:

```bash
git add .
git commit -m "chore: actualizar portfolio"
git push origin main
```

---

<div align="center">
  <sub>Diseñado y programado por <b>Manuel Pozo (devManuD)</b> · Cáceres, España.</sub>
</div>
