const progress = document.querySelector('.scroll-progress');
const themeToggle = document.querySelector('.theme-toggle');
const menuToggle = document.querySelector('.menu-toggle');
const mobileMenu = document.querySelector('.mobile-menu');
const glow = document.querySelector('.cursor-glow');

window.addEventListener('scroll', () => {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.transform = `scaleX(${max ? window.scrollY / max : 0})`;
}, {passive:true});

window.addEventListener('pointermove', (e) => {
  glow.style.left = `${e.clientX}px`;
  glow.style.top = `${e.clientY}px`;
}, {passive:true});

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  });
}, {threshold:.12});

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

document.querySelectorAll('.magnetic').forEach(el => {
  el.addEventListener('pointermove', e => {
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left - r.width / 2) * .12;
    const y = (e.clientY - r.top - r.height / 2) * .12;
    el.style.transform = `translate(${x}px, ${y}px)`;
  });
  el.addEventListener('pointerleave', () => el.style.transform = '');
});

document.querySelectorAll('.tilt').forEach(card => {
  card.addEventListener('pointermove', e => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - .5;
    const y = (e.clientY - r.top) / r.height - .5;
    card.style.transform = `perspective(900px) rotateX(${y * -5}deg) rotateY(${x * 5}deg) translateY(-5px)`;
  });
  card.addEventListener('pointerleave', () => card.style.transform = '');
});

document.getElementById('year').textContent = new Date().getFullYear();


themeToggle?.addEventListener('click', () => {
  document.body.classList.toggle('light-theme');
  const light = document.body.classList.contains('light-theme');
  localStorage.setItem('portfolio-theme', light ? 'light' : 'dark');
  themeToggle.textContent = light ? '◐' : '☼';
});

if (localStorage.getItem('portfolio-theme') === 'light') {
  document.body.classList.add('light-theme');
  if (themeToggle) themeToggle.textContent = '◐';
}

menuToggle?.addEventListener('click', () => {
  const open = mobileMenu.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', open);
  mobileMenu.setAttribute('aria-hidden', !open);
});

mobileMenu?.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    menuToggle?.setAttribute('aria-expanded', 'false');
    mobileMenu?.setAttribute('aria-hidden', 'true');
  });
});


/* WHITEBEARD MOTION SYSTEM */
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!reduceMotion) {
  // Floating sea-spray / gold particles.
  const particleCount = window.innerWidth < 700 ? 18 : 34;
  const particleFrag = document.createDocumentFragment();

  for (let i = 0; i < particleCount; i++) {
    const p = document.createElement('span');
    p.className = 'sea-particle';
    p.style.left = `${Math.random() * 100}vw`;
    p.style.setProperty('--dur', `${6 + Math.random() * 8}s`);
    p.style.animationDelay = `-${Math.random() * 12}s`;
    p.style.opacity = `${0.18 + Math.random() * 0.4}`;
    particleFrag.appendChild(p);
  }
  document.body.appendChild(particleFrag);

  // Rising wave lines create a subtle ocean-current effect.
  const waves = document.createDocumentFragment();
  for (let i = 0; i < 3; i++) {
    const wave = document.createElement('div');
    wave.className = 'wave-slice';
    waves.appendChild(wave);
  }
  document.body.appendChild(waves);

  // Whitebeard-style "quake" ripple on clicks.
  document.addEventListener('pointerdown', (event) => {
    const ring = document.createElement('span');
    ring.className = 'quake-ring';
    ring.style.left = `${event.clientX}px`;
    ring.style.top = `${event.clientY}px`;
    document.body.appendChild(ring);
    ring.addEventListener('animationend', () => ring.remove(), {once:true});
  }, {passive:true});

  // Gentle 3D ocean parallax on the hero artwork.
  const heroVisual = document.querySelector('.hero-visual');
  if (heroVisual) {
    heroVisual.addEventListener('pointermove', (event) => {
      const r = heroVisual.getBoundingClientRect();
      const x = (event.clientX - r.left) / r.width - 0.5;
      const y = (event.clientY - r.top) / r.height - 0.5;
      heroVisual.style.setProperty('--parallax-x', `${x * 10}px`);
      heroVisual.style.setProperty('--parallax-y', `${y * 10}px`);
      heroVisual.style.transform = `translate3d(${x * 10}px,${y * 10}px,0)`;
    }, {passive:true});

    heroVisual.addEventListener('pointerleave', () => {
      heroVisual.style.transform = '';
    });
  }

  // Scroll velocity gives the progress bar a living "tide" feel.
  let lastScrollY = window.scrollY;
  let scrollVelocity = 0;
  let ticking = false;

  const updateTide = () => {
    const current = window.scrollY;
    scrollVelocity = Math.min(20, Math.abs(current - lastScrollY));
    lastScrollY = current;
    progress.style.filter = `drop-shadow(0 0 ${8 + scrollVelocity}px rgba(201,162,39,.45))`;
    ticking = false;
  };

  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(updateTide);
      ticking = true;
    }
  }, {passive:true});
}

// Give the theme toggle a Whitebeard/night-sea label.
themeToggle?.setAttribute('title', 'Switch between Whitebeard day sea and night sea');
