/**
 * PORTAFOLIO PROFESIONAL - Juan Alexander Aguirre
 * Junior Cybersecurity Analyst | AppSec & GRC
 * JavaScript Vanilla - Optimizado para rendimiento y accesibilidad
 */

document.addEventListener('DOMContentLoaded', () => {
  
  const navToggle = document.querySelector('.nav-toggle');
  const navMenu = document.querySelector('.nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');
  const modalTriggers = document.querySelectorAll('[data-modal]');
  const modalClosers = document.querySelectorAll('[data-close-modal]');
  const modals = document.querySelectorAll('.modal');
  const fadeElements = document.querySelectorAll('.fade-in');
  const header = document.querySelector('.header');
  const cvButtons = document.querySelectorAll('[id*="download-cv"]');
  
  // ===== MENÚ MÓVIL =====
  function toggleMenu() {
    const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', !isExpanded);
    navMenu.classList.toggle('active');
  }
  
  function closeMenu() {
    navToggle.setAttribute('aria-expanded', 'false');
    navMenu.classList.remove('active');
  }
  
  if (navToggle) {
    navToggle.addEventListener('click', toggleMenu);
  }
  
  navLinks.forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav') && navMenu.classList.contains('active')) closeMenu();
  });
  
  // ===== HEADER SCROLL EFFECT =====
  let lastScroll = 0;
  window.addEventListener('scroll', () => {
    const current = window.scrollY;
    header.classList.toggle('scrolled', current > 50);
    lastScroll = current;
  }, { passive: true });
  
  // ===== SCROLL SUAVE =====
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (target) {
        const offset = 80;
        const pos = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top: pos, behavior: 'smooth' });
      }
    });
  });
  
  // ===== ANIMACIONES AL SCROLL (Intersection Observer) =====
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
  
  fadeElements.forEach(el => observer.observe(el));
  
  // ===== MODALES =====
  function openModal(id) {
    const modal = document.getElementById(id);
    if (!modal) return;
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    modal.querySelector('.modal-content')?.focus();
  }
  
  function closeModal(modal) {
    modal.hidden = true;
    document.body.style.overflow = '';
  }
  
  modalTriggers.forEach(btn => {
    btn.addEventListener('click', () => openModal(btn.dataset.modal));
  });
  
  modalClosers.forEach(btn => {
    btn.addEventListener('click', (e) => closeModal(e.target.closest('.modal')));
  });
  
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') modals.forEach(m => !m.hidden && closeModal(m));
  });
  
  modals.forEach(modal => {
    const overlay = modal.querySelector('.modal-overlay');
    overlay?.addEventListener('click', () => closeModal(modal));
  });
  
  // ===== CV DOWNLOAD FALLBACK =====
  cvButtons.forEach(btn => {
    if (btn.getAttribute('href') === '#' || !btn.getAttribute('href')) {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        alert('📄 Tu CV en PDF se habilitará tras la primera revisión de despliegue.\n\nMientras tanto, puedes revisar mis proyectos o contactarme.');
      });
    }
  });
  
  console.log('🔐 Portafolio Cyber cargado | Optimizado para rendimiento y accesibilidad');
});