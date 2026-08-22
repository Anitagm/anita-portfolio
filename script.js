// Theme toggle with persistence
const root = document.documentElement;
const themeToggle = document.getElementById('theme-toggle');
const stored = localStorage.getItem('theme');
if (stored) root.setAttribute('data-theme', stored);

themeToggle.addEventListener('click', () => {
  const current = root.getAttribute('data-theme') ||
    (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  const next = current === 'dark' ? 'light' : 'dark';
  root.setAttribute('data-theme', next);
  localStorage.setItem('theme', next);
});

// Mobile nav toggle
const navToggle = document.getElementById('nav-toggle');
const nav = document.getElementById('nav');
navToggle.addEventListener('click', () => nav.classList.toggle('open'));
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));

// Active link highlight on scroll
const sections = document.querySelectorAll('main section[id]');
const navLinks = document.querySelectorAll('.nav a');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
      });
    }
  });
}, { rootMargin: '-40% 0px -50% 0px' });
sections.forEach(sec => observer.observe(sec));

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Scroll reveal animation
const revealEls = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
revealEls.forEach(el => revealObserver.observe(el));

// Contact form submission (FormSubmit.co)
// NOTE: submits as a normal form for now (no JS interception). FormSubmit
// requires one real, full-page submission per email address to send an
// activation link before AJAX submissions will work. Once anitaganji456@gmail.com
// is activated, this can be switched back to the fetch-based AJAX version
// (see git history) for an in-page "Sending…" / success message instead of
// a page redirect.
const contactForm = document.getElementById('contact-form');
const formNote = document.getElementById('form-note');
if (contactForm && formNote) {
  contactForm.addEventListener('submit', () => {
    formNote.textContent = 'Sending…';
  });
}
