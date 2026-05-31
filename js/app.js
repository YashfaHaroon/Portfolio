/* ─── CURSOR ─── */
const cursor = document.getElementById('cursor');
const trail  = document.getElementById('cursorTrail');
let mx = 0, my = 0;

document.addEventListener('mousemove', (e) => {
  mx = e.clientX; my = e.clientY;
  cursor.style.left = mx + 'px';
  cursor.style.top  = my + 'px';
  setTimeout(() => {
    trail.style.left = mx + 'px';
    trail.style.top  = my + 'px';
  }, 80);
});

document.querySelectorAll('a, button, input, textarea').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.style.width  = '20px';
    cursor.style.height = '20px';
    trail.style.opacity = '0.2';
  });
  el.addEventListener('mouseleave', () => {
    cursor.style.width  = '10px';
    cursor.style.height = '10px';
    trail.style.opacity = '0.5';
  });
});

/* ─── NAV SCROLL STATE ─── */
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 60);
  updateActiveNavLink();
});

/* ─── ACTIVE NAV LINK ─── */
const sections = ['hero', 'about', 'projects', 'contact'];
const navLinks  = document.querySelectorAll('.nav-link');

function updateActiveNavLink() {
  const scrollPos = window.scrollY + 120;
  sections.forEach((id, i) => {
    const el = document.getElementById(id);
    if (!el) return;
    const top    = el.offsetTop;
    const bottom = top + el.offsetHeight;
    if (scrollPos >= top && scrollPos < bottom) {
      navLinks.forEach(l => l.classList.remove('active'));
      navLinks[i]?.classList.add('active');
    }
  });
}

/* ─── SMOOTH SCROLL ─── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', (e) => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

/* ─── HERO REVEAL ─── */
function revealHero() {
  const hero = document.querySelector('.hero');
  if (hero) {
    setTimeout(() => hero.classList.add('revealed'), 100);
    document.querySelectorAll('.hero .reveal-fade').forEach((el, i) => {
      setTimeout(() => el.classList.add('in-view'), 500 + i * 150);
    });
  }
}

/* ─── INTERSECTION OBSERVER: scroll reveals ─── */
const observerOptions = {
  threshold: 0.12,
  rootMargin: '0px 0px -40px 0px'
};

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
      revealObserver.unobserve(entry.target);
    }
  });
}, observerOptions);

document.querySelectorAll('.scroll-reveal').forEach(el => revealObserver.observe(el));

/* ─── PROJECT CARD OBSERVER ─── */
const cardObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }, 100 * (parseInt(entry.target.dataset.index || 0)));
      cardObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.08 });

document.querySelectorAll('.project-card').forEach(card => {
  card.style.opacity = '0';
  card.style.transform = 'translateY(40px)';
  card.style.transition = 'opacity 0.7s cubic-bezier(0.16,1,0.3,1), transform 0.7s cubic-bezier(0.16,1,0.3,1)';
  cardObserver.observe(card);
});

/* ─── ABOUT SECTION OBSERVE ─── */
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.scroll-reveal, .aspiration-item, .skill-tag, .about-body').forEach((el, i) => {
        setTimeout(() => {
          el.style.opacity = '1';
          el.style.transform = 'translateY(0)';
        }, i * 80);
      });
      sectionObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

// document.querySelectorAll('.about-right, .contact-left, .contact-right').forEach(el => {
//   el.querySelectorAll('.aspiration-item, .skill-tag, .about-body, .contact-link-item, .form-field, .btn-send').forEach(child => {
//     child.style.opacity = '0';
//     child.style.transform = 'translateY(20px)';
//     child.style.transition = 'opacity 0.6s cubic-bezier(0.16,1,0.3,1), transform 0.6s cubic-bezier(0.16,1,0.3,1)';
//   });
//   sectionObserver.observe(el);
// });

/* ─── CONTACT FORM (mailto fallback) ─── */
const sendBtn  = document.getElementById('sendBtn');
const formNote = document.getElementById('formNote');

sendBtn?.addEventListener('click', () => {
  const name  = document.getElementById('f-name')?.value.trim();
  const email = document.getElementById('f-email')?.value.trim();
  const msg   = document.getElementById('f-msg')?.value.trim();

  if (!name || !email || !msg) {
    formNote.textContent = '⚠ Please fill in all fields.';
    formNote.style.color = '#c94c4c';
    return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    formNote.textContent = '⚠ Please enter a valid email.';
    formNote.style.color = '#c94c4c';
    return;
  }

  const mailto = `mailto:haroonyashfa2003@gmail.com?subject=Portfolio Inquiry from ${encodeURIComponent(name)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${msg}`)}`;
  window.location.href = mailto;

  formNote.textContent = '✓ Opening your mail client...';
  formNote.style.color = '#5fc46a';

  document.getElementById('f-name').value  = '';
  document.getElementById('f-email').value = '';
  document.getElementById('f-msg').value   = '';

  setTimeout(() => { formNote.textContent = ''; }, 4000);
});

/* ─── TICKER PAUSE ON HOVER ─── */
const ticker = document.querySelector('.ticker-inner');
ticker?.parentElement.addEventListener('mouseenter', () => {
  ticker.style.animationPlayState = 'paused';
});
ticker?.parentElement.addEventListener('mouseleave', () => {
  ticker.style.animationPlayState = 'running';
});

/* ─── GOLD GLOW ON CARD HOVER ─── */
document.querySelectorAll('.project-card').forEach(card => {
  const inner = card.querySelector('.card-inner');
  card.addEventListener('mousemove', (e) => {
    const rect = inner.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top)  / rect.height) * 100;
    inner.style.setProperty('--mx', x + '%');
    inner.style.setProperty('--my', y + '%');
    inner.style.background = `radial-gradient(circle at ${x}% ${y}%, #1a1710 0%, #111 60%)`;
  });
  card.addEventListener('mouseleave', () => {
    inner.style.background = '';
  });
});

/* ─── INIT ─── */
revealHero();
updateActiveNavLink();
