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
  initExpertiseSwitcher();
  initEthosTimeline();
  initGroupHistoryTimeline();
  initServiceExplorers();
  initExecutionTimeline();
  initRequirementSelector();
  initGoogleReviewLinkNote();
  initGalleryFilters();
  initLightbox();
  initFaqAccordion();
  initProductCategoryNav();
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
    '.product-range-grid .product-range-card',
    '.enquiry-process-grid .enquiry-step-card',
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
 * 8B. Homepage Interactive Split-Screen Capability Switcher
 */
function initExpertiseSwitcher() {
  const switcher = document.getElementById('expertiseSwitcher');
  if (!switcher) return;

  const navBtns = Array.from(switcher.querySelectorAll('.capability-nav-btn'));
  const stage = document.getElementById('capabilityStage');
  const stageImg = document.getElementById('capabilityStageImg');
  const stageTag = document.getElementById('capabilityStageTag');
  const stageTitle = document.getElementById('capabilityStageTitle');
  const stageDesc = document.getElementById('capabilityStageDesc');
  const stageNote = document.getElementById('capabilityStageNote');
  const stageLink = document.getElementById('capabilityStageLink');

  if (!navBtns.length || !stage) return;

  const capabilities = [
    {
      tag: '01 / Industrial Construction',
      img: 'assets/images/construction/site-work-4.jpeg',
      alt: 'Industrial factory shed structural steel rafters and construction site',
      title: 'Industrial Construction',
      desc: 'Turnkey civil construction for manufacturing facilities, factory sheds, PEB foundations, heavy machinery beds and industrial utility structures.',
      note: 'Scope covers industrial sheds, machine foundations, and on-site civil utilities.',
      href: 'services.html#industrial'
    },
    {
      tag: '02 / Infrastructure Development (Illustrative)',
      img: 'assets/images/construction/industrial-road-infrastructure.jpg',
      alt: 'Illustrative industrial site grading and concrete access road',
      title: 'Infrastructure Development',
      desc: 'Site grading, internal industrial roads, storm-water drainage networks, culverts and civil site development.',
      note: 'Illustrative industrial infrastructure imagery representing core grading and drainage capabilities.',
      href: 'services.html#infrastructure'
    },
    {
      tag: '03 / Residential Projects',
      img: 'assets/images/construction/road-grading.webp',
      alt: 'Multi-unit reinforced concrete RCC frame structure and slab formwork',
      title: 'Residential Projects',
      desc: 'RCC frame structures, bungalows, multi-unit residential apartments, waterproofing and structural renovations.',
      note: 'Reinforced cement concrete framing, waterproofing, and structural renovation works.',
      href: 'services.html#residential'
    },
    {
      tag: '04 / Project Management & Consultancy (Illustrative)',
      img: 'assets/images/construction/civil-consultancy-boq.jpg',
      alt: 'Illustrative engineering drawings, scale ruler, and site supervision',
      title: 'Project Management & Consultancy',
      desc: 'Engineering planning, BOQ estimation, vendor coordination, quality assurance and on-site civil supervision.',
      note: 'Illustrative site engineering workspace representing civil consultancy and BOQ estimation.',
      href: 'services.html#consultancy'
    }
  ];

  const activate = (idx) => {
    const item = capabilities[idx];
    if (!item) return;

    navBtns.forEach((b, i) => {
      const isSelected = i === idx;
      b.classList.toggle('active', isSelected);
      b.setAttribute('aria-selected', isSelected ? 'true' : 'false');
    });

    stage.classList.add('is-switching');
    window.setTimeout(() => {
      if (stageImg) {
        stageImg.src = item.img;
        stageImg.alt = item.alt;
      }
      if (stageTag) stageTag.textContent = item.tag;
      if (stageTitle) stageTitle.textContent = item.title;
      if (stageDesc) stageDesc.textContent = item.desc;
      if (stageNote) stageNote.textContent = item.note;
      if (stageLink) stageLink.setAttribute('href', item.href);
      stage.classList.remove('is-switching');
    }, 120);
  };

  navBtns.forEach((btn, idx) => {
    btn.addEventListener('click', () => activate(idx));
    btn.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
        e.preventDefault();
        const next = (idx + 1) % navBtns.length;
        navBtns[next].focus();
        activate(next);
      } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
        e.preventDefault();
        const prev = (idx - 1 + navBtns.length) % navBtns.length;
        navBtns[prev].focus();
        activate(prev);
      }
    });
  });
}

