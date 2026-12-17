    (function () {
      var prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      var isFinePointer = window.matchMedia && window.matchMedia('(pointer: fine)').matches;

      var menuToggle = document.getElementById('mobile-menu-toggle');
      var menuClose = document.getElementById('mobile-menu-close');
      var mobileDrawer = document.getElementById('mobile-nav-drawer');
      var drawerCloseTimer = null;
      if (menuToggle && mobileDrawer) {
        var mLinks = mobileDrawer.querySelectorAll('.mobile-nav-link');
        mLinks.forEach(function (link, idx) { link.style.transitionDelay = (40 + idx * 35) + 'ms'; });
        function openMDrawer() {
          if (drawerCloseTimer) { clearTimeout(drawerCloseTimer); drawerCloseTimer = null; }
          mobileDrawer.hidden = false;
          menuToggle.setAttribute('aria-expanded', 'true');
          requestAnimationFrame(function () { requestAnimationFrame(function () { mobileDrawer.classList.add('is-open'); }); });
          if (menuClose) menuClose.focus();
        }
        function closeMDrawer(restoreFocus) {
          mobileDrawer.classList.remove('is-open');
          menuToggle.setAttribute('aria-expanded', 'false');
          if (prefersReducedMotion) { mobileDrawer.hidden = true; }
          else { drawerCloseTimer = setTimeout(function () { mobileDrawer.hidden = true; drawerCloseTimer = null; }, 260); }
          if (restoreFocus !== false) menuToggle.focus();
        }
        menuToggle.addEventListener('click', openMDrawer);
        if (menuClose) menuClose.addEventListener('click', function () { closeMDrawer(true); });
        mLinks.forEach(function (link) { link.addEventListener('click', function () { closeMDrawer(false); }); });
        document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !mobileDrawer.hidden) closeMDrawer(true); });
      }
      if (!prefersReducedMotion && 'IntersectionObserver' in window) {
        var rTargets = document.querySelectorAll('main section article, main section .bg-surface');
        var rObserver = new IntersectionObserver(function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.remove('reveal-pending');
              entry.target.classList.add('reveal-visible');
              rObserver.unobserve(entry.target);
            }
          });
        }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' });
        rTargets.forEach(function (el) {
          var rect = el.getBoundingClientRect();
          el.classList.add('reveal-ready');
          if (rect.top > window.innerHeight * 0.92) { el.classList.add('reveal-pending'); rObserver.observe(el); }
          else { el.classList.add('reveal-visible'); }
        });
      }

      var cursorRoot = document.getElementById('liquid-cursor-root');
      var cursorOrb = document.getElementById('cursor-orb');
      var cursorRing = document.getElementById('cursor-ring');
      if (isFinePointer && !prefersReducedMotion && cursorRoot && cursorOrb && cursorRing) {
        cursorRoot.classList.remove('hidden');
        document.body.classList.add('liquid-cursor-active');
        var tx = window.innerWidth / 2, ty = window.innerHeight / 2, ox = tx, oy = ty, rx = tx, ry = ty;
        window.addEventListener('pointermove', function (e) { if (e.pointerType === 'mouse') { tx = e.clientX; ty = e.clientY; } }, { passive: true });
        document.querySelectorAll('a, button').forEach(function (el) {
          el.addEventListener('pointerenter', function () { cursorRing.classList.add('is-hovering'); cursorOrb.classList.add('is-hovering'); });
          el.addEventListener('pointerleave', function () { cursorRing.classList.remove('is-hovering'); cursorOrb.classList.remove('is-hovering'); });
        });
        function tick() {
          ox += (tx - ox) * 0.35; oy += (ty - oy) * 0.35; rx += (tx - rx) * 0.14; ry += (ty - ry) * 0.14;
          cursorOrb.style.transform = 'translate3d(' + ox + 'px, ' + oy + 'px, 0)';
          cursorRing.style.transform = 'translate3d(' + rx + 'px, ' + ry + 'px, 0)';
          requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
      }
    })();
  
