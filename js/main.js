// ============ MENÚ ACTIVO SEGÚN SCROLL ============
const links = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
  let actual = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 140) actual = sec.id;
  });
  links.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === '#' + actual);
  });
});

// ============ ANIMACIÓN AL APARECER ============
const elementos = document.querySelectorAll('.hero-text, .hero-img, .about-img, .about-text, .lang-card, .project-card, .figma-grid img');
elementos.forEach(el => el.classList.add('reveal'));

const observer = new IntersectionObserver((entradas) => {
  entradas.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      observer.unobserve(e.target);
    }
  });
}, { threshold: 0.15 });

elementos.forEach(el => observer.observe(el));

// ============ LIGHTBOX PARA PROTOTIPOS DE FIGMA ============
document.querySelectorAll('.figma-grid img').forEach(img => {
  img.addEventListener('click', () => {
    const overlay = document.createElement('div');
    overlay.className = 'lightbox';
    overlay.innerHTML = `<img src="${img.src}" alt="${img.alt}">`;
    overlay.addEventListener('click', () => overlay.remove());
    document.body.appendChild(overlay);
  });
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') document.querySelector('.lightbox')?.remove();
});
