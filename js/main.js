/**
 * Wizard of AI - Main JavaScript
 * Handles animations, interactions, and dynamic functionality
 */

document.addEventListener('DOMContentLoaded', function() {
  // Initialize all modules
  initNavbar();
  initScrollReveal();
  initAccordion();
  initMobileNav();
  initSmoothScroll();
});

/**
 * Navbar scroll behavior
 * Adds 'scrolled' class when page is scrolled
 */
function initNavbar() {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;

  const handleScroll = () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };

  // Initial check
  handleScroll();

  // Listen for scroll
  window.addEventListener('scroll', handleScroll, { passive: true });
}

/**
 * Scroll reveal animations
 * Uses Intersection Observer to trigger animations when elements enter viewport
 */
function initScrollReveal() {
  const revealElements = document.querySelectorAll(
    '.scroll-reveal, .scroll-reveal-left, .scroll-reveal-right, .stagger-children'
  );

  if (revealElements.length === 0) return;

  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -100px 0px',
    threshold: 0.1
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // Optionally unobserve after animation
        // observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  revealElements.forEach(el => observer.observe(el));
}

/**
 * Accordion functionality
 * Handles expand/collapse of accordion items
 */
function initAccordion() {
  const accordionItems = document.querySelectorAll('.accordion-item');

  if (accordionItems.length === 0) return;

  accordionItems.forEach(item => {
    const header = item.querySelector('.accordion-header');

    if (!header) return;

    header.addEventListener('click', () => {
      const isActive = item.classList.contains('active');

      // Close all accordion items
      accordionItems.forEach(otherItem => {
        otherItem.classList.remove('active');
      });

      // Toggle current item
      if (!isActive) {
        item.classList.add('active');
      }
    });
  });
}

/**
 * Mobile navigation toggle
 * Handles hamburger menu for mobile devices
 */
function initMobileNav() {
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.navbar-links');

  if (!navToggle || !navLinks) return;

  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    navToggle.classList.toggle('active');

    // Toggle aria-expanded
    const isExpanded = navLinks.classList.contains('active');
    navToggle.setAttribute('aria-expanded', isExpanded);
  });

  // Close menu when clicking a link
  const links = navLinks.querySelectorAll('.nav-link');
  links.forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('active');
      navToggle.classList.remove('active');
    });
  });

  // Close menu when clicking outside
  document.addEventListener('click', (e) => {
    if (!navToggle.contains(e.target) && !navLinks.contains(e.target)) {
      navLinks.classList.remove('active');
      navToggle.classList.remove('active');
    }
  });
}

/**
 * Smooth scroll for anchor links
 * Provides smooth scrolling to sections with offset for fixed navbar
 */
function initSmoothScroll() {
  const anchorLinks = document.querySelectorAll('a[href^="#"]');

  anchorLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');

      // Skip if it's just "#" or empty
      if (href === '#' || href === '') return;

      const target = document.querySelector(href);

      if (target) {
        e.preventDefault();

        const navbarHeight = document.querySelector('.navbar')?.offsetHeight || 80;
        const targetPosition = target.getBoundingClientRect().top + window.scrollY - navbarHeight - 20;

        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });

        // Update URL without scrolling
        history.pushState(null, '', href);
      }
    });
  });
}

/**
 * Utility: Debounce function
 * Limits the rate at which a function can fire
 */
function debounce(func, wait = 100) {
  let timeout;
  return function(...args) {
    clearTimeout(timeout);
    timeout = setTimeout(() => func.apply(this, args), wait);
  };
}

/**
 * Utility: Throttle function
 * Ensures function is called at most once per specified period
 */
function throttle(func, limit = 100) {
  let inThrottle;
  return function(...args) {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
}

/**
 * Journey dots hover effect
 * Adds a subtle animation when hovering over journey dots
 */
function initJourneyDots() {
  const dots = document.querySelectorAll('.journey-dot');

  dots.forEach(dot => {
    dot.addEventListener('mouseenter', () => {
      // Add pulse effect to siblings
      dots.forEach(otherDot => {
        if (otherDot !== dot) {
          otherDot.style.opacity = '0.5';
        }
      });
    });

    dot.addEventListener('mouseleave', () => {
      dots.forEach(otherDot => {
        otherDot.style.opacity = '1';
      });
    });
  });
}

// Initialize journey dots on load
document.addEventListener('DOMContentLoaded', initJourneyDots);

/**
 * Parallax effect for hero background
 * Subtle movement based on scroll position
 */
function initParallax() {
  const heroGlows = document.querySelectorAll('.hero-glow');

  if (heroGlows.length === 0) return;

  const handleParallax = throttle(() => {
    const scrolled = window.scrollY;

    heroGlows.forEach((glow, index) => {
      const speed = 0.3 + (index * 0.1);
      const yPos = scrolled * speed;
      glow.style.transform = `translateY(${yPos}px)`;
    });
  }, 16);

  window.addEventListener('scroll', handleParallax, { passive: true });
}

// Initialize parallax on load (only if not prefers-reduced-motion)
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.addEventListener('DOMContentLoaded', initParallax);
}

/**
 * Form validation helper (for future use)
 */
function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

/**
 * Analytics event helper (for future use)
 */
function trackEvent(category, action, label) {
  // Placeholder for analytics implementation
  console.log('Event tracked:', { category, action, label });

  // Example Google Analytics 4 implementation:
  // if (typeof gtag !== 'undefined') {
  //   gtag('event', action, {
  //     event_category: category,
  //     event_label: label
  //   });
  // }
}

// Export utilities for potential external use
window.WizardOfAI = {
  debounce,
  throttle,
  validateEmail,
  trackEvent
};
