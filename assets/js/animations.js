/* ============================================
   FUSION INTERPRETER - PREMIUM ANIMATIONS
   Scroll Reveals, Parallax, Counters, Interactions
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize all animations
  initScrollReveal();
  initNavigation();
  initParallax();
  initCounters();
  initTiltEffect();
  initMagneticButtons();
  initSmoothScroll();
  initPreloader();
  initTypingEffect();
  initGlowCards();
  initCursorGlow();
  initMobileMenu();
});

/* ===== SCROLL REVEAL ANIMATIONS ===== */
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal, .reveal-up, .reveal-left, .reveal-right, .reveal-scale, .fade-up-on-scroll');
  
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        // Optionally unobserve after animation
        // observer.unobserve(entry.target);
      }
    });
  }, observerOptions);
  
  revealElements.forEach(el => {
    observer.observe(el);
  });
}

/* ===== NAVIGATION ===== */
function initNavigation() {
  const nav = document.querySelector('.nav-futuristic, .header');
  const navToggle = document.querySelector('.nav-toggle, .nav-open-btn');
  const navLinks = document.querySelector('.nav-links, .navbar');
  const navClose = document.querySelector('.nav-close-btn');
  
  // Scroll effect
  let lastScroll = 0;
  
  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (nav) {
      if (currentScroll > 50) {
        nav.classList.add('scrolled');
      } else {
        nav.classList.remove('scrolled');
      }
      
      // Hide/show on scroll direction
      if (currentScroll > lastScroll && currentScroll > 200) {
        nav.style.transform = 'translateY(-100%)';
      } else {
        nav.style.transform = 'translateY(0)';
      }
    }
    
    lastScroll = currentScroll;
  });
  
  // Mobile toggle
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      navLinks.classList.toggle('active');
      document.body.classList.toggle('nav-open');
    });
  }
  
  if (navClose && navLinks) {
    navClose.addEventListener('click', () => {
      navLinks.classList.remove('active');
      document.body.classList.remove('nav-open');
    });
  }
  
  // Close mobile nav on link click
  const mobileLinks = document.querySelectorAll('.nav-link, .navbar-link');
  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (navLinks) {
        navLinks.classList.remove('active');
        document.body.classList.remove('nav-open');
      }
    });
  });
}

/* ===== PARALLAX EFFECTS ===== */
function initParallax() {
  const parallaxElements = document.querySelectorAll('.parallax, .bg-orb');
  
  window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    
    parallaxElements.forEach(el => {
      const speed = el.dataset.speed || 0.5;
      const yPos = -(scrolled * speed);
      el.style.transform = `translate3d(0, ${yPos}px, 0)`;
    });
  });
  
  // Mouse parallax for floating elements
  const floatingElements = document.querySelectorAll('.floating-element, .hero-banner img');
  
  document.addEventListener('mousemove', (e) => {
    const mouseX = e.clientX / window.innerWidth - 0.5;
    const mouseY = e.clientY / window.innerHeight - 0.5;
    
    floatingElements.forEach(el => {
      const speed = el.dataset.float || 20;
      const x = mouseX * speed;
      const y = mouseY * speed;
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    });
  });
}

/* ===== ANIMATED COUNTERS ===== */
function initCounters() {
  const counters = document.querySelectorAll('.counter, .stat-number, .metricDigitGlow, .hero-stat-number');
  
  const observerOptions = {
    threshold: 0.5
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
        animateCounter(entry.target);
        entry.target.classList.add('counted');
      }
    });
  }, observerOptions);
  
  counters.forEach(counter => observer.observe(counter));
}

function animateCounter(element) {
  const text = element.innerText;
  const match = text.match(/(\d+)/);
  
  if (!match) return;
  
  const target = parseInt(match[0]);
  const suffix = text.replace(/[\d,]/g, '');
  const duration = 2000;
  const start = performance.now();
  
  function update(currentTime) {
    const elapsed = currentTime - start;
    const progress = Math.min(elapsed / duration, 1);
    
    // Easing function
    const easeOutQuart = 1 - Math.pow(1 - progress, 4);
    const current = Math.floor(easeOutQuart * target);
    
    element.innerText = current.toLocaleString() + suffix;
    
    if (progress < 1) {
      requestAnimationFrame(update);
    }
  }
  
  requestAnimationFrame(update);
}

