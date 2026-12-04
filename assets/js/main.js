/**
 * SAKSHI & ASSOCIATES — COMPLETE JAVASCRIPT
 * Premium Corporate Engineering & Industrial Infrastructure
 * Silvassa, India
 */

document.addEventListener('DOMContentLoaded', () => {
  initStickyHeader();
  initMegaDrawers();
  initMobileNav();
  initHeroCarousel();
  initReelsVideoPlayer();
  initScrollAnimations();
  initFactualCounters();
  initCapabilityExplorer();
  initGalleryFilters();
  initLightbox();
  initFaqAccordion();
});

/**
 * 1. Sticky Navigation Header Transition
 */
function initStickyHeader() {
  const header = document.querySelector('.site-header');
  if (!header) return;

  let ticking = false;
  const updateHeader = () => {
    header.classList.toggle('scrolled', window.scrollY > 30);
    ticking = false;
  };

  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        window.requestAnimationFrame(updateHeader);
        ticking = true;
      }
    },
    { passive: true }
  );
  updateHeader();
}

/**
 * 2. Mega-Drawer Navigation Interaction (Services & Products)
 */
function initMegaDrawers() {
  const megaItems = document.querySelectorAll('.nav-item-mega');
  if (!megaItems.length) return;

  megaItems.forEach(item => {
    const trigger = item.querySelector('.nav-link-has-mega');
    const drawer = item.querySelector('.mega-drawer');
    if (!trigger || !drawer) return;

    let timeoutId = null;

    const openDrawer = () => {
      clearTimeout(timeoutId);
      megaItems.forEach(other => {
        if (other !== item) {
          other.classList.remove('is-active');
          const otherTrigger = other.querySelector('.nav-link-has-mega');
          if (otherTrigger) otherTrigger.setAttribute('aria-expanded', 'false');
        }
      });
      item.classList.add('is-active');
      trigger.setAttribute('aria-expanded', 'true');
    };

    const closeDrawer = () => {
      timeoutId = setTimeout(() => {
        item.classList.remove('is-active');
        trigger.setAttribute('aria-expanded', 'false');
      }, 150);
    };

    item.addEventListener('mouseenter', openDrawer);
    item.addEventListener('mouseleave', closeDrawer);

    trigger.addEventListener('focus', openDrawer);
    drawer.addEventListener('focusin', openDrawer);
    drawer.addEventListener('focusout', (e) => {
      if (!item.contains(e.relatedTarget)) {
        item.classList.remove('is-active');
        trigger.setAttribute('aria-expanded', 'false');
      }
    });

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && item.classList.contains('is-active')) {
        item.classList.remove('is-active');
        trigger.setAttribute('aria-expanded', 'false');
        trigger.focus();
      }
    });
  });

  // QA hook via URL query
  const urlParams = new URLSearchParams(window.location.search);
  if (urlParams.get('qa') === 'services-mega') {
    const sItem = document.querySelector('#megaDrawerServices')?.closest('.nav-item-mega');
    if (sItem) {
      sItem.classList.add('is-active');
      sItem.querySelector('.nav-link-has-mega')?.setAttribute('aria-expanded', 'true');
    }
  } else if (urlParams.get('qa') === 'products-mega') {
    const pItem = document.querySelector('#megaDrawerProducts')?.closest('.nav-item-mega');
    if (pItem) {
      pItem.classList.add('is-active');
      pItem.querySelector('.nav-link-has-mega')?.setAttribute('aria-expanded', 'true');
    }
  }
}

/**
 * 3. Mobile Navigation Drawer & Hamburger
 */
function initMobileNav() {
  const toggleBtn = document.querySelector('.mobile-nav-toggle');
  const drawer = document.querySelector('.mobile-nav-drawer');
  const backdrop = document.querySelector('.mobile-nav-backdrop');
  const navLinks = document.querySelectorAll('.mobile-nav-link, .mobile-sub-link');

  if (!toggleBtn || !drawer || !backdrop) return;

  function toggleMenu(isOpen) {
    const active = isOpen !== undefined ? isOpen : !drawer.classList.contains('active');
    toggleBtn.setAttribute('aria-expanded', active ? 'true' : 'false');
    drawer.classList.toggle('active', active);
    backdrop.classList.toggle('active', active);
    document.body.style.overflow = active ? 'hidden' : '';
  }

  toggleBtn.addEventListener('click', () => toggleMenu());
  backdrop.addEventListener('click', () => toggleMenu(false));
  navLinks.forEach(link => link.addEventListener('click', () => toggleMenu(false)));

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('active')) {
      toggleMenu(false);
    }
  });

  if (new URLSearchParams(window.location.search).get('qa') === 'mobile-drawer') {
    toggleMenu(true);
  }
}

