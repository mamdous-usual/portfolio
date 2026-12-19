// mobile menu
const toggle = document.getElementById('nav-toggle');
const mobileNav = document.getElementById('mobile-nav');

function setMenu(open) {
  mobileNav.classList.toggle('open', open);
  toggle.setAttribute('aria-expanded', open);
  toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}

toggle.addEventListener('click', () => setMenu(!mobileNav.classList.contains('open')));
mobileNav.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('click', e => {
  if (!mobileNav.contains(e.target) && !toggle.contains(e.target)) setMenu(false);
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });


// windows "open" once as they scroll into view
const reveals = document.querySelectorAll('[data-reveal]');
if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-in');
      revealObserver.unobserve(entry.target);
    });
  }, { threshold: 0.12 });
  reveals.forEach(el => revealObserver.observe(el));
} else {
  reveals.forEach(el => el.classList.add('is-in'));
}


// highlight the nav link of the chapter on screen
const navLinks = document.querySelectorAll('.nav-links a, .mobile-nav a');
const spy = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    navLinks.forEach(a => {
      if (a.hash === '#' + entry.target.id) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
  });
}, { rootMargin: '-40% 0px -55% 0px' });

document.querySelectorAll('main section.ch[id]').forEach(el => spy.observe(el));


// footer year
const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();


// contact form -> opens the visitor's mail app
const form = document.getElementById('contact-form');
const status = document.getElementById('form-status');

form.addEventListener('submit', e => {
  e.preventDefault();
  const subject = form.elements['cf-subject'].value;
  const message = `From: ${form.elements['cf-name'].value} (${form.elements['cf-email'].value})\n\n${form.elements['cf-msg'].value}`;

  location.href = `mailto:mamdouslaskar@protonmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;

  status.textContent = '✓ Opening your email client…';
  status.hidden = false;
  form.reset();
  setTimeout(() => { status.hidden = true; }, 4000);
});
