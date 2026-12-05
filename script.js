/**
 * ============================================================================
 * PORTFOLIO RETRO WINDOWS XP — MANUEL DELGADO (devManuD)
 * JavaScript Vanilla (ES6+) en local, sin dependencias externas.
 * ============================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  initProfilePlayer();
  initWindowControls();
  initStartMenu();
  initProjectModal();
  initContactModal();
  initDesktopShortcuts();
  initXpClock();
});

/* --------------------------------------------------------------------------
 * 1. REPRODUCTOR DE PERFIL HÍBRIDO (VENTANA VERDE)
 * -------------------------------------------------------------------------- */
const profileSlides = [
  { label: 'HTML · CSS · JS · PORTFOLIO RETRO', pct: 100, progress: 25, left: 'UI/UX', right: 'CODE' },
  { label: 'FRONTEND: TYPESCRIPT · REACT · CSS3', pct: 95, progress: 50, left: 'WEB', right: 'WPO' },
  { label: 'MULTIPLATAFORMA: KOTLIN · FLUTTER · JAVAFX', pct: 90, progress: 75, left: 'MOBILE', right: 'DESK' },
  { label: 'PYTHON · SQL · ODOO · POSTGRES', pct: 100, progress: 100, left: 'DATA', right: 'DAM' }
];

function initProfilePlayer() {
  const lcdTitle = document.getElementById('lcdTitle');
  const lcdIndex = document.getElementById('lcdIndex');
  const profileBarFill = document.getElementById('profileBarFill');
  const profilePct = document.getElementById('profilePct');
  const progressFill = document.getElementById('progressFill');
  const progressThumb = document.getElementById('progressThumb');
  const progressLeft = document.getElementById('progressLeft');
  const progressRight = document.getElementById('progressRight');
  const playToggleBtn = document.getElementById('playToggleBtn');
  const heartBtn = document.getElementById('heartBtn');

  if (!lcdTitle) return;

  let current = 0;
  let playing = true;
  let timer = null;

  function renderSlide(idx) {
    current = (idx + profileSlides.length) % profileSlides.length;
    const item = profileSlides[current];
    lcdTitle.textContent = item.label;
    lcdIndex.textContent = `${current + 1}/${profileSlides.length}`;
    profileBarFill.style.width = `${item.pct}%`;
    profilePct.textContent = `${item.pct}%`;
    progressFill.style.width = `${item.progress}%`;
    progressThumb.style.left = `calc(${item.progress}% - 5px)`;
    progressLeft.textContent = item.left;
    progressRight.textContent = item.right;
  }

  function startAuto() {
    clearInterval(timer);
    if (playing) {
      timer = setInterval(() => renderSlide(current + 1), 3500);
    }
  }

  document.getElementById('prevSlideBtn')?.addEventListener('click', () => renderSlide(current - 1));
  document.getElementById('nextSlideBtn')?.addEventListener('click', () => renderSlide(current + 1));
  document.getElementById('prevTrackBtn')?.addEventListener('click', () => renderSlide(current - 1));
  document.getElementById('nextTrackBtn')?.addEventListener('click', () => renderSlide(current + 1));

  playToggleBtn?.addEventListener('click', () => {
    playing = !playing;
    playToggleBtn.textContent = playing ? '▶' : '❚❚';
    startAuto();
  });

  heartBtn?.addEventListener('click', () => {
    heartBtn.classList.toggle('liked');
    showToast(heartBtn.classList.contains('liked') ? '¡Perfil añadido a favoritos!' : 'Eliminado de favoritos');
  });

  renderSlide(0);
  startAuto();
}

/* --------------------------------------------------------------------------
 * 2. CONTROLES DE VENTANA (MINIMIZAR, MAXIMIZAR, CERRAR Y TASKBAR)
 * -------------------------------------------------------------------------- */
