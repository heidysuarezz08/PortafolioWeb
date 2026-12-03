/* =========================================================
   ANTONELLA.DEV — SCRIPT
   Vanilla JS (ES6+), modular, sin dependencias externas.
========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  initLoader();
  initActivities();
  initYear();
  initParticles();
  initCustomCursor();
  initScrollProgress();
  initNavbar();
  initMobileMenu();
  initScrollSpy();
  initRevealOnScroll();
  initHeroTerminal();
  initHeroObject();
  initMagneticButtons();
  initBackToTop();
  initContactForm();
});

/* ---------- Loader ---------- */
function initLoader(){
  const loader = document.getElementById('loader');
  const textEl = document.getElementById('loaderText');
  const barFill = document.getElementById('loaderBarFill');
  const lines = ['booting antonella.dev', 'cargando módulos...', 'listo.'];
  let i = 0, char = 0;

  function typeLine(){
    if (i >= lines.length){
      barFill.style.width = '100%';
      setTimeout(() => {
        loader.classList.add('is-hidden');
        document.body.style.overflow = '';
      }, 400);
      return;
    }
    const line = lines[i];
    if (char <= line.length){
      textEl.textContent = line.slice(0, char);
      barFill.style.width = `${Math.round(((i + char / line.length) / lines.length) * 100)}%`;
      char++;
      setTimeout(typeLine, 28);
    } else {
      char = 0; i++;
      setTimeout(typeLine, 260);
    }
  }

  document.body.style.overflow = 'hidden';
  typeLine();

  // Failsafe: never trap the user on the loader
  setTimeout(() => {
    loader.classList.add('is-hidden');
    document.body.style.overflow = '';
  }, 4000);
}

/* ---------- Footer year ---------- */
function initYear(){
  const el = document.getElementById('year');
  if (el) el.textContent = new Date().getFullYear();
}

/* ---------- Ambient particle field ---------- */
function initParticles(){
  const canvas = document.getElementById('particles');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let particles = [];
  let w, h;

  function resize(){
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  }

  function createParticles(){
    const count = Math.min(70, Math.floor((w * h) / 22000));
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 1.6 + 0.4,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
      alpha: Math.random() * 0.5 + 0.15
    }));
  }

  function tick(){
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#a78bfa';
    particles.forEach(p => {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0) p.x = w; if (p.x > w) p.x = 0;
      if (p.y < 0) p.y = h; if (p.y > h) p.y = 0;
      ctx.globalAlpha = p.alpha;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.globalAlpha = 1;
    requestAnimationFrame(tick);
  }

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  resize();
  createParticles();
  if (!prefersReduced) requestAnimationFrame(tick);
  else tick(); // draw a single static frame

  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => { resize(); createParticles(); }, 200);
  });
}

/* ---------- Custom cursor ---------- */
function initCustomCursor(){
  if (window.matchMedia('(hover: none)').matches) return;
  const cursor = document.getElementById('cursor');
  const dot = document.getElementById('cursorDot');
  let mx = 0, my = 0, cx = 0, cy = 0;

  window.addEventListener('mousemove', (e) => {
    mx = e.clientX; my = e.clientY;
    dot.style.transform = `translate(${mx}px, ${my}px) translate(-50%,-50%)`;
  });

  function loop(){
    cx += (mx - cx) * 0.16;
    cy += (my - cy) * 0.16;
    cursor.style.transform = `translate(${cx}px, ${cy}px) translate(-50%,-50%)`;
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);

  document.querySelectorAll('a, button, [data-magnetic]').forEach(el => {
    el.addEventListener('mouseenter', () => cursor.classList.add('is-active'));
    el.addEventListener('mouseleave', () => cursor.classList.remove('is-active'));
  });
}

/* ---------- Scroll progress bar ---------- */
function initScrollProgress(){
  const bar = document.getElementById('scrollProgress');
  if (!bar) return;
  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    bar.style.width = `${pct}%`;
  }, { passive: true });
}

