// Portfolio Interactions (Dependency-free ES6)
document.addEventListener('DOMContentLoaded', () => {
  const navbar = document.querySelector('.navbar');
  const navToggle = document.querySelector('.nav-toggle');
  const navLinksContainer = document.querySelector('.nav-links');
  const navLinks = Array.from(document.querySelectorAll('.nav-links a'));
  const sections = Array.from(document.querySelectorAll('section[id]'));
  const fadeElements = Array.from(document.querySelectorAll('.fade-in'));
  const certCards = Array.from(document.querySelectorAll('.cert-card'));
  const yearEl = document.getElementById('year');

  // 1. Dynamic current year in footer
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // 2. Mobile hamburger menu toggle
  if (navToggle && navLinksContainer) {
    navToggle.addEventListener('click', () => {
      const isOpen = navLinksContainer.classList.toggle('active');
      navToggle.classList.toggle('active', isOpen);
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        navLinksContainer.classList.remove('active');
        navToggle.classList.remove('active');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 3. Navbar scroll background state
  const handleNavbarScroll = () => {
    if (!navbar) return;
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  };
  handleNavbarScroll();
  window.addEventListener('scroll', handleNavbarScroll, { passive: true });

  // 4. Smooth scroll-spy highlighting active nav link
  const setActiveNavLink = (id) => {
    navLinks.forEach((link) => {
      const href = link.getAttribute('href');
      link.classList.toggle('active', href === `#${id}`);
    });
  };

  if (sections.length > 0 && navLinks.length > 0) {
    if ('IntersectionObserver' in window) {
      const sectionObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveNavLink(entry.target.id);
            }
          });
        },
        {
          rootMargin: '-35% 0px -55% 0px',
          threshold: 0,
        }
      );

      sections.forEach((section) => sectionObserver.observe(section));
    } else {
      window.addEventListener(
        'scroll',
        () => {
          const scrollPos = window.scrollY + 140;
          sections.forEach((section) => {
            if (
              scrollPos >= section.offsetTop &&
              scrollPos < section.offsetTop + section.offsetHeight
            ) {
              setActiveNavLink(section.id);
            }
          });
        },
        { passive: true }
      );
    }
  }

  // 5. Scroll reveal for .fade-in elements
  if (fadeElements.length > 0) {
    if ('IntersectionObserver' in window) {
      const revealObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('visible');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 }
      );

      fadeElements.forEach((el) => revealObserver.observe(el));
    } else {
      fadeElements.forEach((el) => el.classList.add('visible'));
    }
  }

  // 6. 3D certification card flip toggle (click + Enter / Space)
  certCards.forEach((card) => {
    if (!card.hasAttribute('tabindex')) {
      card.setAttribute('tabindex', '0');
    }
    if (!card.hasAttribute('role')) {
      card.setAttribute('role', 'button');
    }
    card.setAttribute('aria-pressed', 'false');

    const toggleFlip = () => {
      const isFlipped = card.classList.toggle('flipped');
      card.setAttribute('aria-pressed', String(isFlipped));
    };

    card.addEventListener('click', toggleFlip);
    card.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        toggleFlip();
      }
    });
  });
});
/* Mobile horizontal swipe carousel dot indicators */
(function initMobileCarouselDots() {
  const selectors = ['.projects-grid', '.skills-grid', '.cert-grid', '.contact-grid'];

  selectors.forEach((selector) => {
    const grid = document.querySelector(selector);
    if (!grid) return;
    const items = Array.from(grid.children);
    if (items.length < 2) return;

    const dotsWrap = document.createElement('div');
    dotsWrap.className = 'carousel-dots';
    dotsWrap.setAttribute('aria-label', 'Carousel pagination');

    const dots = items.map((item, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = idx === 0 ? 'carousel-dot is-active' : 'carousel-dot';
      btn.setAttribute('aria-label', `Go to item ${idx + 1}`);
      btn.addEventListener('click', () => {
        grid.scrollTo({
          left: item.offsetLeft - grid.offsetLeft,
          behavior: 'smooth'
        });
      });
      dotsWrap.appendChild(btn);
      return btn;
    });

    grid.insertAdjacentElement('afterend', dotsWrap);

    let scrollTimer;
    grid.addEventListener('scroll', () => {
      clearTimeout(scrollTimer);
      scrollTimer = setTimeout(() => {
        const scrollLeft = grid.scrollLeft;
        let closestIdx = 0;
        let minDiff = Infinity;
        items.forEach((item, idx) => {
          const diff = Math.abs((item.offsetLeft - grid.offsetLeft) - scrollLeft);
          if (diff < minDiff) {
            minDiff = diff;
            closestIdx = idx;
          }
        });
        dots.forEach((dot, idx) => {
          dot.classList.toggle('is-active', idx === closestIdx);
        });
      }, 40);
    }, { passive: true });
  });
})();
