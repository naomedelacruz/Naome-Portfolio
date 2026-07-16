const header = document.querySelector('.site-header');
const glow = document.querySelector('.cursor-glow');
window.addEventListener('scroll', () => header.classList.toggle('scrolled', window.scrollY > 20));
window.addEventListener('pointermove', (event) => { if (glow) { glow.style.left = `${event.clientX}px`; glow.style.top = `${event.clientY}px`; } });
const observer = new IntersectionObserver((entries) => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); } }), { threshold: .12 });
document.querySelectorAll('.reveal').forEach(element => observer.observe(element));
