/* ===================================================
   PUNIT MAHESHWARI – PORTFOLIO SCRIPT
   =================================================== */

'use strict';

/* ---- Scroll Progress Bar ---- */
(function () {
  const bar = document.createElement('div');
  bar.id = 'scroll-progress';
  bar.style.cssText = `
    position: fixed; top: 0; left: 0; height: 3px; width: 0%;
    background: linear-gradient(90deg, #059669, #0891b2);
    z-index: 9999; transition: width 0.1s linear;
    border-radius: 0 2px 2px 0;
  `;
  document.body.prepend(bar);
  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    const total = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = `${(scrolled / total) * 100}%`;
  }, { passive: true });
})();


/* ---- Back to Top Button ---- */
(function () {
  const btn = document.createElement('button');
  btn.id = 'back-to-top';
  btn.innerHTML = '<i class="fas fa-arrow-up"></i>';
  btn.setAttribute('aria-label', 'Back to top');
  btn.style.cssText = `
    position: fixed; bottom: 28px; right: 28px;
    width: 44px; height: 44px;
    background: linear-gradient(135deg, #059669, #0891b2);
    color: #fff; border: none; border-radius: 50%;
    font-size: 1rem; cursor: pointer;
    display: flex; align-items: center; justify-content: center;
    opacity: 0; transform: translateY(16px) scale(0.9);
    transition: opacity 0.3s, transform 0.3s, box-shadow 0.3s;
    box-shadow: 0 4px 20px rgba(5,150,105,0.35);
    z-index: 998; pointer-events: none;
  `;
  document.body.appendChild(btn);

  window.addEventListener('scroll', () => {
    const show = window.scrollY > 400;
    btn.style.opacity = show ? '1' : '0';
    btn.style.transform = show ? 'translateY(0) scale(1)' : 'translateY(16px) scale(0.9)';
    btn.style.pointerEvents = show ? 'all' : 'none';
  }, { passive: true });

  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  btn.addEventListener('mouseenter', () => {
    btn.style.boxShadow = '0 8px 32px rgba(5,150,105,0.55)';
    btn.style.transform = 'translateY(-2px) scale(1.05)';
  });
  btn.addEventListener('mouseleave', () => {
    btn.style.boxShadow = '0 4px 20px rgba(5,150,105,0.35)';
    btn.style.transform = 'translateY(0) scale(1)';
  });
})();