function initWindowControls() {
  const tabs = document.querySelectorAll('.xp-task-tab');

  function syncTab(winName, isVisible) {
    const tab = document.querySelector(`.xp-task-tab[data-task="${winName}"]`);
    if (tab) tab.classList.toggle('active', isVisible);
  }

  document.querySelectorAll('.win-ctrl-btn[data-action]').forEach(btn => {
    btn.addEventListener('click', () => {
      const action = btn.getAttribute('data-action');
      const target = btn.getAttribute('data-target');
      const win = document.getElementById(`win-${target}`);
      if (!win) return;

      if (action === 'minimize' || action === 'close') {
        win.classList.remove('is-maximized');
        win.classList.add('is-hidden');
        syncTab(target, false);
      } else if (action === 'maximize') {
        win.classList.toggle('is-maximized');
      }
    });
  });

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.getAttribute('data-task');
      const win = document.getElementById(`win-${target}`);
      if (!win) return;
      const hidden = win.classList.toggle('is-hidden');
      syncTab(target, !hidden);
    });
  });
}

function showWindow(target) {
  const win = document.getElementById(`win-${target}`);
  const tab = document.querySelector(`.xp-task-tab[data-task="${target}"]`);
  if (win) win.classList.remove('is-hidden');
  if (tab) tab.classList.add('active');
}

/* --------------------------------------------------------------------------
 * 3. MENÚ START DE WINDOWS XP
 * -------------------------------------------------------------------------- */
function initStartMenu() {
  const startBtn = document.getElementById('startBtn');
  const startMenu = document.getElementById('startMenu');
  if (!startBtn || !startMenu) return;

  startBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const open = startMenu.classList.toggle('open');
    startBtn.setAttribute('aria-expanded', String(open));
    startMenu.setAttribute('aria-hidden', String(!open));
  });

  function closeStartMenu() {
    startMenu.classList.remove('open');
    startBtn.setAttribute('aria-expanded', 'false');
    startMenu.setAttribute('aria-hidden', 'true');
  }

  document.querySelectorAll('[data-open-window]').forEach(btn => {
    btn.addEventListener('click', () => {
      showWindow(btn.getAttribute('data-open-window'));
      closeStartMenu();
    });
  });

  document.addEventListener('click', (e) => {
    if (!startMenu.contains(e.target) && e.target !== startBtn) {
      closeStartMenu();
    }
  });
}

/* --------------------------------------------------------------------------
 * 4. DATOS Y MODAL DE PROYECTOS + STACK
 * -------------------------------------------------------------------------- */
