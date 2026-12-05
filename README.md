# Portfolio Web Personal — Manuel Delgado (devManuD)

[![GitHub Pages](https://img.shields.io/badge/Deploy-GitHub_Pages-141413?style=flat-square&logo=githubpages&logoColor=white)](https://mdpozo.github.io/)
[![HTML5](https://img.shields.io/badge/HTML5-Semántico-C83E2B?style=flat-square&logo=html5&logoColor=white)](https://developer.mozilla.org/es/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-Grid_%26_Variables-141413?style=flat-square&logo=css3&logoColor=white)](https://developer.mozilla.org/es/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-Vanilla_ES6+-141413?style=flat-square&logo=javascript&logoColor=white)](https://developer.mozilla.org/es/docs/Web/JavaScript)

---

## Propósito y Perfil a Proyectar

Este repositorio contiene el código de mi portfolio estático, publicado en **GitHub Pages** (`https://mdpozo.github.io/`). Se puede abrir directamente desde `index.html`, sin instalar dependencias ni ejecutar un proceso de compilación.

Está concebido como carta de presentación para prácticas de **Desarrollo de Aplicaciones Multiplataforma (DAM)** en Cáceres o en remoto.

### Perfil
- **Manuel Delgado (@mdpozo / devManuD):** estudiante de DAM, con formación en Sistemas Microinformáticos y Redes e Iluminación, Captación y Tratamiento de la Imagen.
- **Experiencia:** maquetación y diseño gráfico, soporte técnico, atención al cliente y desarrollo de interfaces.
- **Contacto:** Cáceres · `mdpozo04@gmail.com` · GitHub `@mdpozo` · LinkedIn `/in/manu-dev-dam`.

---

## Decisiones de Diseño UI/UX & Dirección de Arte

La interfaz recrea un escritorio Windows 95/98/XP a partir de la referencia visual: fondo azul/verde, cabecera centrada, iconos de escritorio y ventanas biseladas en dos columnas.

### Sistema visual
- Paleta clásica: `#245EDC`, `#c0c0c0`, `#000080`, `#808080` y `#dfdfdf`.
- Tipografía pixel VT323 cargada desde Google Fonts, con fuentes de sistema como fallback.
- Componentes `.pixel-text`, `.win-border-outset`, `.win-border-inset`, `.win-button`, `.rainbow-outline-button` y `.hatched-pattern`.
- Ventanas con barras azul, verde y roja; scrollbar 3D y barra de tareas fija estilo Windows XP.

### Ventanas e interactividad
- Perfil tipo reproductor, lista scrolleable de proyectos y cuadrícula de tres columnas para skills y destacados.
- Fichas técnicas modales, contacto directo y copia de email.
- Botones de minimizar, maximizar y cerrar; menú Inicio para restaurar ventanas; reloj local en vivo.
- Accesos de escritorio a Sobre mí, GitHub, LinkedIn, CV, Papelera (easter egg) y `save.exe`.

---

## Rendimiento & SEO Técnico (WPO)

- **Cero frameworks o compilación:** HTML5, CSS3 y JavaScript vanilla; no usa Next.js, React ni dependencias JavaScript.
- **Funcionamiento local:** abrir `index.html` o publicar la carpeta en GitHub Pages. VT323 usa Google Fonts cuando hay conexión; existe fallback de sistema.
- **Metadatos Open Graph & Twitter Cards:** Previsualizaciones preparadas para LinkedIn y mensajería.
- **Assets Vectoriales (SVG):** Mockups y favicon escalables sin pérdida de nitidez.

---

## Estructura del Proyecto

```plaintext
PortfolioWeb/
├── assets/
│   ├── cv/                          # Currículum descargable
│   │   ├── CV_Manuel_Delgado_DAM.pdf
│   │   └── README.md
│   └── img/                         # Recursos gráficos vectoriales (SVG)
│       ├── favicon.svg
│       ├── og-preview.svg
│       ├── proyecto-gremio.svg
│       ├── proyecto-questfit.svg
│       ├── proyecto-todolist.svg
│       ├── proyecto-patinetes.svg
│       └── proyecto-mercatoweb.svg
├── .gitignore
├── index.html
├── style.css                        # Escritorio retro y diseño responsive
├── script.js                        # Ventanas, menú, modales, reloj y portapapeles
└── README.md
```

Las fechas de las fichas de proyectos corresponden a la creación de sus repositorios GitHub.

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
  <sub>Diseñado y programado por <b>Manuel Delgado (devManuD)</b> · Cáceres, España.</sub>
</div>