/* ---- Particle Canvas ---- */
(function () {
  const canvas = document.getElementById('particles-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let particles = [];

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function createParticles() {
    particles = [];
    // Fewer particles on mobile for better performance
    const count = Math.floor(window.innerWidth / (window.innerWidth < 768 ? 20 : 10));
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.5 + 0.4,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        alpha: Math.random() * 0.5 + 0.1,
      });
    }
  }

  function drawParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach((p, i) => {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0) p.x = canvas.width;
      if (p.x > canvas.width) p.x = 0;
      if (p.y < 0) p.y = canvas.height;
      if (p.y > canvas.height) p.y = 0;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(13, 148, 136, ${p.alpha})`;
      ctx.fill();

      for (let j = i + 1; j < particles.length; j++) {
        const q = particles[j];
        const dist = Math.hypot(p.x - q.x, p.y - q.y);
        if (dist < 90) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.strokeStyle = `rgba(13, 148, 136, ${0.06 * (1 - dist / 90)})`;
          ctx.lineWidth = 0.6;
          ctx.stroke();
        }
      }
    });
    requestAnimationFrame(drawParticles);
  }

  window.addEventListener('resize', () => { resize(); createParticles(); });
  resize();
  createParticles();
  drawParticles();
})();


/* ---- Navbar Scroll ---- */
(function () {
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });
})();


/* ---- Mobile Menu ---- */
(function () {
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('nav-links');
  if (!hamburger || !navLinks) return;

  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    const open = navLinks.classList.contains('open');
    hamburger.setAttribute('aria-expanded', open);
    const bars = hamburger.querySelectorAll('span');
    if (open) {
      bars[0].style.transform = 'translateY(7px) rotate(45deg)';
      bars[1].style.opacity = '0';
      bars[2].style.transform = 'translateY(-7px) rotate(-45deg)';
    } else {
      bars.forEach(b => { b.style.transform = ''; b.style.opacity = ''; });
    }
  });

  navLinks.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      hamburger.querySelectorAll('span').forEach(b => { b.style.transform = ''; b.style.opacity = ''; });
    });
  });
})();


/* ---- Active Nav Link on Scroll ---- */
(function () {
  const sections = document.querySelectorAll('section[id]');
  const links = document.querySelectorAll('.nav-link');

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        links.forEach(l => l.classList.remove('active'));
        const active = document.querySelector(`.nav-link[href="#${entry.target.id}"]`);
        if (active) active.classList.add('active');
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px' });

  sections.forEach(s => observer.observe(s));
})();


/* ---- Typewriter ---- */
(function () {
  const el = document.getElementById('typewriter-text');
  if (!el) return;
  const phrases = [
    'Full-Stack Developer',
    'React & Flutter Engineer',
    'Python & Flask Developer',
    'Cloud & Azure Specialist',
    'AI Platform Builder',
    'Mobile App Developer',
  ];
  let pi = 0, ci = 0, deleting = false;

  function type() {
    const phrase = phrases[pi];
    if (!deleting) {
      el.textContent = phrase.slice(0, ++ci);
      if (ci === phrase.length) { deleting = true; setTimeout(type, 2200); return; }
    } else {
      el.textContent = phrase.slice(0, --ci);
      if (ci === 0) { deleting = false; pi = (pi + 1) % phrases.length; }
    }
    setTimeout(type, deleting ? 45 : 85);
  }
  setTimeout(type, 800);
})();


/* ---- Counter Animation ---- */
(function () {
  const counters = document.querySelectorAll('.stat-number');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      observer.unobserve(entry.target);
      const el = entry.target;
      const target = +el.getAttribute('data-target');
      const duration = 1800;
      const start = performance.now();
      function step(now) {
        const progress = Math.min((now - start) / duration, 1);
        const ease = 1 - Math.pow(1 - progress, 4);
        el.textContent = Math.round(ease * target);
        if (progress < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    });
  }, { threshold: 0.5 });
  counters.forEach(c => observer.observe(c));
})();


/* ---- Scroll-Reveal Animations ---- */
(function () {
  const elements = document.querySelectorAll(
    '.skill-category, .project-card, .mobile-card, .contact-item, .mini-card, .timeline-card, .edu-card, .hero-content'
  );

  const style = document.createElement('style');
  style.textContent = `
    .reveal-hidden { opacity: 0; transform: translateY(28px); transition: opacity 0.65s cubic-bezier(0.4,0,0.2,1), transform 0.65s cubic-bezier(0.4,0,0.2,1); }
    .reveal-visible { opacity: 1 !important; transform: translateY(0) !important; }
  `;
  document.head.appendChild(style);

  elements.forEach((el, i) => {
    el.classList.add('reveal-hidden');
    el.style.transitionDelay = `${(i % 4) * 0.08}s`;
  });

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('reveal-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });

  elements.forEach(el => observer.observe(el));
})();


/* ---- Skill Tag Hover Glow ---- */
document.querySelectorAll('.skill-tag').forEach(tag => {
  tag.addEventListener('mouseenter', () => {
    tag.style.background = 'rgba(13,148,136,0.12)';
    tag.style.borderColor = 'rgba(13,148,136,0.35)';
    tag.style.color = '#d1faf4';
    tag.style.transform = 'translateY(-1px)';
  });
  tag.addEventListener('mouseleave', () => {
    tag.style.background = '';
    tag.style.borderColor = '';
    tag.style.color = '';
    tag.style.transform = '';
  });
});


/* ---- 3D Tilt + Cursor Glow on Project Cards ---- */
document.querySelectorAll('.project-card').forEach(card => {
  const glow = card.querySelector('.project-glow');

  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const dx = (e.clientX - rect.left - rect.width / 2) / (rect.width / 2);
    const dy = (e.clientY - rect.top - rect.height / 2) / (rect.height / 2);
    card.style.transform = `perspective(800px) rotateX(${dy * -6}deg) rotateY(${dx * 6}deg) translateY(-6px)`;

    if (glow) {
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      glow.style.background = `radial-gradient(circle at ${x}% ${y}%, rgba(13,148,136,0.15), transparent 65%)`;
    }
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    if (glow) glow.style.background = '';
  });
});


/* ---- Contact Form Handler ---- */
function handleFormSubmit(e) {
  e.preventDefault();
  const btn = document.getElementById('submit-btn');
  const text = document.getElementById('submit-text');
  const success = document.getElementById('form-success');
  const name = document.getElementById('name').value || '';
  const subject = document.getElementById('subject').value || '';
  const message = document.getElementById('message').value || '';

  btn.disabled = true;
  btn.style.opacity = '0.7';
  text.textContent = 'Sending…';

  setTimeout(() => {
    btn.disabled = false;
    btn.style.opacity = '';
    text.textContent = 'Send Message';
    success.classList.remove('hidden');
    e.target.reset();

    const mailto = `mailto:punitmaheshwari143@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`Hi Punit,\n\n${message}\n\n— ${name}`)}`;
    window.location.href = mailto;

    setTimeout(() => success.classList.add('hidden'), 5000);
  }, 800);
}