/* ---------- Navbar scroll state ---------- */
function initNavbar(){
  const navbar = document.getElementById('navbar');
  if (!navbar) return;
  window.addEventListener('scroll', () => {
    // Añade el fondo de cristal más oscuro al bajar más de 20px
    navbar.classList.toggle('scrolled', window.scrollY > 20);
  }, { passive: true });
}

/* ---------- Scroll spy: resalta el link activo del nav ---------- */
function initScrollSpy(){
  const links = document.querySelectorAll('.nav-links a[href^="#"]');
  if (!links.length) return;

  const sections = Array.from(links)
    .map(link => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);
  if (!sections.length) return;

  const linkFor = (id) => document.querySelector(`.nav-links a[href="#${id}"]`);

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      const link = linkFor(entry.target.id);
      if (!link) return;
      if (entry.isIntersecting) {
        links.forEach(l => l.classList.remove('is-active'));
        link.classList.add('is-active');
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });

  sections.forEach(section => observer.observe(section));
}

/* ---------- Mobile menu ---------- */
function initMobileMenu(){
  const burger = document.getElementById('burger');
  const links = document.getElementById('navLinks');
  if (!burger || !links) return;

  burger.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    burger.setAttribute('aria-expanded', open);

    // Animación de las tres líneas del menú hamburguesa
    const spans = burger.querySelectorAll('span');
    if (open) {
      spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
      spans[1].style.opacity = '0';
      spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
    } else {
      spans[0].style.transform = 'none';
      spans[1].style.opacity = '1';
      spans[2].style.transform = 'none';
    }
  });

  // Cerrar el menú automáticamente al hacer click en cualquier enlace (móvil)
  links.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      links.classList.remove('open');
      burger.setAttribute('aria-expanded', 'false');
      const spans = burger.querySelectorAll('span');
      spans[0].style.transform = 'none';
      spans[1].style.opacity = '1';
      spans[2].style.transform = 'none';
    });
  });
}

/* ---------- Scroll reveal via IntersectionObserver ---------- */
function initRevealOnScroll(){
  const items = document.querySelectorAll('[data-reveal]');
  if (!items.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting){
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });

  items.forEach((el, idx) => {
    el.style.transitionDelay = `${Math.min(idx % 4, 3) * 80}ms`;
    observer.observe(el);
  });
}

/* ---------- Hero terminal: boot real de una sola pasada, no un carrusel ---------- */
const TERMINAL_LINES = [
  { cmd: 'whoami', out: 'Antonella Dev' },
  { cmd: 'stack', out: 'Python · Django · JavaScript' },
  { cmd: 'ubicacion', out: 'Santa Cruz de la Sierra, Bolivia' },
  { cmd: 'estado', out: 'Disponible para prácticas profesionales' }
];

function initHeroTerminal(){
  const body = document.getElementById('terminalBody');
  if (!body) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced){
    body.innerHTML = TERMINAL_LINES.map(renderTerminalLine).join('');
    return;
  }

  let lineIndex = 0;

  function typeLine(){
    if (lineIndex >= TERMINAL_LINES.length) return;

    const { cmd, out } = TERMINAL_LINES[lineIndex];
    const row = document.createElement('div');
    row.className = 'hero__terminal-line';
    row.innerHTML = `<span class="hero__terminal-prompt">&gt;</span><span class="hero__terminal-cmd"></span><span class="hero__terminal-cursor">|</span>`;
    body.appendChild(row);
    const cmdEl = row.querySelector('.hero__terminal-cmd');
    const cursorEl = row.querySelector('.hero__terminal-cursor');

    let charIndex = 0;
    (function typeChar(){
      if (charIndex <= cmd.length){
        cmdEl.textContent = cmd.slice(0, charIndex);
        charIndex++;
        setTimeout(typeChar, 45);
      } else {
        cursorEl.remove();
        const outEl = document.createElement('div');
        outEl.className = 'hero__terminal-out';
        outEl.textContent = out;
        body.appendChild(outEl);
        lineIndex++;
        setTimeout(typeLine, 320);
      }
    })();
  }
  typeLine();
}

