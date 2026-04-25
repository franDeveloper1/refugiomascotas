// ===== NAVBAR SCROLL =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
});

// ===== HAMBURGER MENU =====
const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelector('.nav-links');
hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});
// Close on link click
navLinks.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => navLinks.classList.remove('open'));
});

// ===== PAW RAIN BACKGROUND =====
const pawsBg = document.getElementById('pawsBg');
const PAW_COUNT = 22;

for (let i = 0; i < PAW_COUNT; i++) {
  const paw = document.createElement('span');
  paw.className = 'paw-rain';
  paw.textContent = '🐾';
  paw.style.left = Math.random() * 100 + 'vw';
  paw.style.fontSize = (0.8 + Math.random() * 1.2) + 'rem';
  paw.style.animationDuration = (8 + Math.random() * 14) + 's';
  paw.style.animationDelay = (Math.random() * 12) + 's';
  paw.style.opacity = (0.05 + Math.random() * 0.1);
  pawsBg.appendChild(paw);
}

// ===== SCROLL REVEAL =====
const reveals = document.querySelectorAll(
  '.help-card, .process-step, .animal-profile, .testimonial-card, .stat'
);

reveals.forEach(el => el.classList.add('reveal'));

const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      observer.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });

reveals.forEach(el => observer.observe(el));
