// Global JavaScript for Al Baraka Associates Website

document.addEventListener('DOMContentLoaded', () => {
  // 1. Header scroll effect
  const header = document.querySelector('.header');
  const scrollThreshold = 50;

  function checkScroll() {
    if (window.scrollY > scrollThreshold) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }

  // Run scroll check on load and scroll
  checkScroll();
  window.addEventListener('scroll', checkScroll);

  // 2. Mobile Nav Toggle
  const navToggle = document.querySelector('.nav-toggle');
  const navMenu = document.querySelector('.nav');
  
  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      navMenu.classList.toggle('active');
      
      // Animate hamburger lines
      const spans = navToggle.querySelectorAll('span');
      if (navMenu.classList.contains('active')) {
        spans[0].style.transform = 'rotate(45deg) translate(6px, 6px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(6px, -7px)';
      } else {
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
      }
    });

    // Close mobile nav when clicking a nav link
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        const spans = navToggle.querySelectorAll('span');
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
      });
    });
  }

  // 3. Builder Assistant Mascot Widget click handling
  const assistantBtn = document.getElementById('assistant-btn');
  const assistantWidget = document.getElementById('assistant-widget');
  
  if (assistantBtn && assistantWidget) {
    assistantBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      assistantWidget.classList.toggle('open');
    });

    // Close menu when clicking outside
    document.addEventListener('click', () => {
      assistantWidget.classList.remove('open');
    });

    // Stop propagation when clicking inside the menu so it doesn't close immediately
    const assistantMenu = document.getElementById('assistant-menu');
    if (assistantMenu) {
      assistantMenu.addEventListener('click', (e) => {
        e.stopPropagation();
      });
    }
  }
});