function renderTerminalLine({ cmd, out }){
  return `<div class="hero__terminal-line"><span class="hero__terminal-prompt">&gt;</span><span class="hero__terminal-cmd">${cmd}</span></div><div class="hero__terminal-out">${out}</div>`;
}

/* ---------- Hero: spotlight sutil que sigue al cursor ---------- */
function initHeroObject(){
  const hero = document.getElementById('hero');
  const spotlight = document.getElementById('heroSpotlight');
  if (!hero || !spotlight) return;
  if (window.matchMedia('(hover: none)').matches) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  hero.addEventListener('mousemove', (e) => {
    const bounds = hero.getBoundingClientRect();
    const relX = (e.clientX - bounds.left) / bounds.width;   // 0..1
    const relY = (e.clientY - bounds.top) / bounds.height;   // 0..1

    spotlight.style.setProperty('--spot-x', `${relX * 100}%`);
    spotlight.style.setProperty('--spot-y', `${relY * 100}%`);
  });
}

/* ---------- Actividades del semestre ----------
   PARA SUBIR UNA TAREA NUEVA: copia un bloque { ... } de la lista y cámbialo.

   Estructura de carpetas esperada (una por actividad):
     actividades/actividad01-html/img/captura.png <- captura de pantalla

   Campos:
     unit     -> unidad de aprendizaje (los filtros se crean solos)
     title    -> nombre de la actividad
     desc     -> breve explicación del objetivo y lo que desarrollaste
     image    -> captura de pantalla (ruta local)
     preview  -> (ya no se muestra; las tarjetas no tienen botón)
     tags     -> tecnologías usadas (opcional)
     date     -> fecha o semana (opcional)
------------------------------------------------ */
const ACTIVITIES = [
  // ───────── UNIDAD 2 · HTML y CSS ─────────
  {
    unit: 'Unidad 2',
    title: 'HTML — Práctica 1',
    desc: 'Primera página web propia del grupo: práctica de listas, imágenes locales y enlaces con HTML puro.',
    image: 'actividades/actividad01-html/img/captura.png',
    preview: 'actividades/actividad01-html/index.html',
    tags: ['HTML'],
    date: '31 ago'
  },
  {
    unit: 'Unidad 2',
    title: 'CSS — Archivo externo y más reglas',
    desc: 'Tabla de cinco productos estilizada desde un archivo CSS externo: selectores por id y clase, colores, fondos y tipografías (familia, tamaño, estilo y grosor).',
    image: 'actividades/actividad02-css/img/captura.png',
    preview: 'actividades/actividad02-css/index.html',
    tags: ['HTML', 'CSS'],
    date: '17 sept'
  },
  {
    unit: 'Unidad 2',
    title: 'Modelo de cajas',
    desc: 'Ejemplos del box model aplicados en una página: content, padding, border y margin.',
    image: 'actividades/actividad03-modelo-cajas/img/captura.png',
    preview: 'actividades/actividad03-modelo-cajas/index.html',
    tags: ['HTML', 'CSS'],
    date: '18 sept'
  },
  {
    unit: 'Unidad 2',
    title: 'Color, tipografía e iconografía',
    desc: 'Investigación y ejemplos prácticos del uso de color, fuentes e iconos en HTML y CSS, con explicación del código.',
    image: 'actividades/actividad04-color-tipografia/img/captura.png',
    preview: 'actividades/actividad04-color-tipografia/index.html',
    tags: ['HTML', 'CSS'],
    date: '23 sept'
  },

  // ───────── UNIDAD 3 · Bootstrap ─────────
  {
    unit: 'Unidad 3',
    title: 'Bootstrap 1',
    desc: 'Primer sitio con Bootstrap: sistema de grillas, componentes listos para usar y diseño responsivo.',
    image: 'actividades/actividad05-bootstrap1/img/captura.png',
    preview: 'actividades/actividad05-bootstrap1/index.html',
    tags: ['Bootstrap', 'HTML'],
    date: '9 oct'
  },
  {
    unit: 'Unidad 3',
    title: 'Bootstrap en local',
    desc: 'Sitio web con Bootstrap instalado de forma local (CSS, JS e imágenes dentro del proyecto, sin CDN).',
    image: 'actividades/actividad06-bootstrap-local/img/captura.png',
    preview: 'actividades/actividad06-bootstrap-local/index.html',
    tags: ['Bootstrap', 'CSS', 'HTML'],
    date: '12 oct'
  },
  {
    unit: 'Unidad 3',
    title: 'Bootstrap examples',
    desc: 'Adaptación de una plantilla oficial de ejemplos de Bootstrap 5.3 a un tema distinto, con todos los recursos en local.',
    image: 'actividades/actividad07-bootstrap-examples/img/captura.png',
    preview: 'actividades/actividad07-bootstrap-examples/index.html',
    tags: ['Bootstrap', 'HTML'],
    date: '15 oct'
  },
  // 👉 DESCOMENTA este bloque cuando tengas la captura:
  // {
  //   unit: 'Unidad 3',
  //   title: 'Infografía de Bootstrap',
  //   desc: 'Resumen visual de Bootstrap: cómo usarlo (CDN y descarga), grillas y breakpoints, componentes y ejemplos.',
  //   image: 'actividades/actividad08-infografia-bootstrap/img/captura.png',
  //   tags: ['Canva', 'Bootstrap'],
  //   date: '16 oct'
  // },

  // ───────── UNIDAD 4 · JavaScript y DOM ─────────
  {
    unit: 'Unidad 4',
    title: 'Manipulando el DOM',
    desc: 'Sitio de perfil profesional de varias páginas con menú: cambia contenido y estilos, maneja clases y atributos, escucha eventos y crea o elimina elementos con JavaScript.',
    image: 'actividades/actividad10-manipulando-dom/img/captura.png',
    preview: 'https://sitioweb-lindarodriguez.netlify.app',
    tags: ['HTML', 'Bootstrap', 'JavaScript'],
    date: '5 nov'
  },

  // ───────── UNIDAD 5 · Control de versiones ─────────
  {
    unit: 'Unidad 5',
    title: 'Trabajo colaborativo',
    desc: 'Sitio de servicios hecho en pareja con GitHub: repositorio compartido, ramas por estudiante, commits y pull requests.',
    image: 'actividades/actividad12-colaborativo/img/captura.png',
    preview: 'https://github.com/heidysuarezz08/detalles_sabores',
    tags: ['Git', 'GitHub', 'HTML', 'CSS'],
    date: '23 nov'
  }
];