const projectsData = {
  questfit: {
    title: 'QuestFit',
    category: 'React 19 · TypeScript · Tailwind v4 · Capacitor Android',
    image: 'assets/img/proyecto-questfit.svg',
    summary: 'Aplicación híbrida orientada al fitness que gamifica el esfuerzo físico transformando rutinas deportivas en misiones de rol (RPG), con Puntos de Experiencia (EXP), oro virtual, radar de atributos y subidas de nivel.',
    uiDecisions: 'Diseño Dark Fantasy optimizado para paneles OLED, contraste alto, sistema de tokens en Obsidian y Parchment, componentes atómicos sobre Radix UI y retroalimentación háptica nativa con Capacitor.',
    architecture: 'Arquitectura desacoplada en React 19 + TypeScript con Vite. Context API para la centralización del estado de progresión, persistencia reactiva local y empaquetado nativo Android con Capacitor 8.',
    github: 'https://github.com/mdpozo/Gremio',
    tags: ['React 19', 'TypeScript', 'Tailwind v4', 'Capacitor 8', 'Radix UI']
  },
  todolist: {
    title: 'A Punto (ToDoList)',
    category: 'Flutter 3 · Dart · Material 3 · Google Calendar Cloud API',
    image: 'assets/img/proyecto-todolist.svg',
    summary: 'Gestor de tareas y productividad multiplataforma que centraliza el flujo de trabajo diario y sincroniza eventos directamente con la cuenta de Google Calendar mediante OAuth2.',
    uiDecisions: 'Diseño basado en Material Design 3 con jerarquía tipográfica limpia, micro-badges semánticos para prioridad (Baja, Media, Alta), modo oscuro nativo y métricas de progreso.',
    architecture: 'Patrón desacoplado por capas: UI reactiva modular, gestión de estado con TaskStore (ChangeNotifier), persistencia local en SharedPreferences y servicio cloud GoogleCalendarService con OAuth2.',
    github: 'https://github.com/mdpozo/a-punto-task-manager',
    tags: ['Flutter 3', 'Dart', 'Material 3', 'Google Calendar API', 'OAuth2']
  },
  patinetes: {
    title: 'EcoScoot / Alquiler de Patinetes',
    category: 'Java 21 · JavaFX · Arquitectura Modular (MVC + DAO)',
    image: 'assets/img/proyecto-patinetes.svg',
    summary: 'Plataforma desktop integral para la monitorización, telemetría y facturación de una flota urbana de patinetes eléctricos.',
    uiDecisions: 'Interfaz desktop profesional inspirada en dashboards de logística moderna, indicadores cromáticos de batería y tablas interactivas con estados dinámicos.',
    architecture: 'Patrón Modelo-Vista-Controlador (MVC) estricto junto al patrón DAO (Data Access Object) para independizar el acceso a datos. Interfaz desacoplada con FXML y CSS modular.',
    github: 'https://github.com/mdpozo/alquiler-patinetes-javafx',
    tags: ['Java 21', 'JavaFX', 'MVC', 'DAO', 'Desktop UI']
  },
  mercatoweb: {
    title: 'MercatoWeb',
    category: 'HTML5 · CSS3 Grid · Diseño Responsive · WPO',
    image: 'assets/img/proyecto-mercatoweb.svg',
    summary: 'Catálogo de comercio electrónico moderno y adaptable a cualquier resolución, desarrollado con foco prioritario en rendimiento (WPO) y maquetación avanzada sin frameworks pesados.',
    uiDecisions: 'Maquetación basada en CSS Grid bidimensional y Flexbox, microinteracciones de hover sutiles y jerarquía visual orientada a la conversión.',
    architecture: 'HTML5 100% semántico para SEO técnico, variables CSS nativas y JavaScript Vanilla para interactividad ágil sin tiempos de carga innecesarios.',
    github: 'https://github.com/mdpozo/MercatoWeb',
    tags: ['HTML5 Semántico', 'CSS Grid', 'Responsive', 'WPO & SEO', 'JS Vanilla']
  },
  stackDesign: {
    title: 'Diseño Gráfico & UI/UX',
    category: 'CFGS en Iluminación, Captación y Tratamiento de la Imagen',
    image: '',
    summary: 'Combino formación en imagen y diseño con desarrollo de interfaces, cuidando composición, jerarquía visual, consistencia y usabilidad.',
    uiDecisions: 'Sistemas de diseño con escalas tipográficas, tokens de color contrastados, accesibilidad y rejillas consistentes.',
    architecture: 'Figma (Auto-layout y componentes), Adobe Illustrator, Photoshop e InDesign para activos vectoriales, SVG y composición editorial.',
    github: 'https://github.com/mdpozo',
    tags: ['Figma', 'Illustrator', 'Photoshop', 'InDesign', 'Design Systems']
  },
  stackCode: {
    title: 'Stack Multiplataforma (2º DAM)',
    category: 'Web · Móvil · Escritorio · ERP & Datos',
    image: '',
    summary: 'Estudiante de Desarrollo de Aplicaciones Multiplataforma (DAM), con formación previa en Sistemas Microinformáticos y Redes.',
    uiDecisions: 'Fidelidad exacta al diseño aprobado en Figma, optimización WPO/SEO y componentización reutilizable.',
    architecture: 'TypeScript, React 19, Kotlin (Jetpack Compose), Flutter/Dart, Java 21 (JavaFX MVC/DAO), Python (Odoo), SQL/PostgreSQL y Git.',
    github: 'https://github.com/mdpozo',
    tags: ['TypeScript', 'React 19', 'Kotlin', 'Java 21', 'Flutter', 'Python/Odoo']
  }
};

