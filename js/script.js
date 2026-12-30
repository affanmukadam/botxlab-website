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

// Gallery category filters
const gmTabs = document.querySelectorAll('.gm-tab');
const gmGroups = document.querySelectorAll('.gm-group');

gmTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    const filter = tab.dataset.filter;
    gmTabs.forEach((t) => t.classList.remove('is-active'));
    tab.classList.add('is-active');

    gmGroups.forEach((group) => {
      const match = filter === 'all' || group.dataset.category === filter;
      group.classList.toggle('is-hidden', !match);
    });
  });
});

// Lightbox viewer
const lb = document.getElementById('gm-lightbox');
const lbImg = document.getElementById('gm-lb-img');
const lbLabel = document.getElementById('gm-lb-label');
const lbClose = document.querySelector('.gm-lb-close');

document.querySelectorAll('.gm-tile').forEach((tile) => {
  tile.addEventListener('click', () => {
    if (!lb || !lbImg || !lbLabel) return;
    lbImg.src = tile.dataset.src || '';
    lbImg.alt = tile.dataset.label || '';
    lbLabel.textContent = tile.dataset.label || '';
    lb.classList.add('is-open');
    lb.setAttribute('aria-hidden', 'false');
  });
});

function closeLightbox() {
  if (!lb || !lbImg) return;
  lb.classList.remove('is-open');
  lb.setAttribute('aria-hidden', 'true');
  lbImg.src = '';
}

if (lbClose) lbClose.addEventListener('click', closeLightbox);
if (lb) lb.addEventListener('click', (e) => { if (e.target === lb) closeLightbox(); });
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && lb && lb.classList.contains('is-open')) closeLightbox();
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