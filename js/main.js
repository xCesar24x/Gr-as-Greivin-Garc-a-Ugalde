/**
 * ============================================================
 * GRÚAS GREIVIN GARCÍA UGALDE — main.js
 * Animaciones, interactividad, carrusel y comportamientos
 * ============================================================
 */

'use strict';

// ============================================================
// 1. CONSTANTS
// ============================================================
const PHONE = '+50688886212';
const WA_MSG = 'Hola, necesito servicio de grúa plataforma. ¿Me pueden ayudar?';
const WA_URL = `https://wa.me/${PHONE.replace('+', '')}?text=${encodeURIComponent(WA_MSG)}`;

// ============================================================
// 2. DOM READY
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
  initHeader();
  initMobileMenu();
  initFloatingCTAs();
  initScrollAnimations();
  initTrustBar();
  initServiceCards();
  initTestimonials();
  initSwiper();
  initSmoothScroll();
  initHapticFeedback();
});

// ============================================================
// 3. HEADER — Scroll effect
// ============================================================
function initHeader() {
  const header = document.getElementById('header');
  if (!header) return;

  let lastScroll = 0;
  let ticking = false;

  const handleScroll = () => {
    const currentScroll = window.scrollY;

    if (currentScroll > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    lastScroll = currentScroll;
    ticking = false;
  };

  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(handleScroll);
      ticking = true;
    }
  }, { passive: true });
}

// ============================================================
// 4. MOBILE MENU
// ============================================================
function initMobileMenu() {
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

  if (!hamburger || !mobileMenu) return;

  const toggleMenu = () => {
    const isOpen = mobileMenu.classList.toggle('open');
    hamburger.classList.toggle('active', isOpen);
    hamburger.setAttribute('aria-expanded', String(isOpen));
    document.body.style.overflow = isOpen ? 'hidden' : '';
  };

  const closeMenu = () => {
    mobileMenu.classList.remove('open');
    hamburger.classList.remove('active');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  };

  hamburger.addEventListener('click', toggleMenu);

  // Close on nav link click
  mobileNavLinks.forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  // Close on outside click
  document.addEventListener('click', (e) => {
    if (!mobileMenu.contains(e.target) && !hamburger.contains(e.target)) {
      closeMenu();
    }
  });

  // Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMenu();
  });
}

// ============================================================
// 5. FLOATING CTAs
// ============================================================
function initFloatingCTAs() {
  const floatCall = document.getElementById('float-call');
  const floatWa = document.getElementById('float-wa');
  const footer = document.getElementById('footer');

  if (!floatCall || !floatWa) return;

  // Animate in after 600ms
  setTimeout(() => {
    floatCall.classList.add('ready');
    setTimeout(() => {
      floatWa.classList.add('ready');
    }, 150);
  }, 600);

  // Dim when footer is visible
  if (footer) {
    const footerObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        floatCall.classList.toggle('dim', entry.isIntersecting);
        floatWa.classList.toggle('dim', entry.isIntersecting);
      });
    }, { threshold: 0.3 });

    footerObserver.observe(footer);
  }

  // Stagger pulse animation
  floatCall.style.animationDelay = '0s';
  floatWa.style.animationDelay = '1.25s';
}

// ============================================================
// 6. SCROLL ANIMATIONS — Generic .animate-on-scroll
// ============================================================
function initScrollAnimations() {
  const elements = document.querySelectorAll('.animate-on-scroll');
  if (!elements.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -40px 0px'
  });

  elements.forEach(el => observer.observe(el));
}

// ============================================================
// 7. TRUST BAR ANIMATIONS
// ============================================================
function initTrustBar() {
  const trustItems = document.querySelectorAll('.trust-item');
  if (!trustItems.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const items = entry.target.querySelectorAll('.trust-item');
        items.forEach((item, i) => {
          const delay = parseInt(item.dataset.delay || '0', 10);
          setTimeout(() => {
            item.classList.add('visible');
          }, delay);
        });
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  const trustBar = document.getElementById('trust-bar');
  if (trustBar) observer.observe(trustBar);
}

// ============================================================
// 8. SERVICE CARDS STAGGER ANIMATION
// ============================================================
function initServiceCards() {
  const cards = document.querySelectorAll('.service-card');
  if (!cards.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const card = entry.target;
        const delay = parseInt(card.dataset.delay || '0', 10);
        setTimeout(() => {
          card.classList.add('visible');
        }, delay);
        observer.unobserve(card);
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -30px 0px'
  });

  cards.forEach(card => observer.observe(card));
}

// ============================================================
// 9. TESTIMONIALS ANIMATION
// ============================================================
function initTestimonials() {
  const cards = document.querySelectorAll('.testimonial-card');
  if (!cards.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, i * 100);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  cards.forEach(card => observer.observe(card));
}