/**
 * 4. Cinematic Hero Slide Rotation with Hover Pause & Touch Swipe
 */
function initHeroCarousel() {
  const slides = document.querySelectorAll('.hero-slide');
  const dots = document.querySelectorAll('.hero-dot');
  const heroSection = document.querySelector('.hero-section');
  if (!slides.length || !dots.length) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let currentIndex = 0;
  let intervalId = null;
  const duration = 6500;

  function showSlide(index) {
    slides.forEach((slide, i) => slide.classList.toggle('active', i === index));
    dots.forEach((dot, i) => {
      dot.classList.toggle('active', i === index);
      dot.setAttribute('aria-current', i === index ? 'true' : 'false');
    });
    currentIndex = index;
  }

  function nextSlide() {
    showSlide((currentIndex + 1) % slides.length);
  }

  function prevSlide() {
    showSlide((currentIndex - 1 + slides.length) % slides.length);
  }

  function startRotation() {
    if (prefersReducedMotion) return;
    stopRotation();
    intervalId = setInterval(nextSlide, duration);
  }

  function stopRotation() {
    if (intervalId) {
      clearInterval(intervalId);
      intervalId = null;
    }
  }

  dots.forEach((dot, idx) => {
    dot.addEventListener('click', () => {
      showSlide(idx);
      startRotation();
    });
  });

  if (heroSection) {
    heroSection.addEventListener('mouseenter', stopRotation);
    heroSection.addEventListener('mouseleave', startRotation);

    // Touch swipe support on mobile
    let touchStartX = 0;
    heroSection.addEventListener(
      'touchstart',
      (e) => {
        touchStartX = e.changedTouches[0].screenX;
      },
      { passive: true }
    );
    heroSection.addEventListener(
      'touchend',
      (e) => {
        const diff = e.changedTouches[0].screenX - touchStartX;
        if (Math.abs(diff) > 45) {
          if (diff < 0) nextSlide();
          else prevSlide();
          startRotation();
        }
      },
      { passive: true }
    );
  }

  startRotation();
}

/**
 * 5. Beyond the Blueprint — Official Instagram Reels Carousel Controls
 * - Supports horizontal scroll-snap navigation via buttons and keyboard arrows
 * - Respects prefers-reduced-motion
 */
function initReelsVideoPlayer() {
  const track = document.querySelector('.reels-track');
  const prevBtn = document.querySelector('.reels-section .carousel-arrow.prev');
  const nextBtn = document.querySelector('.reels-section .carousel-arrow.next');
  if (!track) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const scrollBehavior = prefersReducedMotion ? 'auto' : 'smooth';

  const getStep = () => {
    const firstCard = track.querySelector('.reel-embed-card');
    if (!firstCard) return 320;
    const gap = parseFloat(getComputedStyle(track).columnGap || getComputedStyle(track).gap) || 20;
    return firstCard.getBoundingClientRect().width + gap;
  };

  const updateButtonStates = () => {
    const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth - 2);
    if (prevBtn) {
      const atStart = track.scrollLeft <= 2;
      prevBtn.disabled = atStart;
      prevBtn.setAttribute('aria-disabled', atStart ? 'true' : 'false');
    }
    if (nextBtn) {
      const atEnd = track.scrollLeft >= maxScroll;
      nextBtn.disabled = atEnd;
      nextBtn.setAttribute('aria-disabled', atEnd ? 'true' : 'false');
    }
  };

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      track.scrollBy({ left: -getStep(), behavior: scrollBehavior });
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      track.scrollBy({ left: getStep(), behavior: scrollBehavior });
    });
  }

  track.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      track.scrollBy({ left: getStep(), behavior: scrollBehavior });
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      track.scrollBy({ left: -getStep(), behavior: scrollBehavior });
    }
  });

  track.addEventListener('scroll', updateButtonStates, { passive: true });
  window.addEventListener('resize', updateButtonStates);
  updateButtonStates();
}