function initActivities(){
  const grid = document.getElementById('activitiesGrid');
  const filters = document.getElementById('activitiesFilters');
  if (!grid) return;

  const esc = (s = '') => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

  if (!ACTIVITIES.length){
    grid.innerHTML = '<p class="activities__empty">Próximamente: aquí aparecerán mis actividades.</p>';
    if (filters) filters.remove();
    return;
  }

  const card = (a) => `
    <article class="activity-card glass" data-reveal data-unit="${esc(a.unit)}">
      <div class="activity-card__media">
        <img src="${esc(a.image)}" alt="Captura de ${esc(a.title)}" loading="lazy"
             onerror="this.parentElement.classList.add('activity-card__media--empty'); this.remove();">
      </div>
      <div class="activity-card__body">
        <div class="activity-card__meta">
          <span class="activity-card__unit">${esc(a.unit)}</span>
          ${a.date ? `<span class="activity-card__date">${esc(a.date)}</span>` : ''}
        </div>
        <h3 class="activity-card__title">${esc(a.title)}</h3>
        <p class="activity-card__desc">${esc(a.desc)}</p>
        ${a.tags && a.tags.length ? `<div class="activity-card__tags">${a.tags.map(t => `<span>${esc(t)}</span>`).join('')}</div>` : ''}
      </div>
    </article>`;

  grid.innerHTML = ACTIVITIES.map(card).join('');

  // Filtros por unidad (solo si hay más de una)
  const units = [...new Set(ACTIVITIES.map(a => a.unit))];
  if (!filters || units.length < 2){ if (filters) filters.remove(); return; }

  filters.innerHTML = ['Todas', ...units]
    .map((u, i) => `<button type="button" class="chip${i === 0 ? ' is-active' : ''}" data-filter="${esc(u)}">${esc(u)}</button>`)
    .join('');

  filters.addEventListener('click', (e) => {
    const btn = e.target.closest('.chip');
    if (!btn) return;
    filters.querySelectorAll('.chip').forEach(c => c.classList.toggle('is-active', c === btn));
    const f = btn.dataset.filter;
    grid.querySelectorAll('.activity-card').forEach(c => {
      c.hidden = !(f === 'Todas' || c.dataset.unit === f);
    });
  });
}