/**
 * 8C. Interactive 5-Stage Engineering Ethos Project Execution Timeline
 */
function initEthosTimeline() {
  const timeline = document.getElementById('ethosTimeline');
  if (!timeline) return;

  const stepBtns = Array.from(timeline.querySelectorAll('.ethos-step-btn'));
  const progressFill = document.getElementById('ethosProgressFill');
  const iconBox = document.getElementById('ethosDetailIcon');
  const kickerEl = document.getElementById('ethosDetailKicker');
  const titleEl = document.getElementById('ethosDetailTitle');
  const descEl = document.getElementById('ethosDetailDesc');

  const stages = [
    {
      kicker: 'Stage 01 / Site Survey & BOQ',
      title: '01 — Site Survey & BOQ',
      desc: 'Initial site inspection, level assessment, scope review, and structured Bill of Quantities (BOQ) preparation to establish transparent budget and engineering baselines before excavation.',
      icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="14" y2="17"/></svg>'
    },
    {
      kicker: 'Stage 02 / Foundation & Excavation',
      title: '02 — Foundation & Excavation',
      desc: 'Site clearance, bulk earthwork, trench excavation, leveling, and reinforced concrete bed casting tailored to structural load requirements and utility routing.',
      icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 20h20"/><path d="M5 20V8l7-4 7 4v12"/><path d="M9 20v-5h6v5"/></svg>'
    },
    {
      kicker: 'Stage 03 / Structural Execution',
      title: '03 — Structural Execution',
      desc: 'Coordinated civil execution spanning RCC columns, beams, slab pours, masonry works, PEB structural erection, and site infrastructure connectivity under active supervision.',
      icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="21" x2="9" y2="9"/></svg>'
    },
    {
      kicker: 'Stage 04 / Quality Testing',
      title: '04 — Quality Testing',
      desc: 'Consistent visual and technical inspection of materials, alignment, concrete curing, formwork stability, and workmanship checks aligned with approved structural drawings.',
      icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>'
    },
    {
      kicker: 'Stage 05 / Project Handover',
      title: '05 — Project Handover',
      desc: 'Final site walkthrough, snag resolution, cleaning, billing closure, and orderly civil handover backed by clear engineering communication throughout execution.',
      icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>'
    }
  ];

  const selectStage = (idx) => {
    const stage = stages[idx];
    if (!stage) return;

    stepBtns.forEach((btn, i) => {
      btn.classList.toggle('active', i === idx);
      btn.classList.toggle('is-complete', i < idx);
      btn.setAttribute('aria-selected', i === idx ? 'true' : 'false');
    });

    if (progressFill) {
      const pct = (idx / Math.max(1, stages.length - 1)) * 100;
      progressFill.style.setProperty('--ethos-progress', `${pct}%`);
    }
    if (iconBox) iconBox.innerHTML = stage.icon;
    if (kickerEl) kickerEl.textContent = stage.kicker;
    if (titleEl) titleEl.textContent = stage.title;
    if (descEl) descEl.textContent = stage.desc;
  };

  stepBtns.forEach((btn, idx) => {
    btn.addEventListener('click', () => selectStage(idx));
    btn.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        e.preventDefault();
        const next = (idx + 1) % stepBtns.length;
        stepBtns[next].focus();
        selectStage(next);
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        const prev = (idx - 1 + stepBtns.length) % stepBtns.length;
        stepBtns[prev].focus();
        selectStage(prev);
      }
    });
  });

  selectStage(0);
}

/**
 * 8D. Google Reviews Trust Action Disclosure
 */
function initGoogleReviewLinkNote() {
  const btn = document.getElementById('readGoogleReviewsBtn');
  const note = document.getElementById('gbpStatusNote');
  if (!btn || !note) return;

  btn.addEventListener('click', () => {
    const isHidden = note.hidden;
    note.hidden = !isHidden;
    btn.setAttribute('aria-expanded', isHidden ? 'true' : 'false');
  });
}

/**
 * 8E. About Page Visual Group History Timeline Highlight
 */
function initGroupHistoryTimeline() {
  const timeline = document.getElementById('groupHistoryTimeline');
  if (!timeline) return;

  const cards = Array.from(timeline.querySelectorAll('.group-milestone-card'));
  if (!cards.length) return;

  cards.forEach((card) => {
    card.addEventListener('click', () => {
      cards.forEach(c => c.classList.remove('is-active'));
      card.classList.add('is-active');
    });
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        cards.forEach(c => c.classList.remove('is-active'));
        card.classList.add('is-active');
      }
    });
  });
}