function initProjectModal() {
  const modal = document.getElementById('projectModal');
  const closeTop = document.getElementById('closeProjectModal');
  const closeBtn = document.getElementById('closeProjectModalBtn');
  if (!modal) return;

  const modalTopTitle = document.getElementById('modalTopTitle');
  const modalTitle = document.getElementById('modalTitle');
  const modalCategory = document.getElementById('modalCategory');
  const modalImageBox = document.getElementById('modalImageBox');
  const modalImg = document.getElementById('modalImg');
  const modalSummary = document.getElementById('modalSummary');
  const modalUi = document.getElementById('modalUi');
  const modalArch = document.getElementById('modalArch');
  const modalTags = document.getElementById('modalTags');
  const modalGithub = document.getElementById('modalGithub');

  function openProject(id) {
    const data = projectsData[id];
    if (!data) return;

    modalTopTitle.textContent = `${data.title} — Propiedades`;
    modalTitle.textContent = data.title;
    modalCategory.textContent = data.category;
    modalSummary.textContent = data.summary;
    modalUi.textContent = data.uiDecisions;
    modalArch.textContent = data.architecture;
    modalGithub.href = data.github;

    if (data.image) {
      modalImg.src = data.image;
      modalImg.alt = data.title;
      modalImageBox.style.display = 'flex';
    } else {
      modalImageBox.style.display = 'none';
    }

    modalTags.innerHTML = '';
    data.tags.forEach(tag => {
      const span = document.createElement('span');
      span.className = 'win-border-inset win-tag pixel-text';
      span.textContent = tag;
      modalTags.appendChild(span);
    });

    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
  }

  function closeProject() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
  }

  document.querySelectorAll('.open-modal-btn').forEach(el => {
    el.addEventListener('click', (e) => {
      if (e.target.closest('.tour-btn')) return;
      e.stopPropagation();
      openProject(el.getAttribute('data-project'));
    });
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openProject(el.getAttribute('data-project'));
      }
    });
  });

  closeTop?.addEventListener('click', closeProject);
  closeBtn?.addEventListener('click', closeProject);
  modal.addEventListener('click', (e) => { if (e.target === modal) closeProject(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeProject(); });
}

/* --------------------------------------------------------------------------
 * 5. MODAL CONTACTO / SYSTEM LOGIN Y COPIA DE EMAIL
 * -------------------------------------------------------------------------- */
function initContactModal() {
  const modal = document.getElementById('contactModal');
  const closeBtn = document.getElementById('closeContactModal');
  const copyBtn = document.getElementById('copyEmailBtn');
  if (!modal) return;

  function openContact() {
    const startMenu = document.getElementById('startMenu');
    const startBtn = document.getElementById('startBtn');
    startMenu?.classList.remove('open');
    startMenu?.setAttribute('aria-hidden', 'true');
    startBtn?.setAttribute('aria-expanded', 'false');
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
  }

  function closeContact() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
  }

  document.querySelectorAll('.open-contact-btn').forEach(btn => {
    btn.addEventListener('click', openContact);
  });

  closeBtn?.addEventListener('click', closeContact);
  modal.addEventListener('click', (e) => { if (e.target === modal) closeContact(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeContact(); });

  copyBtn?.addEventListener('click', copyEmail);
}