/* ---------- Magnetic button effect ---------- */
function initMagneticButtons(){
  if (window.matchMedia('(hover: none)').matches) return;
  const items = document.querySelectorAll('[data-magnetic]');

  items.forEach(el => {
    let bounds;
    el.addEventListener('mouseenter', () => { bounds = el.getBoundingClientRect(); });
    el.addEventListener('mousemove', (e) => {
      if (!bounds) bounds = el.getBoundingClientRect();
      const relX = e.clientX - bounds.left - bounds.width / 2;
      const relY = e.clientY - bounds.top - bounds.height / 2;
      el.style.transform = `translate(${relX * 0.18}px, ${relY * 0.28}px)`;
    });
    el.addEventListener('mouseleave', () => {
      el.style.transform = 'translate(0,0)';
    });
  });
}

/* ---------- Back to top ---------- */
function initBackToTop(){
  const btn = document.getElementById('backToTop');
  if (!btn) return;
  window.addEventListener('scroll', () => {
    btn.classList.toggle('is-visible', window.scrollY > 600);
  }, { passive: true });
  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ---------- Contact form (front-end only demo) ---------- */
function initContactForm(){
  const form = document.getElementById('contactForm');
  const note = document.getElementById('formNote');
  const btnText = document.getElementById('formBtnText');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const original = btnText.textContent;
    btnText.textContent = 'Enviando...';

    // NOTE: conecta aquí tu backend o servicio de email (Formspree, EmailJS, etc.)
    setTimeout(() => {
      btnText.textContent = original;
      note.textContent = '¡Gracias! Tu mensaje fue registrado. Te responderé pronto a tu correo.';
      form.reset();
    }, 900);
  });
}

/* ---------- Typewriter (Hero): alterna roles con efecto de tipeo/borrado ---------- */
(function initHeroTypewriter(){
  const el = document.getElementById('heroTypewriter');
  if (!el) return;

  const words = ['UI / UX Designer', 'Frontend Developer', 'Systems Engineer'];
  const TYPE_SPEED = 70;    // ms por letra al escribir
  const DELETE_SPEED = 40;  // ms por letra al borrar
  const PAUSE_AFTER = 1000; // ms de espera con la palabra completa

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches){
    el.textContent = words[0];
    return;
  }

  let wordIndex = 0, charIndex = 0, deleting = false;

  function tick(){
    const current = words[wordIndex];

    if (!deleting){
      charIndex++;
      el.textContent = current.slice(0, charIndex);
      if (charIndex === current.length){
        deleting = true;
        setTimeout(tick, PAUSE_AFTER);
        return;
      }
      setTimeout(tick, TYPE_SPEED);
    } else {
      charIndex--;
      el.textContent = current.slice(0, charIndex);
      if (charIndex === 0){
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
      }
      setTimeout(tick, DELETE_SPEED);
    }
  }

  tick();
})();