/* ===== 3D TILT EFFECT ===== */
function initTiltEffect() {
  const tiltCards = document.querySelectorAll('.tilt-card, .service-card, .glass-card, .premium-card');
  
  tiltCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      const rotateX = (y - centerY) / 20;
      const rotateY = (centerX - x) / 20;
      
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    });
    
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
    });
  });
}

/* ===== MAGNETIC BUTTONS ===== */
function initMagneticButtons() {
  const magneticElements = document.querySelectorAll('.btn, .magnetic, .cta-btn-dznr, .cool-button');
  
  magneticElements.forEach(el => {
    el.addEventListener('mousemove', (e) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      
      el.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
    });
    
    el.addEventListener('mouseleave', () => {
      el.style.transform = 'translate(0, 0)';
    });
  });
}

/* ===== SMOOTH SCROLL ===== */
function initSmoothScroll() {
  const links = document.querySelectorAll('a[href^="#"]');
  
  links.forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (href === '#') return;
      
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        const headerOffset = 100;
        const elementPosition = target.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
        
        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
}

/* ===== PRELOADER ===== */
function initPreloader() {
  const preloader = document.querySelector('.preloader');
  
  if (preloader) {
    window.addEventListener('load', () => {
      setTimeout(() => {
        preloader.classList.add('hidden');
      }, 500);
    });
  }
}

/* ===== TYPING EFFECT ===== */
function initTypingEffect() {
  const typingElements = document.querySelectorAll('.typing-effect');
  
  typingElements.forEach(el => {
    const text = el.dataset.text || el.innerText;
    el.innerText = '';
    el.style.visibility = 'visible';
    
    let index = 0;
    
    function type() {
      if (index < text.length) {
        el.innerText += text.charAt(index);
        index++;
        setTimeout(type, 50);
      }
    }
    
    // Start typing when element is visible
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        type();
        observer.disconnect();
      }
    });
    
    observer.observe(el);
  });
}

/* ===== GLOW CARDS ON HOVER ===== */
function initGlowCards() {
  const cards = document.querySelectorAll('.service-card, .glass-card, .premium-card, .testimonial-card, .stat-card');
  
  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
    });
  });
}

/* ===== CURSOR EFFECTS ===== */
function initCustomCursor() {
  const cursor = document.createElement('div');
  cursor.className = 'custom-cursor';
  document.body.appendChild(cursor);
  
  const cursorDot = document.createElement('div');
  cursorDot.className = 'cursor-dot';
  document.body.appendChild(cursorDot);
  
  document.addEventListener('mousemove', (e) => {
    cursor.style.left = `${e.clientX}px`;
    cursor.style.top = `${e.clientY}px`;
    cursorDot.style.left = `${e.clientX}px`;
    cursorDot.style.top = `${e.clientY}px`;
  });
  
  // Hover effects
  const hoverElements = document.querySelectorAll('a, button, .card');
  
  hoverElements.forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.classList.add('active');
    });
    
    el.addEventListener('mouseleave', () => {
      cursor.classList.remove('active');
    });
  });
}

/* ===== SCROLL PROGRESS ===== */
function initScrollProgress() {
  const progressBar = document.createElement('div');
  progressBar.className = 'scroll-progress';
  progressBar.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    height: 3px;
    background: linear-gradient(90deg, #a855f7, #06b6d4);
    z-index: 9999;
    transition: width 0.1s ease;
  `;
  document.body.appendChild(progressBar);
  
  window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = (scrollTop / docHeight) * 100;
    progressBar.style.width = `${scrollPercent}%`;
  });
}

/* ===== LAZY LOADING IMAGES ===== */
function initLazyLoad() {
  const images = document.querySelectorAll('img[data-src]');
  
  const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src;
        img.classList.add('loaded');
        imageObserver.unobserve(img);
      }
    });
  });
  
  images.forEach(img => imageObserver.observe(img));
}

/* ===== PARTICLE BACKGROUND ===== */
function initParticles(canvasId) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  
  const ctx = canvas.getContext('2d');
  
  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  
  resize();
  window.addEventListener('resize', resize);
  
  const particles = [];
  const particleCount = 100;
  
  class Particle {
    constructor() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.size = Math.random() * 2 + 1;
      this.speedX = (Math.random() - 0.5) * 0.5;
      this.speedY = (Math.random() - 0.5) * 0.5;
      this.opacity = Math.random() * 0.5 + 0.2;
    }
    
    update() {
      this.x += this.speedX;
      this.y += this.speedY;
      
      if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
      if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
    }
    
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(168, 85, 247, ${this.opacity})`;
      ctx.fill();
    }
  }
  
  for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
  }
  
  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    particles.forEach(particle => {
      particle.update();
      particle.draw();
    });
    
    // Draw connections
    particles.forEach((a, i) => {
      particles.slice(i + 1).forEach(b => {
        const distance = Math.hypot(a.x - b.x, a.y - b.y);
        if (distance < 100) {
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = `rgba(168, 85, 247, ${0.1 * (1 - distance / 100)})`;
          ctx.stroke();
        }
      });
    });
    
    requestAnimationFrame(animate);
  }
  
  animate();
}