/**
 * 6. Refined Scroll Reveals & Staggered Card Entrances
 */
function initScrollAnimations() {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion || !('IntersectionObserver' in window)) return;

  const staggerGroups = [
    '.editorial-trust-grid .editorial-trust-item',
    '.services-stack .service-stack-card',
    '.products-grid .product-card',
    '.leadership-grid .product-card',
    '.leadership-grid .leader-card',
    '.pillars-grid .pillar-card',
    '.workflow-grid .workflow-card',
    '.gallery-grid .gallery-item',
    '.faq-accordion .faq-item'
  ];

  staggerGroups.forEach(selector => {
    const items = document.querySelectorAll(selector);
    items.forEach((el, idx) => {
      el.classList.add('reveal-pending');
      el.style.transitionDelay = `${Math.min(idx * 70, 280)}ms`;
    });
  });

  const singleSelectors = [
    '.intro-media-col',
    '.intro-text-col',
    '.service-featured-card',
    '.split-media-wrapper',
    '.section-title',
    '.cta-banner-title',
    '.office-card'
  ];

  singleSelectors.forEach(selector => {
    document.querySelectorAll(selector).forEach(el => {
      if (!el.classList.contains('reveal-pending')) {
        el.classList.add('reveal-pending');
        if (el.classList.contains('intro-media-col')) {
          el.classList.add('reveal-left');
        } else if (el.classList.contains('intro-text-col')) {
          el.classList.add('reveal-right');
        }
      }
    });
  });

  const targets = document.querySelectorAll('.reveal-pending');
  if (!targets.length) return;

  const revealIfVisible = () => {
    const triggerBottom = window.innerHeight * 0.98;
    targets.forEach(el => {
      if (!el.classList.contains('is-revealed')) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerBottom) {
          el.classList.add('is-revealed');
        }
      }
    });
  };

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight * 0.98) {
          entry.target.classList.add('is-revealed');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.02, rootMargin: '0px 0px -10px 0px' }
  );

  targets.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top <= window.innerHeight * 0.98) {
      el.classList.add('is-revealed');
    } else {
      observer.observe(el);
    }
  });

  window.addEventListener('scroll', revealIfVisible, { passive: true });
  window.addEventListener('resize', revealIfVisible, { passive: true });
}

/**
 * 7. Factual Metric Counters (Only Verified Approved Numbers)
 */
function initFactualCounters() {
  const counters = document.querySelectorAll('[data-count-to]');
  if (!counters.length) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion || !('IntersectionObserver' in window)) return;

  const animateCounter = (el) => {
    const target = parseFloat(el.getAttribute('data-count-to'));
    const suffix = el.getAttribute('data-count-suffix') || '';
    const decimals = parseInt(el.getAttribute('data-count-decimals') || '0', 10);
    if (isNaN(target)) return;

    const totalSteps = 18;
    const stepMs = 24;
    let stepCount = 0;

    const timer = setInterval(() => {
      stepCount += 1;
      const progress = Math.min(stepCount / totalSteps, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = target * eased;
      el.textContent = (decimals > 0 ? current.toFixed(decimals) : Math.round(current)) + suffix;
      if (progress >= 1) {
        clearInterval(timer);
        el.textContent = (decimals > 0 ? target.toFixed(decimals) : target) + suffix;
      }
    }, stepMs);
  };

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.3 }
  );

  counters.forEach(el => observer.observe(el));
}

/**
 * 8. Interactive Engineering Capability Explorer (Tabs & Content Panels)
 */
function initCapabilityExplorer() {
  const explorer = document.querySelector('.capability-explorer');
  if (!explorer) return;

  const tabBtns = explorer.querySelectorAll('.capability-tab-btn');
  const panels = explorer.querySelectorAll('.capability-panel');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-target');
      if (!targetId) return;

      tabBtns.forEach(b => {
        b.classList.toggle('active', b === btn);
        b.setAttribute('aria-selected', b === btn ? 'true' : 'false');
      });

      panels.forEach(panel => {
        panel.classList.toggle('active', panel.id === targetId);
      });
    });
  });
}

/**
 * 9. Gallery Category Filtering
 */
function initGalleryFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('#galleryGrid .gallery-item, .gallery-item');
  const gridItems = document.querySelectorAll('.gallery-item');
  if (!filterBtns.length || !gridItems.length) return;

  // Dynamically populate item count labels so filter badges always stay accurate
  filterBtns.forEach(btn => {
    const filter = btn.getAttribute('data-filter');
    const baseLabel = btn.textContent.replace(/\s*\(\d+\)\s*$/, '').trim();
    let count = 0;
    gridItems.forEach(item => {
      const cats = (item.getAttribute('data-category') || '').split(/\s+/).filter(Boolean);
      if (filter === 'all' || cats.includes(filter)) count += 1;
    });
    btn.textContent = `${baseLabel} (${count})`;
  });

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.getAttribute('data-filter');

      gridItems.forEach(item => {
        const cats = item.getAttribute('data-category') || '';
        const matches = filter === 'all' || cats.split(/\s+/).includes(filter);
        item.style.display = matches ? 'block' : 'none';
      });
    });
  });
}

/**
 * 10. Interactive Filter-Aware Lightbox Modal for Gallery Visuals
 */
function initLightbox() {
  const lightboxModal = document.getElementById('lightboxModal');
  const lightboxImg = document.getElementById('lightboxImage');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxCategory = document.getElementById('lightboxCategory');
  const closeBtn = document.getElementById('lightboxClose');
  const prevBtn = document.getElementById('lightboxPrev');
  const nextBtn = document.getElementById('lightboxNext');

  const allItems = Array.from(document.querySelectorAll('[data-lightbox-src]'));
  if (!allItems.length || !lightboxModal || !lightboxImg) return;

  let visibleItems = [];
  let currentIndex = 0;

  function refreshVisibleItems() {
    visibleItems = allItems.filter(el => el.style.display !== 'none');
    if (!visibleItems.length) visibleItems = allItems;
  }

  function showAtIndex(index) {
    if (!visibleItems.length) return;
    currentIndex = (index + visibleItems.length) % visibleItems.length;
    const item = visibleItems[currentIndex];
    const src = item.getAttribute('data-lightbox-src') || item.getAttribute('src');
    const title = item.getAttribute('data-lightbox-title') || item.getAttribute('alt') || 'Sakshi & Associates Project';
    const category = item.getAttribute('data-lightbox-category') || 'Civil Infrastructure';

    lightboxImg.src = src;
    lightboxImg.alt = title;
    if (lightboxTitle) lightboxTitle.textContent = title;
    if (lightboxCategory) lightboxCategory.textContent = category;

    lightboxModal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightboxModal.classList.remove('active');
    document.body.style.overflow = '';
  }

  allItems.forEach((item) => {
    item.style.cursor = 'pointer';
    const openFromItem = (e) => {
      e.preventDefault();
      refreshVisibleItems();
      const idx = visibleItems.indexOf(item);
      showAtIndex(idx >= 0 ? idx : 0);
    };
    item.addEventListener('click', openFromItem);
    item.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        openFromItem(e);
      }
    });
  });

  if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
  if (nextBtn) nextBtn.addEventListener('click', () => showAtIndex(currentIndex + 1));
  if (prevBtn) prevBtn.addEventListener('click', () => showAtIndex(currentIndex - 1));

  lightboxModal.addEventListener('click', (e) => {
    if (e.target === lightboxModal || e.target.classList.contains('lightbox-dialog')) {
      closeLightbox();
    }
  });

  window.addEventListener('keydown', (e) => {
    if (!lightboxModal.classList.contains('active')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') showAtIndex(currentIndex + 1);
    if (e.key === 'ArrowLeft') showAtIndex(currentIndex - 1);
  });
}

/**
 * 11. Corporate FAQ Accordion
 */
function initFaqAccordion() {
  const faqItems = document.querySelectorAll('.faq-item');
  if (!faqItems.length) return;

  faqItems.forEach(item => {
    const trigger = item.querySelector('.faq-trigger');
    if (!trigger) return;

    trigger.addEventListener('click', () => {
      const isActive = item.classList.contains('active');

      faqItems.forEach(other => {
        if (other !== item) {
          other.classList.remove('active');
          const otherTrigger = other.querySelector('.faq-trigger');
          if (otherTrigger) otherTrigger.setAttribute('aria-expanded', 'false');
        }
      });

      item.classList.toggle('active', !isActive);
      trigger.setAttribute('aria-expanded', !isActive ? 'true' : 'false');
    });
  });
}
