const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Preloader ---------- */
window.addEventListener('load', () => {
  setTimeout(() => document.getElementById('preloader').classList.add('done'), 500);
});

/* ---------- Hero title: split into words ---------- */
const splitTitle = document.querySelector('[data-split]');
if (splitTitle) {
  const accent = ['Inteligencia', 'Artificial'];
  splitTitle.innerHTML = splitTitle.textContent.trim().split(/\s+/)
    .map((w, i) => `<span class="word${accent.includes(w) ? ' word--accent' : ''}" style="--i:${i}">${w}</span>`)
    .join(' ');
}

/* ---------- Navbar + scroll progress ---------- */
const navbar = document.getElementById('navbar');
const progress = document.getElementById('scrollProgress');
const heroWatermark = document.getElementById('heroWatermark');

const onScroll = () => {
  const y = window.scrollY;
  navbar.classList.toggle('scrolled', y > 60);
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = `${max > 0 ? (y / max) * 100 : 0}%`;
  if (heroWatermark && y < window.innerHeight) {
    heroWatermark.style.transform = `translateY(calc(-50% + ${y * 0.22}px)) rotate(${y * 0.02}deg)`;
  }
};

let ticking = false;
window.addEventListener('scroll', () => {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => { onScroll(); ticking = false; });
}, { passive: true });
onScroll();

/* ---------- Mobile menu ---------- */
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

navToggle.addEventListener('click', () => {
  navToggle.classList.toggle('active');
  navMenu.classList.toggle('active');
});

navMenu.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    navToggle.classList.remove('active');
    navMenu.classList.remove('active');
  });
});

/* ---------- Scroll reveal ---------- */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

document.querySelectorAll('.reveal-up, .reveal-scale').forEach(el => revealObserver.observe(el));

/* ---------- Animated counters ---------- */
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    const target = parseInt(el.dataset.count, 10);
    const duration = 1600;
    const start = performance.now();

    const tick = (now) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased);
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    counterObserver.unobserve(el);
  });
}, { threshold: 0.5 });

document.querySelectorAll('.counter-num').forEach(el => counterObserver.observe(el));

if (reduceMotion) {
  document.querySelectorAll('.counter-num').forEach(el => { el.textContent = el.dataset.count; });
}

/* ---------- Cursor spotlight ---------- */
const spotlight = document.getElementById('spotlight');
const fine = window.matchMedia('(pointer: fine)').matches;

if (fine && !reduceMotion) {
  window.addEventListener('pointermove', (e) => {
    spotlight.style.opacity = '1';
    spotlight.style.left = `${e.clientX}px`;
    spotlight.style.top = `${e.clientY}px`;
  }, { passive: true });

  document.addEventListener('pointerleave', () => { spotlight.style.opacity = '0'; });
}

/* ---------- Card spotlight tracking ---------- */
document.querySelectorAll('[data-spot]').forEach(card => {
  card.addEventListener('pointermove', (e) => {
    const r = card.getBoundingClientRect();
    card.style.setProperty('--mx', `${e.clientX - r.left}px`);
    card.style.setProperty('--my', `${e.clientY - r.top}px`);
  }, { passive: true });
});

/* ---------- 3D tilt ---------- */
if (fine && !reduceMotion) {
  document.querySelectorAll('[data-tilt]').forEach(card => {
    card.addEventListener('pointermove', (e) => {
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `perspective(900px) rotateX(${-py * 7}deg) rotateY(${px * 7}deg) translateY(-4px)`;
    }, { passive: true });

    card.addEventListener('pointerleave', () => { card.style.transform = ''; });
  });
}

/* ---------- Magnetic buttons ---------- */
if (fine && !reduceMotion) {
  document.querySelectorAll('[data-magnetic]').forEach(el => {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const x = e.clientX - r.left - r.width / 2;
      const y = e.clientY - r.top - r.height / 2;
      el.style.transform = `translate(${x * 0.22}px, ${y * 0.32}px)`;
    }, { passive: true });

    el.addEventListener('pointerleave', () => { el.style.transform = ''; });
  });
}

/* ---------- Contact form ---------- */
document.getElementById('contactForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const btn = e.target.querySelector('button[type="submit"]');
  const label = btn.querySelector('span');
  const original = label.textContent;

  label.textContent = 'Mensaje enviado';
  btn.disabled = true;

  setTimeout(() => {
    label.textContent = original;
    btn.disabled = false;
    e.target.reset();
  }, 3000);
});