/* ===== MARQUEE ANIMATION ===== */
function initMarquee() {
  const marquees = document.querySelectorAll('.marquee-content');
  
  marquees.forEach(marquee => {
    const content = marquee.innerHTML;
    marquee.innerHTML = content + content;
  });
}

/* ===== GSAP-LIKE SCROLL ANIMATIONS ===== */
function initScrollAnimations() {
  const elements = document.querySelectorAll('[data-scroll]');
  
  elements.forEach(el => {
    const scrollType = el.dataset.scroll;
    const delay = el.dataset.scrollDelay || 0;
    
    el.style.transitionDelay = `${delay}ms`;
    
    switch(scrollType) {
      case 'fade':
        el.style.opacity = '0';
        break;
      case 'fade-up':
        el.style.opacity = '0';
        el.style.transform = 'translateY(50px)';
        break;
      case 'fade-down':
        el.style.opacity = '0';
        el.style.transform = 'translateY(-50px)';
        break;
      case 'fade-left':
        el.style.opacity = '0';
        el.style.transform = 'translateX(-50px)';
        break;
      case 'fade-right':
        el.style.opacity = '0';
        el.style.transform = 'translateX(50px)';
        break;
      case 'scale':
        el.style.opacity = '0';
        el.style.transform = 'scale(0.8)';
        break;
    }
    
    el.style.transition = 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
  });
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'none';
      }
    });
  }, { threshold: 0.1 });
  
  elements.forEach(el => observer.observe(el));
}

/* ===== CURSOR GLOW TRACKING ===== */
function initCursorGlow() {
  const cursorGlow = document.querySelector('.cursor-glow');
  
  if (!cursorGlow) return;
  
  // Only enable on desktop
  if (window.innerWidth < 1024) {
    cursorGlow.style.display = 'none';
    return;
  }
  
  document.addEventListener('mousemove', (e) => {
    requestAnimationFrame(() => {
      cursorGlow.style.left = e.clientX + 'px';
      cursorGlow.style.top = e.clientY + 'px';
    });
  });
  
  document.addEventListener('mouseenter', () => {
    cursorGlow.style.opacity = '1';
  });
  
  document.addEventListener('mouseleave', () => {
    cursorGlow.style.opacity = '0';
  });
}

/* ===== MOBILE MENU ===== */
function initMobileMenu() {
  const navToggle = document.querySelector('.nav-toggle');
  const mobileMenu = document.querySelector('.mobile-menu');
  const navbar = document.querySelector('.navbar');
  
  if (navToggle && mobileMenu) {
    navToggle.addEventListener('click', () => {
      navToggle.classList.toggle('active');
      mobileMenu.classList.toggle('active');
      document.body.classList.toggle('menu-open');
    });
    
    // Close menu when clicking a link
    const mobileLinks = mobileMenu.querySelectorAll('.mobile-link');
    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        navToggle.classList.remove('active');
        mobileMenu.classList.remove('active');
        document.body.classList.remove('menu-open');
      });
    });
  }
  
  // Navbar scroll effect
  if (navbar) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    });
  }
}

// Initialize scroll progress
initScrollProgress();

// Add scroll-triggered animations for legacy classes
document.querySelectorAll('.fade-up-on-scroll').forEach(el => {
  el.classList.add('reveal');
});

// Initialize everything on load
window.addEventListener('load', () => {
  initMarquee();
  initScrollAnimations();
  initLazyLoad();
});