/**
 * 8F. Services Page Compact Capability Explorers (Within Each Service Section)
 */
function initServiceExplorers() {
  const explorers = document.querySelectorAll('.svc-explorer');
  if (!explorers.length) return;

  explorers.forEach((explorer) => {
    const tabs = Array.from(explorer.querySelectorAll('.svc-explorer-tab'));
    const panel = explorer.querySelector('.svc-explorer-panel');
    if (!tabs.length || !panel) return;

    const activateTab = (idx) => {
      tabs.forEach((tab, i) => {
        const isSelected = i === idx;
        tab.classList.toggle('active', isSelected);
        tab.setAttribute('aria-selected', isSelected ? 'true' : 'false');
      });
      const detailText = tabs[idx].getAttribute('data-detail');
      if (detailText) panel.textContent = detailText;
    };

    tabs.forEach((tab, idx) => {
      tab.addEventListener('click', () => activateTab(idx));
      tab.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
          e.preventDefault();
          const next = (idx + 1) % tabs.length;
          tabs[next].focus();
          activateTab(next);
        } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
          e.preventDefault();
          const prev = (idx - 1 + tabs.length) % tabs.length;
          tabs[prev].focus();
          activateTab(prev);
        }
      });
    });
  });
}

/**
 * 8G. Services Page 5-Stage Execution Approach Timeline
 */
function initExecutionTimeline() {
  const timeline = document.getElementById('executionApproachTimeline');
  if (!timeline) return;

  const stepBtns = Array.from(timeline.querySelectorAll('.ethos-step-btn'));
  const progressFill = document.getElementById('execProgressFill');
  const iconBox = document.getElementById('execDetailIcon');
  const kickerEl = document.getElementById('execDetailKicker');
  const titleEl = document.getElementById('execDetailTitle');
  const descEl = document.getElementById('execDetailDesc');

  const stages = [
    {
      kicker: 'Stage 01 / Initial Discussion',
      title: '01 — Initial Discussion',
      desc: "Understanding the client's requirements, project objectives and site context before planning begins.",
      icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>'
    },
    {
      kicker: 'Stage 02 / Site Assessment & Planning',
      title: '02 — Site Assessment & Planning',
      desc: 'Reviewing the site requirements and developing the appropriate planning approach for civil execution.',
      icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>'
    },
    {
      kicker: 'Stage 03 / BOQ & Coordination',
      title: '03 — BOQ & Coordination',
      desc: 'Quantity estimation, BOQ preparation and coordination of project requirements prior to mobilization.',
      icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="14" y2="17"/></svg>'
    },
    {
      kicker: 'Stage 04 / Execution & Supervision',
      title: '04 — Execution & Supervision',
      desc: 'Civil construction activities and on-site coordination carried out according to project requirements.',
      icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="21" x2="9" y2="9"/></svg>'
    },
    {
      kicker: 'Stage 05 / Review & Handover',
      title: '05 — Review & Handover',
      desc: 'Project review and handover activities completed based on the agreed civil scope.',
      icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>'
    }
  ];

  const selectStage = (idx) => {
    const stage = stages[idx];
    if (!stage) return;

    stepBtns.forEach((btn, i) => {
      btn.classList.toggle('active', i === idx);
      btn.classList.toggle('is-complete', i < idx);
      btn.setAttribute('aria-selected', i === idx ? 'true' : 'false');
    });

    if (progressFill) {
      const pct = (idx / Math.max(1, stages.length - 1)) * 100;
      progressFill.style.setProperty('--exec-progress', `${pct}%`);
    }
    if (iconBox) iconBox.innerHTML = stage.icon;
    if (kickerEl) kickerEl.textContent = stage.kicker;
    if (titleEl) titleEl.textContent = stage.title;
    if (descEl) descEl.textContent = stage.desc;
  };

  stepBtns.forEach((btn, idx) => {
    btn.addEventListener('click', () => selectStage(idx));
    btn.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        e.preventDefault();
        const next = (idx + 1) % stepBtns.length;
        stepBtns[next].focus();
        selectStage(next);
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        const prev = (idx - 1 + stepBtns.length) % stepBtns.length;
        stepBtns[prev].focus();
        selectStage(prev);
      }
    });
  });

  selectStage(0);
}

