/* ========================================
   HUMOPEDIA — Main JavaScript
   The Living Manuscript — GSAP + Lenis
   ======================================== */

document.addEventListener('DOMContentLoaded', () => {

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const supportsClipPath = CSS.supports && CSS.supports('clip-path', 'inset(0 0 0 0)');
  const isDesktop = window.matchMedia('(min-width: 769px)').matches;

  /* Feature detection: add class for clip-path fallback */
  if (!supportsClipPath) {
    document.documentElement.classList.add('no-clip-path');
  }

  /* --- CONFIG --- */
  const VELOCITY_AWARENESS = true; /* Enabled for marquee warp effect */
  const PAGE_EXIT_TRANSITIONS = false; /* Disabled by default */

  /* ==========================================
     FEATURE: HERO PARTICLE SYSTEM
     ========================================== */
  const particleCanvas = document.getElementById('hero-particles');
  if (particleCanvas && !prefersReducedMotion) {
    const ctx = particleCanvas.getContext('2d');
    const colors = ['#58CC02', '#1CB0F6', '#CE82FF', '#FF9600', '#FED00D', '#2DD4BF'];
    let particles = [];
    let pmx = -9999, pmy = -9999; /* Off-screen default so no repel on load */
    const PARTICLE_COUNT = isDesktop ? 60 : 25;
    let particleRunning = false;

    function resizeParticleCanvas() {
      const dpr = window.devicePixelRatio || 1;
      const rect = particleCanvas.parentElement.getBoundingClientRect();
      particleCanvas.width = rect.width * dpr;
      particleCanvas.height = rect.height * dpr;
      particleCanvas.style.width = rect.width + 'px';
      particleCanvas.style.height = rect.height + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resizeParticleCanvas();
    let resizeTimer;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(resizeParticleCanvas, 200);
    });

    /* Canvas logical dimensions (CSS pixels) for particle bounds */
    const canvasW = () => particleCanvas.clientWidth || particleCanvas.parentElement.clientWidth;
    const canvasH = () => particleCanvas.clientHeight || particleCanvas.parentElement.clientHeight;

    class Particle {
      constructor() { this.reset(); }
      reset() {
        this.x = Math.random() * canvasW();
        this.y = Math.random() * canvasH();
        this.size = Math.random() * 4 + 1;
        this.speedX = (Math.random() - 0.5) * 0.5;
        this.speedY = (Math.random() - 0.5) * 0.5;
        this.color = colors[Math.floor(Math.random() * colors.length)];
        this.opacity = Math.random() * 0.5 + 0.1;
        this.life = Math.random() * 200 + 100;
        this.maxLife = this.life;
      }
      update() {
        /* Repel from mouse */
        const dx = this.x - pmx;
        const dy = this.y - pmy;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120 && dist > 0) {
          const force = (120 - dist) / 120;
          this.speedX += (dx / dist) * force * 0.8;
          this.speedY += (dy / dist) * force * 0.8;
        }
        this.speedX *= 0.98;
        this.speedY *= 0.98;
        this.x += this.speedX;
        this.y += this.speedY;
        this.life--;
        const w = canvasW();
        const h = canvasH();
        if (this.life <= 0 || this.x < -20 || this.x > w + 20 ||
            this.y < -20 || this.y > h + 20) {
          this.reset();
        }
      }
      draw() {
        const fadeRatio = Math.min(this.life / 30, (this.maxLife - this.life) / 30, 1);
        ctx.globalAlpha = this.opacity * fadeRatio;
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    for (let i = 0; i < PARTICLE_COUNT; i++) particles.push(new Particle());

    particleCanvas.parentElement.addEventListener('mousemove', (e) => {
      const rect = particleCanvas.getBoundingClientRect();
      pmx = e.clientX - rect.left;
      pmy = e.clientY - rect.top;
    });

    let particleFrame;
    function animateParticles() {
      if (!particleRunning) return;
      const w = canvasW();
      const h = canvasH();
      ctx.clearRect(0, 0, w, h);
      particles.forEach(p => { p.update(); p.draw(); });
      ctx.globalAlpha = 1;
      particleFrame = requestAnimationFrame(animateParticles);
    }
    function startParticles() {
      if (particleRunning) return;
      particleRunning = true;
      animateParticles();
    }
    function stopParticles() {
      particleRunning = false;
      if (particleFrame) {
        cancelAnimationFrame(particleFrame);
        particleFrame = null;
      }
    }
    startParticles();

    /* Pause when hero is off-screen */
    const heroSection = document.querySelector('.section-hero');
    if (heroSection && typeof IntersectionObserver !== 'undefined') {
      new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) { startParticles(); }
        else { stopParticles(); }
      }, { threshold: 0.05 }).observe(heroSection);
    }
  }

  /* ==========================================
     FEATURE: TEXT SCRAMBLE / CIPHER DECODE
     ========================================== */
  function scrambleText(element, delay) {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$%&*!?';
    const lines = element.querySelectorAll('.title-line');
    if (!lines.length) return;

    lines.forEach((line, lineIdx) => {
      const originalText = line.textContent;
      const spans = [];
      line.textContent = '';

      for (let i = 0; i < originalText.length; i++) {
        const span = document.createElement('span');
        span.className = 'scramble-char';
        span.dataset.target = originalText[i];
        span.textContent = originalText[i] === ' ' ? '\u00A0' : chars[Math.floor(Math.random() * chars.length)];
        if (originalText[i] !== ' ') span.classList.add('scramble-char--scrambling');
        line.appendChild(span);
        spans.push(span);
      }

      const startTime = delay + lineIdx * 400;
      setTimeout(() => {
        let resolved = 0;
        const interval = setInterval(() => {
          spans.forEach((span, i) => {
            if (span.dataset.target === ' ') return;
            if (span.classList.contains('scramble-char--resolved')) return;
            if (Math.random() < 0.06 + (resolved / spans.length) * 0.15) {
              span.textContent = span.dataset.target;
              span.classList.remove('scramble-char--scrambling');
              span.classList.add('scramble-char--resolved');
              resolved++;
            } else {
              span.textContent = chars[Math.floor(Math.random() * chars.length)];
            }
          });
          if (resolved >= spans.filter(s => s.dataset.target !== ' ').length) {
            clearInterval(interval);
          }
        }, 40);
      }, startTime);
    });
  }

  /* Scramble runs on NON-desktop only — on desktop the split-text animation
     handles the hero title. Both destructively rewrite .title-line innerHTML
     so they cannot coexist. */
  const scrambleEl = document.querySelector('[data-scramble]');
  if (scrambleEl && !prefersReducedMotion && !isDesktop) {
    scrambleText(scrambleEl, 800);
  }

  /* ==========================================
     FEATURE: 3D PERSPECTIVE TILT
     Uses a wrapper approach: CSS hover transforms stay on the card,
     the tilt rotation is applied to an inner style via GSAP quickTo
     so they compose properly. Stat-cards with floating animation are
     excluded to avoid jitter.
     ========================================== */
  if (isDesktop && !prefersReducedMotion && window.matchMedia('(pointer: fine)').matches) {
    document.querySelectorAll('[data-tilt]').forEach(card => {
      /* Skip stat-cards — the float animation conflicts with tilt */
      if (card.classList.contains('stat-card')) {
        card.removeAttribute('data-tilt');
        return;
      }
      /* Inject glossy reflection element (replaces ::after to avoid
         conflict with .pillar-card::before hover overlay) */
      const gloss = document.createElement('div');
      gloss.className = 'tilt-gloss';
      gloss.setAttribute('aria-hidden', 'true');
      card.appendChild(gloss);

      const maxAngle = 6; /* degrees — subtle, not nauseating */
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width;  /* 0..1 */
        const y = (e.clientY - rect.top) / rect.height;   /* 0..1 */
        const rotateX = (0.5 - y) * maxAngle * 2;
        const rotateY = (x - 0.5) * maxAngle * 2;
        /* Compose with the CSS hover transform using a custom property */
        card.style.setProperty('--tilt-rx', rotateX + 'deg');
        card.style.setProperty('--tilt-ry', rotateY + 'deg');
      });
      card.addEventListener('mouseleave', () => {
        card.style.setProperty('--tilt-rx', '0deg');
        card.style.setProperty('--tilt-ry', '0deg');
      });
    });
  }

  /* --- LENIS SMOOTH SCROLL (Layer 1a) --- */
  let lenis = null;
  if (typeof Lenis !== 'undefined' && !prefersReducedMotion) {
    lenis = new Lenis({
      lerp: 0.1,
      smoothWheel: true,
      touchMultiplier: 1.5,
    });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
  }

  /* --- PRELOADER (Layer 4a: geometric sequence) --- */
  const preloader = document.getElementById('preloader');
  if (preloader) {
    const dismissPreloader = () => {
      /* Geo draws ~0.9s, text ~0.4s after, then dismiss.
         Total visible time ~1.4s — enough to impress, not enough to bore. */
      const delay = prefersReducedMotion ? 200 : 1400;
      setTimeout(() => {
        preloader.classList.add('done');
        setTimeout(() => { preloader.style.display = 'none'; }, prefersReducedMotion ? 100 : 600);
      }, delay);
    };
    if (document.readyState === 'complete') {
      dismissPreloader();
    } else {
      window.addEventListener('load', dismissPreloader);
    }
  }

  /* --- CUSTOM CURSOR --- */
  const cursor = document.getElementById('cursor');
  const follower = document.getElementById('cursor-follower');
  let mx = 0, my = 0;
  if (cursor && follower && window.matchMedia('(pointer: fine)').matches && !prefersReducedMotion) {
    document.body.classList.add('has-custom-cursor');
    document.addEventListener('mousemove', e => {
      mx = e.clientX;
      my = e.clientY;
      cursor.style.left = mx - 6 + 'px';
      cursor.style.top = my - 6 + 'px';
    });

    let fx = 0, fy = 0;
    function animateFollower() {
      fx += (mx - fx) * 0.12;
      fy += (my - fy) * 0.12;
      follower.style.left = fx - 20 + 'px';
      follower.style.top = fy - 20 + 'px';
      requestAnimationFrame(animateFollower);
    }
    animateFollower();

    const hoverTargets = document.querySelectorAll('a, button, .btn, .magnetic, input, textarea, select');
    hoverTargets.forEach(el => {
      el.addEventListener('mouseenter', () => {
        cursor.classList.add('hover');
        follower.classList.add('hover');
      });
      el.addEventListener('mouseleave', () => {
        cursor.classList.remove('hover');
        follower.classList.remove('hover');
      });
    });
  }

  /* --- HEADER SCROLL --- */
  const header = document.getElementById('header');
  if (header) {
    const onScroll = () => {
      header.classList.toggle('scrolled', window.scrollY > 50);
    };
    if (lenis) {
      lenis.on('scroll', onScroll);
    } else {
      window.addEventListener('scroll', onScroll, { passive: true });
    }
    onScroll();
  }

  /* --- MOBILE MENU --- */
  const menuToggle = document.getElementById('menu-toggle');
  const nav = document.getElementById('nav');
  if (menuToggle && nav) {
    /* Helper: close the mobile nav and clean up all related state */
    function closeMobileNav() {
      menuToggle.classList.remove('active');
      nav.classList.remove('open');
      if (header) header.classList.remove('nav-open');
      menuToggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
      if (lenis) lenis.start();
    }

    menuToggle.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('open');
      menuToggle.classList.toggle('active');
      if (header) header.classList.toggle('nav-open', isOpen);
      menuToggle.setAttribute('aria-expanded', isOpen);
      document.body.style.overflow = isOpen ? 'hidden' : '';
      if (lenis) { isOpen ? lenis.stop() : lenis.start(); }
    });
    /* Close mobile nav when any nav link, mobile CTA, or lang button is tapped */
    const closeNavTargets = nav.querySelectorAll('.nav-link, .nav__mobile-cta, .lang-switcher--nav .lang-btn');
    closeNavTargets.forEach(link => {
      link.addEventListener('click', closeMobileNav);
    });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && nav.classList.contains('open')) {
        closeMobileNav();
        menuToggle.focus();
      }
    });

    /* Edge case: if user resizes from mobile (<= 900px) to desktop (> 900px)
       while the nav overlay is open, close it so the stale .nav-open class
       does not suppress backdrop-filter on the desktop header. */
    const mobileBreakpoint = window.matchMedia('(max-width: 900px)');
    function handleBreakpointChange(e) {
      if (!e.matches && nav.classList.contains('open')) {
        closeMobileNav();
      }
    }
    /* Use addEventListener where supported (Safari 14+), fallback to addListener */
    if (mobileBreakpoint.addEventListener) {
      mobileBreakpoint.addEventListener('change', handleBreakpointChange);
    } else {
      mobileBreakpoint.addListener(handleBreakpointChange);
    }
  }

  /* --- GSAP SETUP --- */
  if (typeof gsap !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);

    if (!prefersReducedMotion) {

      /* ==========================================
         LAYER 1c: CLIP-PATH REVEAL SYSTEM
         ========================================== */
      const revealAnim = supportsClipPath
        ? (el, delay) => {
            gsap.fromTo(el,
              { clipPath: 'inset(100% 0 0 0)' },
              {
                clipPath: 'inset(0% 0% 0% 0%)',
                duration: 1,
                delay: delay * 0.8,
                ease: 'power3.out',
                scrollTrigger: { trigger: el, start: 'top 88%', once: true },
                onStart: () => el.classList.add('visible'),
                onComplete: () => { el.style.willChange = 'auto'; },
              }
            );
          }
        : (el, delay) => {
            gsap.fromTo(el,
              { opacity: 0, y: 48 },
              {
                opacity: 1, y: 0,
                duration: 0.8,
                delay: delay * 0.8,
                ease: 'power3.out',
                scrollTrigger: { trigger: el, start: 'top 88%', once: true },
                onStart: () => el.classList.add('visible'),
              }
            );
          };

      document.querySelectorAll('.reveal-up').forEach(el => {
        const delay = parseFloat(el.dataset.delay) || 0;
        revealAnim(el, delay);
      });

      document.querySelectorAll('.reveal-scale').forEach(el => {
        gsap.fromTo(el,
          { opacity: 0, scale: 0.92 },
          {
            opacity: 1, scale: 1,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 85%', once: true },
            onStart: () => el.classList.add('visible'),
          }
        );
      });

      /* --- MAGNETIC BUTTONS --- */
      if (window.matchMedia('(pointer: fine)').matches) {
        document.querySelectorAll('.magnetic').forEach(btn => {
          btn.addEventListener('mousemove', e => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            gsap.to(btn, { x: x * 0.25, y: y * 0.25, duration: 0.3, ease: 'power2.out' });
          });
          btn.addEventListener('mouseleave', () => {
            gsap.to(btn, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1, 0.4)' });
          });
        });
      }

      /* --- PARALLAX PHONE MOCKUP --- */
      const phone = document.querySelector('.phone-mockup');
      if (phone) {
        gsap.to(phone, {
          y: -40,
          ease: 'none',
          scrollTrigger: {
            trigger: '.section-hero',
            start: 'top top',
            end: 'bottom top',
            scrub: 1,
          },
        });
      }

      /* --- MARQUEE SPEED ON SCROLL --- */
      document.querySelectorAll('.marquee__inner').forEach(marquee => {
        gsap.to(marquee, {
          x: '-=120',
          ease: 'none',
          scrollTrigger: {
            trigger: marquee.parentElement,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.5,
          },
        });
      });

      /* --- SECTION COLOR TRANSITIONS (header) --- */
      document.querySelectorAll('.section-problem, .section-final-cta').forEach(section => {
        ScrollTrigger.create({
          trigger: section,
          start: 'top 80%',
          end: 'bottom 20%',
          onEnter: () => header && header.classList.add('header--light'),
          onLeave: () => header && header.classList.remove('header--light'),
          onEnterBack: () => header && header.classList.add('header--light'),
          onLeaveBack: () => header && header.classList.remove('header--light'),
        });
      });

      /* ==========================================
         LAYER 1d: SVG WAVE DIVIDERS
         Wave divider paths use fill (not stroke) so we do NOT apply
         stroke-dasharray draw-in — that would remove the fills.
         The wave dividers are already visible via their fill colors;
         parallax is handled separately in Layer 2f.
         ========================================== */

      /* ==========================================
         5 UNIQUE SCROLL-DRIVEN CARD ANIMATIONS
         ========================================== */

      /* --- 1. PILLARS: STACKING CARDS --- */
      const pillarsGrid = document.querySelector('.pillars__grid');
      if (pillarsGrid) {
        const pillarCards = pillarsGrid.querySelectorAll('.pillar-card');
        if (isDesktop) {
          const pillarsTl = gsap.timeline({
            scrollTrigger: {
              trigger: '.section-pillars',
              start: 'top 60%',
              end: 'top 10%',
              scrub: 1,
              invalidateOnRefresh: true,
            },
          });
          pillarCards.forEach((card, i) => {
            gsap.set(card, supportsClipPath
              ? { clipPath: 'inset(100% 0 0 0)', rotation: (i - 1) * 8, scale: 0.9 }
              : { opacity: 0, y: 120, rotation: (i - 1) * 8, scale: 0.9 }
            );
            pillarsTl.to(card, Object.assign(
              {
                rotation: 0, scale: 1,
                duration: 0.4,
                ease: 'back.out(1.4)',
              },
              supportsClipPath
                ? { clipPath: 'inset(0% 0% 0% 0%)' }
                : { opacity: 1, y: 0 }
            ), i * 0.15);
          });
          ScrollTrigger.create({
            trigger: '.section-pillars',
            start: 'top 10%',
            once: true,
            onEnter: () => {
              pillarCards.forEach(card => gsap.set(card, { clearProps: 'all' }));
            },
          });
        } else {
          pillarCards.forEach((card, i) => {
            revealAnim(card, i * 0.12);
          });
        }
      }

      /* --- 2. HOW IT WORKS: HORIZONTAL SCROLL --- */
      const stepsTrack = document.querySelector('.steps__track');
      const stepsGrid = document.querySelector('.section-how .steps__grid');
      const scrollHint = document.querySelector('.steps__scroll-hint');
      if (stepsTrack && stepsGrid) {
        const stepCards = stepsGrid.querySelectorAll('.step-card');
        if (isDesktop) {
          const getScrollWidth = () => stepsGrid.scrollWidth - stepsTrack.offsetWidth;
          gsap.to(stepsGrid, {
            x: () => -getScrollWidth(),
            ease: 'none',
            scrollTrigger: {
              trigger: '.section-how',
              start: 'top top',
              end: () => '+=' + getScrollWidth() * 1.5,
              scrub: 1,
              pin: true,
              anticipatePin: 1,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                /* Hide scroll hint after user starts scrolling */
                if (scrollHint && self.progress > 0.05) {
                  gsap.to(scrollHint, { opacity: 0, duration: 0.3, ease: 'power2.out' });
                }
              },
            },
          });
          stepCards.forEach((card, i) => {
            gsap.fromTo(card,
              { rotation: (i % 2 === 0 ? 3 : -3) },
              {
                rotation: 0,
                ease: 'none',
                scrollTrigger: {
                  trigger: '.section-how',
                  start: 'top top',
                  end: () => '+=' + getScrollWidth(),
                  scrub: 1,
                  invalidateOnRefresh: true,
                },
              }
            );
          });
        } else {
          stepCards.forEach((card, i) => {
            revealAnim(card, i * 0.1);
          });
        }
      }

      /* --- 3. TRACTION STATS: SCALE PULSE + FLOAT --- */
      const statsGrid = document.querySelector('.stats__grid');
      if (statsGrid) {
        const statCards = statsGrid.querySelectorAll('.stat-card');
        gsap.fromTo(statCards,
          { opacity: 0, scale: 0.8 },
          {
            opacity: 1,
            scale: 1,
            duration: 0.7,
            stagger: 0.1,
            ease: 'back.out(1.7)',
            scrollTrigger: { trigger: statsGrid, start: 'top 82%', once: true },
            onComplete: () => {
              statCards.forEach(card => {
                gsap.set(card, { clearProps: 'all' });
                card.classList.add('stat-card--floating');
              });
            },
          }
        );
        ScrollTrigger.create({
          trigger: statsGrid,
          start: 'top bottom',
          end: 'bottom top',
          onLeave: () => statCards.forEach(c => c.style.animationPlayState = 'paused'),
          onEnterBack: () => statCards.forEach(c => c.style.animationPlayState = 'running'),
          onLeaveBack: () => statCards.forEach(c => c.style.animationPlayState = 'paused'),
          onEnter: () => statCards.forEach(c => c.style.animationPlayState = 'running'),
        });
      }

      /* --- 5. MASTERY TOWER: PROGRESSIVE BUILD --- */
      const masteryTower = document.querySelector('.mastery__tower');
      if (masteryTower) {
        const masteryLevels = masteryTower.querySelectorAll('.mastery__level');
        masteryLevels.forEach((level, i) => {
          const fromX = (i % 2 === 0) ? -60 : 60;
          const mobileFromX = (i % 2 === 0) ? -30 : 30;
          const bar = level.querySelector('.mastery__bar');
          const barLevel = bar ? getComputedStyle(bar).getPropertyValue('--level') || level.style.getPropertyValue('--level') : null;
          const targetBarWidth = bar ? 'calc(' + (barLevel || '1') + ' * 12.5%)' : null;

          gsap.fromTo(level,
            { opacity: 0, x: isDesktop ? fromX : mobileFromX },
            {
              opacity: 1, x: 0,
              duration: 0.6,
              delay: i * 0.08,
              ease: 'back.out(1.4)',
              scrollTrigger: { trigger: masteryTower, start: 'top 82%', once: true },
              onComplete: () => {
                if (bar && targetBarWidth) {
                  gsap.fromTo(bar,
                    { width: '0%' },
                    { width: targetBarWidth, duration: 0.8, delay: 0.1, ease: 'power2.out' }
                  );
                }
                gsap.set(level, { clearProps: 'transform' });
              },
            }
          );
        });
      }

      /* ==========================================
         LAYER 2a: HERO SPLIT-TEXT ANIMATION
         ========================================== */
      const heroTitle = document.querySelector('.hero__title');
      if (heroTitle && isDesktop) {
        const titleLines = heroTitle.querySelectorAll('.title-line');
        titleLines.forEach(line => {
          const text = line.textContent;
          const words = text.split(/\s+/).filter(w => w.length > 0);
          line.textContent = '';
          const wordWrapper = document.createElement('span');
          wordWrapper.style.display = 'inline';
          words.forEach((word, wi) => {
            const span = document.createElement('span');
            span.textContent = word;
            span.style.display = 'inline-block';
            span.style.overflow = 'hidden';
            span.classList.add('split-word');
            const inner = document.createElement('span');
            inner.textContent = word;
            inner.style.display = 'inline-block';
            inner.classList.add('split-word__inner');
            span.textContent = '';
            span.appendChild(inner);
            wordWrapper.appendChild(span);
            if (wi < words.length - 1) {
              wordWrapper.appendChild(document.createTextNode(' '));
            }
          });
          line.appendChild(wordWrapper);
        });

        /* Animate words in — tighter timing after preloader (1.6s dismiss) */
        const allInners = heroTitle.querySelectorAll('.split-word__inner');
        gsap.set(allInners, { y: '110%' });
        gsap.to(allInners, {
          y: '0%',
          duration: 0.7,
          stagger: 0.035,
          ease: 'power3.out',
          delay: 1.6, /* Starts as preloader finishes */
        });

        /* Parallax disintegration on scroll */
        const allWords = heroTitle.querySelectorAll('.split-word');
        allWords.forEach((word, i) => {
          gsap.to(word, {
            y: -(20 + i * 15),
            opacity: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: '.section-hero',
              start: 'top top',
              end: '60% top',
              scrub: true,
            },
          });
        });

        /* Subhead and CTA — staggered entrance right after title */
        const heroSub = document.querySelector('.hero__sub');
        const heroActions = document.querySelector('.hero__actions');
        const heroTrust = document.querySelector('.hero__trust');
        const heroElements = [heroSub, heroActions, heroTrust].filter(Boolean);
        heroElements.forEach((el, i) => {
          gsap.fromTo(el,
            supportsClipPath
              ? { clipPath: 'inset(100% 0 0 0)' }
              : { opacity: 0, y: 30 },
            Object.assign({
              duration: 0.7,
              delay: 2.0 + (i * 0.12), /* Staggered: 2.0s, 2.12s, 2.24s */
              ease: 'power3.out',
            }, supportsClipPath
              ? { clipPath: 'inset(0% 0% 0% 0%)' }
              : { opacity: 1, y: 0 })
          );
        });
      }

      /* ==========================================
         LAYER 2b: TRACTION STATS RADIAL RINGS
         ========================================== */
      const statRings = document.querySelectorAll('.stat-ring');
      statRings.forEach(ring => {
        const circle = ring.querySelector('.stat-ring__fill');
        if (!circle) return;
        const circumference = parseFloat(circle.getAttribute('r')) * 2 * Math.PI;
        circle.style.strokeDasharray = circumference;
        circle.style.strokeDashoffset = circumference;
        ScrollTrigger.create({
          trigger: ring.closest('.stat-card'),
          start: 'top 82%',
          once: true,
          onEnter: () => {
            gsap.to(circle, {
              strokeDashoffset: 0,
              duration: 1.5,
              ease: 'power2.out',
            });
          },
        });
      });

      /* ==========================================
         LAYER 2e: SCROLL VELOCITY + MARQUEE WARP
         Uses GSAP for skew so it composes with GSAP scroll-based
         x-transform (direct style.transform would overwrite it).
         ========================================== */
      if (VELOCITY_AWARENESS && lenis) {
        const marqueeInners = document.querySelectorAll('.marquee__inner');
        let speedTimeout;
        lenis.on('scroll', ({ velocity }) => {
          const absVel = Math.abs(velocity);
          if (absVel > 2) {
            document.body.classList.add('speed-reading');
            /* Use GSAP to set skew — this merges with the GSAP-driven x */
            const skew = Math.min(absVel * 2, 12) * (velocity > 0 ? -1 : 1);
            marqueeInners.forEach(m => {
              gsap.to(m, { skewX: skew, duration: 0.2, ease: 'power2.out', overwrite: 'auto' });
            });
            clearTimeout(speedTimeout);
            speedTimeout = setTimeout(() => {
              document.body.classList.remove('speed-reading');
              marqueeInners.forEach(m => {
                gsap.to(m, { skewX: 0, duration: 0.4, ease: 'power2.out', overwrite: 'auto' });
              });
            }, 300);
          }
        });
      }

      /* ==========================================
         LAYER 2f: WAVE DIVIDER PARALLAX
         Keep offset small (-6px to +6px range) to avoid exposing
         gaps between section backgrounds.
         ========================================== */
      document.querySelectorAll('.wave-divider').forEach(wave => {
        const svg = wave.querySelector('svg');
        if (!svg) return;
        gsap.fromTo(svg,
          { y: 4 },
          {
            y: -4,
            ease: 'none',
            scrollTrigger: {
              trigger: wave,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1,
            },
          }
        );
      });

      /* ==========================================
         LAYER 3a: GEOMETRIC PATTERN DRAW-ON
         ========================================== */
      document.querySelectorAll('.geo-pattern').forEach(pattern => {
        const paths = pattern.querySelectorAll('path, line, circle, polyline, polygon');
        paths.forEach(p => {
          const len = p.getTotalLength ? p.getTotalLength() : 100;
          p.style.setProperty('--dash-total', len);
          p.style.strokeDasharray = len;
          p.style.strokeDashoffset = len;
        });

        gsap.to(paths, {
          strokeDashoffset: 0,
          duration: 2,
          stagger: 0.05,
          ease: 'power2.inOut',
          scrollTrigger: {
            trigger: pattern.closest('.section') || pattern,
            start: 'top 75%',
            once: true,
          },
          onComplete: () => {
            pattern.classList.add('drawn');
            /* 4c: remove will-change after animation completes */
            paths.forEach(p => { p.style.willChange = 'auto'; });
          },
        });
      });

      /* ==========================================
         LAYER 3b: SECTION ILLUMINATION TRANSITIONS
         ========================================== */
      document.querySelectorAll('.section-illumination').forEach(illum => {
        const borderSvg = illum.querySelector('.section-illumination__border svg');
        const flood = illum.querySelector('.section-illumination__flood');
        const nextSection = illum.nextElementSibling;

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: illum,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        });

        /* Stage 1: border draws (0-40%) */
        if (borderSvg) {
          const borderPaths = borderSvg.querySelectorAll('path, line, circle, polyline');
          borderPaths.forEach(p => {
            const len = p.getTotalLength ? p.getTotalLength() : 100;
            p.style.strokeDasharray = len;
            p.style.strokeDashoffset = len;
          });
          tl.to(borderPaths, {
            strokeDashoffset: 0,
            stagger: 0.02,
            ease: 'none',
          }, 0);
        }

        /* Stage 2: color floods (40-75%) */
        if (flood) {
          tl.fromTo(flood,
            { clipPath: 'circle(0% at 50% 50%)' },
            { clipPath: 'circle(100% at 50% 50%)', ease: 'none' },
            0.4
          );
        }

        /* Stage 3: next section content reveals (75-100%) */
        if (nextSection) {
          const revealEls = nextSection.querySelectorAll('.reveal-up, .section__title, .section__subtitle');
          if (revealEls.length > 0 && supportsClipPath) {
            tl.fromTo(revealEls,
              { clipPath: 'inset(100% 0 0 0)' },
              { clipPath: 'inset(0% 0% 0% 0%)', stagger: 0.05, ease: 'none' },
              0.75
            );
          }
        }
      });

      /* ==========================================
         LAYER 3d: GEOMETRIC SCROLL PROGRESS
         ========================================== */
      const scrollProgressFill = document.querySelector('.scroll-progress__fill');
      if (scrollProgressFill) {
        ScrollTrigger.create({
          trigger: document.body,
          start: 'top top',
          end: 'bottom bottom',
          onUpdate: (self) => {
            scrollProgressFill.style.transform = `scaleY(${self.progress})`;
          },
        });
      }

      /* ==========================================
         LAYER 3e: CURSOR SECTION STATES
         ========================================== */
      if (cursor && follower && isDesktop) {
        /* Dark sections: invert cursor */
        document.querySelectorAll('.section-problem, .section-final-cta').forEach(section => {
          ScrollTrigger.create({
            trigger: section,
            start: 'top 50%',
            end: 'bottom 50%',
            onEnter: () => {
              cursor.classList.add('cursor--inverted');
              follower.classList.add('cursor-follower--inverted');
            },
            onLeave: () => {
              cursor.classList.remove('cursor--inverted');
              follower.classList.remove('cursor-follower--inverted');
            },
            onEnterBack: () => {
              cursor.classList.add('cursor--inverted');
              follower.classList.add('cursor-follower--inverted');
            },
            onLeaveBack: () => {
              cursor.classList.remove('cursor--inverted');
              follower.classList.remove('cursor-follower--inverted');
            },
          });
        });
      }

    } else {
      /* Reduced motion: immediately show all animated elements */
      document.querySelectorAll('.reveal-up, .reveal-scale').forEach(el => {
        el.classList.add('visible');
      });
      document.querySelectorAll('.pillar-card, .step-card, .stat-card, .mastery__level').forEach(el => {
        el.style.opacity = '1';
        el.style.transform = 'none';
      });
    }

    /* --- COUNTER: SLOT-MACHINE DIGIT ROLL --- */
    document.querySelectorAll('[data-count]').forEach(el => {
      const target = parseInt(el.dataset.count);
      const targetStr = target.toLocaleString();
      ScrollTrigger.create({
        trigger: el,
        start: 'top 88%',
        once: true,
        onEnter: () => {
          if (prefersReducedMotion) {
            el.textContent = targetStr;
            return;
          }
          /* Create digit containers for slot-machine effect */
          el.textContent = '';
          el.style.display = 'inline-flex';
          el.style.overflow = 'hidden';
          /* Preserve text-align center from parent stat-card */
          el.style.justifyContent = 'center';
          const digits = targetStr.split('');
          digits.forEach((digit, i) => {
            const col = document.createElement('span');
            col.style.display = 'inline-block';
            col.style.overflow = 'hidden';
            col.style.height = '1em';
            col.style.lineHeight = '1';
            if (digit === ',' || digit === '.') {
              col.textContent = digit;
              el.appendChild(col);
              return;
            }
            const strip = document.createElement('span');
            strip.style.display = 'block';
            strip.style.lineHeight = '1';
            /* Build vertical strip: 0-9 (10 digits total).
               Each digit occupies 1em of height. */
            for (let n = 0; n <= 9; n++) {
              strip.textContent += n + (n < 9 ? '\n' : '');
            }
            strip.style.whiteSpace = 'pre';
            col.appendChild(strip);
            el.appendChild(col);
            /* Animate strip upward to land on target digit.
               Digit 0 is at y=0em, digit N is at y=-Nem. */
            const targetDigit = parseInt(digit);
            gsap.fromTo(strip,
              { y: '0em' },
              {
                y: -targetDigit + 'em',
                duration: 1.2 + i * 0.15,
                delay: i * 0.08,
                ease: 'power3.out',
                onComplete: () => {
                  /* After animation, replace with final text for a11y */
                  col.textContent = digit;
                  col.style.overflow = 'visible';
                },
              }
            );
          });
        },
      });
    });
  }

  /* --- FAQ ACCORDION --- */
  document.querySelectorAll('.faq-question').forEach(btn => {
    const answer = btn.nextElementSibling;
    const answerId = 'faq-answer-' + Math.random().toString(36).substr(2, 9);
    answer.id = answerId;
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-controls', answerId);
    answer.setAttribute('role', 'region');
    answer.setAttribute('aria-labelledby', btn.id || '');

    btn.addEventListener('click', () => {
      const item = btn.parentElement;
      const wasOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(i => {
        i.classList.remove('open');
        i.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
      });
      if (!wasOpen) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

});