// ============================================================
// 10. SWIPER CAROUSEL
// ============================================================
function initSwiper() {
  if (typeof Swiper === 'undefined') {
    console.warn('Swiper not loaded');
    return;
  }

  new Swiper('.gallery-swiper', {
    // Core settings
    slidesPerView: 1,
    spaceBetween: 16,
    loop: true,
    grabCursor: true,
    centeredSlides: true,

    // Responsive breakpoints
    breakpoints: {
      640: {
        slidesPerView: 1.3,
        spaceBetween: 20,
      },
      768: {
        slidesPerView: 1.7,
        spaceBetween: 24,
      },
      1024: {
        slidesPerView: 2.2,
        spaceBetween: 28,
      },
    },

    // Auto-play
    autoplay: {
      delay: 5000,
      disableOnInteraction: false,
      pauseOnMouseEnter: true,
    },

    // Pagination
    pagination: {
      el: '.swiper-pagination',
      clickable: true,
      dynamicBullets: true,
    },

    // Navigation arrows
    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
    },

    // Accessibility
    a11y: {
      prevSlideMessage: 'Diapositiva anterior',
      nextSlideMessage: 'Diapositiva siguiente',
      firstSlideMessage: 'Primera diapositiva',
      lastSlideMessage: 'Última diapositiva',
    },

    // Lazy loading
    lazy: {
      loadPrevNext: true,
    },

    // Effects
    speed: 500,
    effect: 'slide',
  });
}

// ============================================================
// 11. SMOOTH SCROLL for anchor links
// ============================================================
function initSmoothScroll() {
  const HEADER_HEIGHT = 68;

  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (href === '#') return;

      const target = document.querySelector(href);
      if (!target) return;

      e.preventDefault();

      const targetTop = target.getBoundingClientRect().top + window.scrollY - HEADER_HEIGHT;

      window.scrollTo({
        top: targetTop,
        behavior: 'smooth'
      });

      // Update URL without jumping
      history.pushState(null, '', href);
    });
  });
}

// ============================================================
// 12. HAPTIC FEEDBACK on mobile CTAs
// ============================================================
function initHapticFeedback() {
  const ctaButtons = document.querySelectorAll(
    '.floating-cta, .btn-primary, .btn-whatsapp, .btn-call-header'
  );

  ctaButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      if ('vibrate' in navigator) {
        navigator.vibrate(50);
      }
    });

    // Touch feedback animation
    btn.addEventListener('touchstart', () => {
      btn.style.transform = 'scale(0.95)';
    }, { passive: true });

    btn.addEventListener('touchend', () => {
      btn.style.transform = '';
    }, { passive: true });
  });
}

// ============================================================
// 13. PROVINCE CHIPS hover animation
// ============================================================
document.querySelectorAll('.province-chip').forEach((chip, i) => {
  chip.style.transitionDelay = `${i * 40}ms`;
});

// ============================================================
// 14. INTERSECTION OBSERVER UTILITY
// ============================================================
function createObserver(callback, options = {}) {
  return new IntersectionObserver(callback, {
    threshold: 0.15,
    rootMargin: '0px 0px -30px 0px',
    ...options
  });
}

// ============================================================
// 15. KEYBOARD NAVIGATION IMPROVEMENTS
// ============================================================
document.addEventListener('keydown', (e) => {
  // Pressing Enter on card-like elements
  if (e.key === 'Enter') {
    const target = e.target;
    if (target.classList.contains('service-card')) {
      target.click();
    }
  }
});

// ============================================================
// 16. PERFORMANCE — Preload images when near viewport
// ============================================================
function preloadNearbyImages() {
  const images = document.querySelectorAll('img[data-src]');
  if (!images.length) return;

  const imgObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src;
        img.removeAttribute('data-src');
        imgObserver.unobserve(img);
      }
    });
  }, { rootMargin: '200px 0px' });

  images.forEach(img => imgObserver.observe(img));
}

preloadNearbyImages();

// ============================================================
// 17. ANALYTICS EVENTS (stub — ready for Google Analytics)
// ============================================================
function trackEvent(category, action, label) {
  if (typeof gtag !== 'undefined') {
    gtag('event', action, {
      event_category: category,
      event_label: label,
    });
  }
  // Console log for development
  console.log(`📊 Event: ${category} → ${action} → ${label}`);
}

// Track CTA clicks
document.getElementById('hero-call-btn')?.addEventListener('click', () => {
  trackEvent('CTA', 'click', 'Hero Call Button');
});

document.getElementById('hero-wa-btn')?.addEventListener('click', () => {
  trackEvent('CTA', 'click', 'Hero WhatsApp Button');
});

document.getElementById('float-call')?.addEventListener('click', () => {
  trackEvent('CTA', 'click', 'Floating Call Button');
});

document.getElementById('float-wa')?.addEventListener('click', () => {
  trackEvent('CTA', 'click', 'Floating WhatsApp Button');
});

document.getElementById('final-call-btn')?.addEventListener('click', () => {
  trackEvent('CTA', 'click', 'Final CTA Call Button');
});

document.getElementById('final-wa-btn')?.addEventListener('click', () => {
  trackEvent('CTA', 'click', 'Final CTA WhatsApp Button');
});

// ============================================================
// 18. CONSOLE BRANDING
// ============================================================
console.log(
  '%c🚛 Grúas Greivin García Ugalde\n%cServicio de Plataforma y Transporte · 24/7 · +506 8888-6212',
  'color: #C62828; font-size: 18px; font-weight: bold;',
  'color: #1B2A4A; font-size: 12px;'
);