/**
 * 8H. Services Page "What Are You Planning to Build?" Requirement Selector
 */
function initRequirementSelector() {
  const container = document.getElementById('requirementSelector');
  if (!container) return;

  const btns = Array.from(container.querySelectorAll('.req-selector-btn'));
  const titleEl = document.getElementById('reqResultTitle');
  const descEl = document.getElementById('reqResultDesc');
  const sectionLink = document.getElementById('reqSectionLink');
  const contactLink = document.getElementById('reqContactLink');
  if (!btns.length) return;

  const options = [
    {
      title: 'Recommended Capability: 01 — Industrial Construction',
      desc: 'Covers turnkey civil construction for manufacturing facilities, factory sheds, PEB foundations, heavy machinery beds and industrial utility structures.',
      sectionHref: '#discipline-01',
      sectionLabel: 'Inspect Industrial Construction',
      contactHref: 'contact.html?service=industrial'
    },
    {
      title: 'Recommended Capability: 02 — Infrastructure Development',
      desc: 'Covers site grading, internal industrial roads, storm-water drainage networks, culverts and civil site development works.',
      sectionHref: '#discipline-02',
      sectionLabel: 'Inspect Infrastructure Development',
      contactHref: 'contact.html?service=infrastructure'
    },
    {
      title: 'Recommended Capability: 03 — Residential Projects',
      desc: 'Covers RCC frame structures, residential bungalows, multi-unit residential apartments, waterproofing and structural renovations.',
      sectionHref: '#discipline-03',
      sectionLabel: 'Inspect Residential Projects',
      contactHref: 'contact.html?service=residential'
    },
    {
      title: 'Recommended Capability: 04 — Project Management & Consultancy',
      desc: 'Covers engineering planning, BOQ estimation, vendor coordination, quality assurance and on-site civil supervision.',
      sectionHref: '#discipline-04',
      sectionLabel: 'Inspect Consultancy Services',
      contactHref: 'contact.html?service=consultancy'
    }
  ];

  const activateReq = (idx) => {
    const opt = options[idx];
    if (!opt) return;

    btns.forEach((b, i) => {
      const active = i === idx;
      b.classList.toggle('active', active);
      b.setAttribute('aria-selected', active ? 'true' : 'false');
    });

    if (titleEl) titleEl.textContent = opt.title;
    if (descEl) descEl.textContent = opt.desc;
    if (sectionLink) {
      sectionLink.setAttribute('href', opt.sectionHref);
      sectionLink.textContent = opt.sectionLabel;
    }
    if (contactLink) contactLink.setAttribute('href', opt.contactHref);
  };

  btns.forEach((btn, idx) => {
    btn.addEventListener('click', () => activateReq(idx));
  });
}

/**
 * 9. Gallery Category Filtering
 */
function initGalleryFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const gridEl = document.getElementById('galleryGrid');
  const gridItems = document.querySelectorAll('#galleryGrid .gallery-item, .gallery-item');
  const countBadge = document.getElementById('galleryTotalBadge');
  const emptyState = document.getElementById('galleryEmptyState');
  if (!filterBtns.length || !gridItems.length) return;

  const getCountForFilter = (filter) => {
    let count = 0;
    gridItems.forEach(item => {
      const cats = (item.getAttribute('data-category') || '').split(/\s+/).filter(Boolean);
      if (filter === 'all' || cats.includes(filter)) count += 1;
    });
    return count;
  };

  // Dynamically populate item count labels so filter badges always stay accurate
  filterBtns.forEach(btn => {
    const filter = btn.getAttribute('data-filter');
    const baseLabel = btn.textContent.replace(/\s*\(\d+\)\s*$/, '').trim();
    btn.dataset.baseLabel = baseLabel;
    const count = getCountForFilter(filter);
    btn.textContent = `${baseLabel} (${count})`;
    btn.setAttribute('aria-pressed', btn.classList.contains('active') ? 'true' : 'false');
  });

  if (countBadge) {
    const total = gridItems.length;
    countBadge.textContent = `${total} ${total === 1 ? 'Photograph' : 'Photographs'} Archived`;
  }

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-pressed', 'true');

      const filter = btn.getAttribute('data-filter');
      if (gridEl) {
        gridEl.classList.toggle('is-filtered', filter !== 'all');
      }

      let visibleCount = 0;
      gridItems.forEach(item => {
        const cats = (item.getAttribute('data-category') || '').split(/\s+/).filter(Boolean);
        const matches = filter === 'all' || cats.includes(filter);
        item.style.display = matches ? 'block' : 'none';
        if (matches) visibleCount += 1;
      });

      if (countBadge) {
        const label = btn.dataset.baseLabel || 'Works';
        countBadge.textContent = filter === 'all'
          ? `${visibleCount} ${visibleCount === 1 ? 'Photograph' : 'Photographs'} Archived`
          : `Showing ${visibleCount} — ${label}`;
      }

      if (emptyState) {
        emptyState.classList.toggle('visible', visibleCount === 0);
      }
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
  const lightboxCounter = document.getElementById('lightboxCounter');
  const imgContainer = lightboxModal?.querySelector('.lightbox-image-container');
  const closeBtn = document.getElementById('lightboxClose');
  const prevBtn = document.getElementById('lightboxPrev');
  const nextBtn = document.getElementById('lightboxNext');

  const allItems = Array.from(document.querySelectorAll('[data-lightbox-src]'));
  if (!allItems.length || !lightboxModal || !lightboxImg) return;

  let visibleItems = [];
  let currentIndex = 0;
  let lastFocusedEl = null;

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
    if (lightboxCounter) {
      const curStr = String(currentIndex + 1).padStart(2, '0');
      const totStr = String(visibleItems.length).padStart(2, '0');
      lightboxCounter.textContent = `${curStr} / ${totStr}`;
    }

    const wasActive = lightboxModal.classList.contains('active');
    lightboxModal.classList.add('active');
    document.body.style.overflow = 'hidden';
    if (!wasActive && closeBtn) {
      closeBtn.focus();
    }
  }

  function closeLightbox() {
    if (!lightboxModal.classList.contains('active')) return;
    lightboxModal.classList.remove('active');
    document.body.style.overflow = '';
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
      lastFocusedEl = null;
    }
  }

  allItems.forEach((item) => {
    item.style.cursor = 'pointer';
    const openFromItem = (e) => {
      e.preventDefault();
      lastFocusedEl = document.activeElement;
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

  if (imgContainer) {
    let touchStartX = 0;
    let touchStartY = 0;
    imgContainer.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].clientX;
      touchStartY = e.changedTouches[0].clientY;
    }, { passive: true });
    imgContainer.addEventListener('touchend', (e) => {
      const dx = e.changedTouches[0].clientX - touchStartX;
      const dy = e.changedTouches[0].clientY - touchStartY;
      if (Math.abs(dx) >= 45 && Math.abs(dx) > Math.abs(dy)) {
        if (dx < 0) showAtIndex(currentIndex + 1);
        else showAtIndex(currentIndex - 1);
      }
    }, { passive: true });
  }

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

/**
 * 12. Products Page Category Navigation & Scrollspy
 */
function initProductCategoryNav() {
  const navBar = document.getElementById('productCatNav');
  if (!navBar) return;

  const links = Array.from(navBar.querySelectorAll('.product-cat-link'));
  const sections = links
    .map(link => {
      const id = link.getAttribute('href')?.replace(/^#/, '');
      const el = id ? document.getElementById(id) : null;
      return el ? { id, el, link } : null;
    })
    .filter(Boolean);

  if (!sections.length) return;

  const setActive = (activeId) => {
    links.forEach(link => {
      const isMatch = link.getAttribute('href') === `#${activeId}`;
      link.classList.toggle('active', isMatch);
      if (isMatch) {
        link.setAttribute('aria-current', 'true');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  };

  links.forEach(link => {
    link.addEventListener('click', (e) => {
      const id = link.getAttribute('href')?.replace(/^#/, '');
      const target = id ? document.getElementById(id) : null;
      if (!target) return;
      e.preventDefault();
      setActive(id);
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      target.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
    });
  });

  let ticking = false;
  const updateOnScroll = () => {
    const headerHeight = document.getElementById('siteHeader')?.offsetHeight || 88;
    const barHeight = navBar.offsetHeight || 54;
    const checkLine = headerHeight + barHeight + 70;

    let currentId = sections[0].id;
    sections.forEach(({ id, el }) => {
      if (el.getBoundingClientRect().top <= checkLine) {
        currentId = id;
      }
    });

    setActive(currentId);
    ticking = false;
  };

  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        window.requestAnimationFrame(updateOnScroll);
        ticking = true;
      }
    },
    { passive: true }
  );

  updateOnScroll();
}
