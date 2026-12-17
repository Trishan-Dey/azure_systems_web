    (function () {
      var prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      var isFinePointer = window.matchMedia && window.matchMedia('(pointer: fine)').matches;

      // 1. Mobile Navigation Drawer (Animated Open/Close + Staggered Links)
      var menuToggle = document.getElementById('mobile-menu-toggle');
      var menuClose = document.getElementById('mobile-menu-close');
      var mobileDrawer = document.getElementById('mobile-nav-drawer');
      var mobileLinks = document.querySelectorAll('.mobile-nav-link');
      var drawerCloseTimer = null;

      mobileLinks.forEach(function (link, idx) {
        link.style.transitionDelay = (40 + idx * 35) + 'ms';
      });

      function openDrawer() {
        if (!mobileDrawer) return;
        if (drawerCloseTimer) {
          clearTimeout(drawerCloseTimer);
          drawerCloseTimer = null;
        }
        mobileDrawer.hidden = false;
        if (menuToggle) menuToggle.setAttribute('aria-expanded', 'true');
        requestAnimationFrame(function () {
          requestAnimationFrame(function () {
            mobileDrawer.classList.add('is-open');
          });
        });
        if (menuClose) menuClose.focus();
      }
      function closeDrawer(restoreFocus) {
        if (!mobileDrawer) return;
        mobileDrawer.classList.remove('is-open');
        if (menuToggle) menuToggle.setAttribute('aria-expanded', 'false');
        if (prefersReducedMotion) {
          mobileDrawer.hidden = true;
        } else {
          drawerCloseTimer = setTimeout(function () {
            mobileDrawer.hidden = true;
            drawerCloseTimer = null;
          }, 260);
        }
        if (restoreFocus !== false && menuToggle) {
          menuToggle.focus();
        }
      }
      if (menuToggle) menuToggle.addEventListener('click', openDrawer);
      if (menuClose) menuClose.addEventListener('click', function () { closeDrawer(true); });
      mobileLinks.forEach(function (link) {
        link.addEventListener('click', function () { closeDrawer(false); });
      });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && mobileDrawer && !mobileDrawer.hidden) {
          closeDrawer(true);
        }
      });

      // 2. Signature Liquid Cursor (Desktop fine pointer only)
      var cursorRoot = document.getElementById('liquid-cursor-root');
      var cursorOrb = document.getElementById('cursor-orb');
      var cursorRing = document.getElementById('cursor-ring');

      if (isFinePointer && !prefersReducedMotion && cursorRoot && cursorOrb && cursorRing) {
        cursorRoot.classList.remove('hidden');
        document.body.classList.add('liquid-cursor-active');

        var targetX = window.innerWidth / 2;
        var targetY = window.innerHeight / 2;
        var orbX = targetX, orbY = targetY;
        var ringX = targetX, ringY = targetY;
        var lastX = targetX, lastY = targetY;

        var cursorRunning = false;
        window.addEventListener('pointermove', function (e) {
          if (e.pointerType !== 'mouse') return;
          targetX = e.clientX;
          targetY = e.clientY;
          startCursor();
        }, { passive: true });

        var interactiveEls = document.querySelectorAll('a, button, [data-cursor]');
        interactiveEls.forEach(function (el) {
          el.addEventListener('pointerenter', function () {
            cursorRing.classList.add('is-hovering');
            cursorOrb.classList.add('is-hovering');
          });
          el.addEventListener('pointerleave', function () {
            cursorRing.classList.remove('is-hovering');
            cursorOrb.classList.remove('is-hovering');
          });
        });

        function tickCursor() {
          orbX += (targetX - orbX) * 0.35;
          orbY += (targetY - orbY) * 0.35;
          ringX += (targetX - ringX) * 0.14;
          ringY += (targetY - ringY) * 0.14;

          var vx = ringX - lastX;
          var vy = ringY - lastY;
          var speed = Math.min(Math.hypot(vx, vy), 24);
          var angle = Math.atan2(vy, vx) * (180 / Math.PI);
          var stretch = 1 + speed * 0.018;
          var squash = 1 / Math.sqrt(stretch);

          cursorOrb.style.transform = 'translate3d(' + orbX + 'px, ' + orbY + 'px, 0)';
          cursorRing.style.transform = 'translate3d(' + ringX + 'px, ' + ringY + 'px, 0) rotate(' + angle + 'deg) scale(' + stretch + ', ' + squash + ')';

          lastX = ringX;
          lastY = ringY;
          // Stop the loop once the cursor settles; pointermove restarts it.
          if (Math.abs(targetX - ringX) < 0.1 && Math.abs(targetY - ringY) < 0.1 &&
              Math.abs(targetX - orbX) < 0.1 && Math.abs(targetY - orbY) < 0.1) {
            cursorRunning = false;
            return;
          }
          requestAnimationFrame(tickCursor);
        }
        function startCursor() {
          if (cursorRunning) return;
          cursorRunning = true;
          requestAnimationFrame(tickCursor);
        }
        startCursor();
      }

      // 3. Dual-SVG Hover & Tap Interaction (Preserves Original SVG Artwork & Colours)
      var stage = document.getElementById('dual-logo-stage');
      if (stage) {
        function toggleStage() {
          var isHovered = stage.classList.toggle('is-hovered');
          stage.setAttribute('aria-pressed', isHovered ? 'true' : 'false');
        }
        stage.addEventListener('click', function () {
          toggleStage();
        });
        stage.addEventListener('keydown', function (e) {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            toggleStage();
          }
        });
      }

      // 4. Scroll-driven Storytelling (GSAP + ScrollTrigger, mobile-optimized & reduced-motion safe)
      if (!prefersReducedMotion && typeof gsap !== 'undefined') {
        // Above-the-fold hero reveal runs immediately.
        gsap.from('.hero-reveal', {
          y: 16,
          duration: 0.65,
          stagger: 0.055,
          ease: 'power3.out',
          clearProps: 'transform'
        });

        if (stage) {
          gsap.from(stage, {
            y: 18,
            scale: 0.97,
            duration: 0.75,
            ease: 'power3.out',
            clearProps: 'transform'
          });
        }

        // Scroll-linked setup waits for idle time so it stays off the load path.
        function initScrollAnimations() {
          if (typeof ScrollTrigger !== 'undefined') {
            gsap.registerPlugin(ScrollTrigger);
            gsap.to('.hero-parallax-bg', {
              yPercent: 10,
              ease: 'none',
              scrollTrigger: {
                trigger: '#hero',
                start: 'top top',
                end: 'bottom top',
                scrub: 0.5
              }
            });
          }

          var reveals = gsap.utils.toArray('.scroll-reveal');
          if (!('IntersectionObserver' in window)) {
            reveals.forEach(function (el) {
              gsap.from(el, {
                y: 18,
                scale: 0.99,
                duration: 0.55,
                ease: 'power3.out',
                clearProps: 'transform'
              });
            });
            return;
          }
          // One observer instead of one ScrollTrigger per element.
          var revealObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
              if (!entry.isIntersecting) return;
              revealObserver.unobserve(entry.target);
              gsap.from(entry.target, {
                y: 18,
                scale: 0.99,
                duration: 0.55,
                ease: 'power3.out',
                clearProps: 'transform'
              });
            });
          }, { rootMargin: '0px 0px -8% 0px' });
          reveals.forEach(function (el) { revealObserver.observe(el); });
        }

        if ('requestIdleCallback' in window) {
          requestIdleCallback(initScrollAnimations, { timeout: 1200 });
        } else {
          window.addEventListener('load', function () { setTimeout(initScrollAnimations, 0); });
        }
      }
    })();
  