async function copyEmail() {
  const email = 'mdpozo04@gmail.com';
  let copied = false;

  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(email);
      copied = true;
    }
  } catch (error) {
    console.error('No se pudo copiar el email con Clipboard API; se probará el método alternativo.', error);
  }

  if (!copied) {
    const input = document.createElement('input');
    input.value = email;
    input.setAttribute('readonly', '');
    input.style.position = 'fixed';
    input.style.opacity = '0';
    document.body.appendChild(input);

    try {
      input.select();
      copied = document.execCommand('copy');
      if (!copied) {
        console.error('El navegador rechazó la copia alternativa del email.');
      }
    } catch (error) {
      console.error('Falló el método alternativo para copiar el email.', error);
    } finally {
      input.remove();
    }
  }

  showToast(copied ? `¡Email copiado: ${email}!` : `No se pudo copiar. Email: ${email}`);
}

let toastTimeoutId;

function showToast(msg) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimeoutId);
  toastTimeoutId = setTimeout(() => toast.classList.remove('show'), 3000);
}

/* --------------------------------------------------------------------------
 * 6. ICONOS DE ESCRITORIO (MI PC, PAPELERA, SAVE.EXE)
 * -------------------------------------------------------------------------- */
function initDesktopShortcuts() {
  const infoModal = document.getElementById('infoModal');
  const infoTitle = document.getElementById('infoModalTitle');
  const infoBody = document.getElementById('infoModalBody');
  const closeTop = document.getElementById('closeInfoModal');
  const closeBtn = document.getElementById('closeInfoModalBtn');

  function openInfo(title, html) {
    if (!infoModal) return;
    infoTitle.textContent = title;
    infoBody.innerHTML = html;
    infoModal.classList.add('open');
    infoModal.setAttribute('aria-hidden', 'false');
  }

  function closeInfo() {
    infoModal?.classList.remove('open');
    infoModal?.setAttribute('aria-hidden', 'true');
  }

  document.getElementById('iconAbout')?.addEventListener('click', () => {
    openInfo(
      'Mi PC — Perfil Híbrido (devManuD)',
      `<p class="pixel-text win-modal-label">MANUEL DELGADO (@mdpozo)</p>
       <p class="pixel-text win-modal-text">Estudiante de Desarrollo de Aplicaciones Multiplataforma (DAM), con formación previa en Sistemas Microinformáticos y Redes y en Iluminación, Captación y Tratamiento de la Imagen.</p>
       <p class="pixel-text win-modal-label">EL PUENTE DISEÑO + CÓDIGO:</p>
       <p class="pixel-text win-modal-text">Maquetador y Diseñador Gráfico en Academia de Formación (2024–actualidad) y Ayudante/Estudiante en Prácticas en Revelate. Experiencia en soporte técnico, atención al cliente y desarrollo de interfaces.</p>`
    );
  });

  document.getElementById('iconRecycle')?.addEventListener('click', () => {
    openInfo(
      'Papelera de reciclaje',
      `<p class="pixel-text win-modal-label">ARCHIVOS ELIMINADOS (3):</p>
       <p class="pixel-text win-modal-text">• bug_en_produccion_final_v2.log (0 KB)</p>
       <p class="pixel-text win-modal-text">• diseno_sin_contraste.psd (Eliminado)</p>
       <p class="pixel-text win-modal-text">• codigo_espagueti.js (Refactorizado a MVC)</p>`
    );
  });

  document.getElementById('iconSaveEmail')?.addEventListener('click', copyEmail);

  closeTop?.addEventListener('click', closeInfo);
  closeBtn?.addEventListener('click', closeInfo);
  infoModal?.addEventListener('click', (e) => { if (e.target === infoModal) closeInfo(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeInfo(); });
}

/* --------------------------------------------------------------------------
 * 7. RELOJ EN VIVO DE LA BARRA DE TAREAS
 * -------------------------------------------------------------------------- */
function initXpClock() {
  const clock = document.getElementById('xpClock');
  if (!clock) return;

  function update() {
    const now = new Date();
    clock.textContent = now.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });
  }
  update();
  setInterval(update, 15000);
}
