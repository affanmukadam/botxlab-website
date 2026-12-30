// Set current year in footer
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Header scroll shadow
const header = document.getElementById('site-header');
window.addEventListener('scroll', () => {
  if (header) header.classList.toggle('scrolled', window.scrollY > 24);
}, { passive: true });

// Mobile menu toggle
const menuToggle = document.querySelector('.menu-toggle');
const primaryNav = document.getElementById('primary-nav');

if (menuToggle && primaryNav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = primaryNav.classList.toggle('is-open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  primaryNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      primaryNav.classList.remove('is-open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// Hero mouse spotlight
const hero = document.querySelector('.hero');
if (hero && window.matchMedia('(pointer: fine)').matches) {
  hero.addEventListener('mousemove', (e) => {
    const rect = hero.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    hero.style.setProperty('--mouse-x', `${x.toFixed(1)}%`);
    hero.style.setProperty('--mouse-y', `${y.toFixed(1)}%`);
  });
}

// Duplicate marquee items once for seamless infinite scrolling
document.querySelectorAll('.mq-track').forEach((track) => {
  track.innerHTML += track.innerHTML;
});

// Lightbox viewer
const mqLb = document.getElementById('mq-lightbox');
const mqLbImg = document.getElementById('mq-lb-img');
const mqLbLabel = document.getElementById('mq-lb-label');
const mqLbClose = document.querySelector('.mq-lb-close');

document.addEventListener('click', (e) => {
  const tile = e.target.closest('.mq-tile');
  if (!tile || !mqLb || !mqLbImg || !mqLbLabel) return;
  mqLbImg.src = tile.dataset.src || '';
  mqLbImg.alt = tile.dataset.label || '';
  mqLbLabel.textContent = tile.dataset.label || '';
  mqLb.classList.add('is-open');
  mqLb.setAttribute('aria-hidden', 'false');
});

function closeMqLightbox() {
  if (!mqLb || !mqLbImg) return;
  mqLb.classList.remove('is-open');
  mqLb.setAttribute('aria-hidden', 'true');
  mqLbImg.src = '';
}

if (mqLbClose) mqLbClose.addEventListener('click', closeMqLightbox);
if (mqLb) mqLb.addEventListener('click', (e) => { if (e.target === mqLb) closeMqLightbox(); });
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && mqLb && mqLb.classList.contains('is-open')) closeMqLightbox();
});

// WhatsApp enquiry form handler
const form = document.getElementById('enquiry-form');
const statusEl = document.getElementById('form-status');

if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = form.name.value.trim();
    const school = form.school.value.trim();
    const role = form.role.value;
    const interest = form.interest.value;
    const message = form.message.value.trim();

    const text = [
      'Hello BotXLab,',
      `Name: ${name}`,
      `School: ${school}`,
      `Role: ${role}`,
      `Interested in: ${interest}`,
      message ? `Notes: ${message}` : ''
    ].filter(Boolean).join('\n');

    const url = `https://wa.me/919969407199?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank', 'noopener,noreferrer');

    if (statusEl) {
      statusEl.textContent = 'Opening WhatsApp with your enquiry details...';
    }
  });
}