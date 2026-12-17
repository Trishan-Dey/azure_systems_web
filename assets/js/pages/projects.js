    (function () {
      var menuToggle = document.getElementById('mobile-menu-toggle');
      var menuClose = document.getElementById('mobile-menu-close');
      var mobileDrawer = document.getElementById('mobile-nav-drawer');
      if (menuToggle && mobileDrawer) menuToggle.addEventListener('click', function () { mobileDrawer.hidden = false; });
      if (menuClose && mobileDrawer) menuClose.addEventListener('click', function () { mobileDrawer.hidden = true; });

      var filterBtns = document.querySelectorAll('.filter-btn');
      var statusBtns = document.querySelectorAll('.status-filter-btn');
      var items = document.querySelectorAll('.project-item');
      var emptyMsg = document.getElementById('empty-filter-msg');

      var activeDomain = 'all';
      var activeStatus = 'all';

      function applyFilters() {
        var visibleCount = 0;
        items.forEach(function (item) {
          var domains = (item.getAttribute('data-domains') || '').split(' ');
          var status = item.getAttribute('data-status') || '';
          var domainMatch = activeDomain === 'all' || domains.indexOf(activeDomain) !== -1;
          var statusMatch = activeStatus === 'all' || status === activeStatus;
          var show = domainMatch && statusMatch;
          item.hidden = !show;
          if (show) visibleCount++;
        });
        if (emptyMsg) emptyMsg.hidden = visibleCount > 0;
      }

      function setDomainButtonState(selected) {
        filterBtns.forEach(function (b) {
          var isMatch = b.getAttribute('data-filter') === selected;
          b.setAttribute('aria-pressed', isMatch ? 'true' : 'false');
          b.className = isMatch
            ? 'filter-btn px-4 py-2 rounded-full bg-primary text-on-primary font-label text-label-md transition-colors'
            : 'filter-btn px-4 py-2 rounded-full bg-surface border border-outline text-on-surface-variant hover:text-on-surface font-label text-label-md transition-colors';
        });
      }

      filterBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
          activeDomain = btn.getAttribute('data-filter') || 'all';
          setDomainButtonState(activeDomain);
          applyFilters();
        });
      });

      statusBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
          activeStatus = btn.getAttribute('data-status-filter') || 'all';
          statusBtns.forEach(function (b) {
            var isMatch = b === btn;
            b.setAttribute('aria-pressed', isMatch ? 'true' : 'false');
            b.className = isMatch
              ? 'status-filter-btn px-3.5 py-1.5 rounded-full bg-surface-high border border-primary text-on-surface font-label text-label-md transition-colors'
              : 'status-filter-btn px-3.5 py-1.5 rounded-full bg-surface border border-outline text-on-surface-variant hover:text-on-surface font-label text-label-md transition-colors';
          });
          applyFilters();
        });
      });

      try {
        var params = new URLSearchParams(window.location.search);
        var urlDomain = params.get('domain');
        if (urlDomain) {
          activeDomain = urlDomain;
          setDomainButtonState(activeDomain);
          applyFilters();
        }
      } catch (e) {}

      var isFinePointer = window.matchMedia && window.matchMedia('(pointer: fine)').matches;
      var prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      var cursorRoot = document.getElementById('liquid-cursor-root');
      var cursorOrb = document.getElementById('cursor-orb');
      var cursorRing = document.getElementById('cursor-ring');
      if (isFinePointer && !prefersReducedMotion && cursorRoot && cursorOrb && cursorRing) {
        cursorRoot.classList.remove('hidden');
        document.body.classList.add('liquid-cursor-active');
        var tx = window.innerWidth / 2, ty = window.innerHeight / 2, ox = tx, oy = ty, rx = tx, ry = ty;
        window.addEventListener('pointermove', function (e) { if (e.pointerType === 'mouse') { tx = e.clientX; ty = e.clientY; } }, { passive: true });
        function tick() {
          ox += (tx - ox) * 0.35; oy += (ty - oy) * 0.35; rx += (tx - rx) * 0.14; ry += (ty - ry) * 0.14;
          cursorOrb.style.transform = 'translate3d(' + ox + 'px, ' + oy + 'px, 0)';
          cursorRing.style.transform = 'translate3d(' + rx + 'px, ' + ry + 'px, 0)';
          requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
      }
    })();
  

    (function () {
      var prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      var toggle = document.getElementById('mobile-menu-toggle');
      var closeBtn = document.getElementById('mobile-menu-close');
      var drawer = document.getElementById('mobile-nav-drawer');
      var closeTimer = null;
      if (toggle && drawer) {
        var links = drawer.querySelectorAll('.mobile-nav-link, a');
        links.forEach(function (link, idx) { link.style.transitionDelay = (40 + idx * 35) + 'ms'; });
        toggle.addEventListener('click', function (e) {
          e.stopImmediatePropagation();
          if (closeTimer) { clearTimeout(closeTimer); closeTimer = null; }
          drawer.hidden = false;
          toggle.setAttribute('aria-expanded', 'true');
          requestAnimationFrame(function () { requestAnimationFrame(function () { drawer.classList.add('is-open'); }); });
          if (closeBtn) closeBtn.focus();
        }, true);
        function closeM(restore) {
          drawer.classList.remove('is-open');
          toggle.setAttribute('aria-expanded', 'false');
          if (prefersReducedMotion) { drawer.hidden = true; }
          else { closeTimer = setTimeout(function () { drawer.hidden = true; closeTimer = null; }, 260); }
          if (restore !== false) toggle.focus();
        }
        if (closeBtn) {
          closeBtn.addEventListener('click', function (e) { e.stopImmediatePropagation(); closeM(true); }, true);
        }
        links.forEach(function (link) {
          link.addEventListener('click', function () { closeM(false); });
        });
        document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !drawer.hidden) closeM(true); });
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
    })();
  
