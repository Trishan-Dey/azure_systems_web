    (function () {
      var t = document.getElementById('mobile-menu-toggle');
      var c = document.getElementById('mobile-menu-close');
      var d = document.getElementById('mobile-nav-drawer');
      if (t && d) t.addEventListener('click', function () { d.hidden = false; });
      if (c && d) c.addEventListener('click', function () { d.hidden = true; });

      var btns = document.querySelectorAll('.news-filter');
      var items = document.querySelectorAll('.news-item');
      btns.forEach(function (b) {
        b.addEventListener('click', function () {
          var cat = b.getAttribute('data-cat');
          btns.forEach(function (x) {
            x.className = 'news-filter px-4 py-2 rounded-full bg-surface border border-outline text-on-surface-variant font-label text-label-md';
          });
          b.className = 'news-filter px-4 py-2 rounded-full bg-primary text-on-primary font-label text-label-md';
          items.forEach(function (item) {
            item.hidden = !(cat === 'all' || item.getAttribute('data-cat') === cat);
          });
        });
      });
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
  
