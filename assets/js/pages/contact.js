    (function () {
      var t = document.getElementById('mobile-menu-toggle');
      var c = document.getElementById('mobile-menu-close');
      var d = document.getElementById('mobile-nav-drawer');
      if (t && d) t.addEventListener('click', function () { d.hidden = false; });
      if (c && d) c.addEventListener('click', function () { d.hidden = true; });

      // Formspree form endpoint for Azure Systems (https://formspree.io)
      var FORMSPREE_ENDPOINT = 'https://formspree.io/f/xljnbada';

      var form = document.getElementById('contact-form');
      var feedback = document.getElementById('form-feedback');
      var submitBtn = document.getElementById('contact-submit');
      var submitLabel = document.getElementById('contact-submit-label');

      function showFeedback(type, message) {
        feedback.hidden = false;
        if (type === 'error') {
          feedback.className = 'p-gutter-md rounded-md border border-error text-error bg-void-bg text-body-md';
        } else if (type === 'success') {
          feedback.className = 'p-gutter-md rounded-md border border-success text-success bg-void-bg text-body-md';
        } else {
          feedback.className = 'p-gutter-md rounded-md border border-outline text-on-surface-variant bg-void-bg text-body-md';
        }
        feedback.textContent = message;
      }

      if (form && feedback) {
        form.addEventListener('submit', function (e) {
          e.preventDefault();
          var hp = document.getElementById('website-honeypot').value;
          if (hp) return;

          var name = document.getElementById('contact-name').value.trim();
          var email = document.getElementById('contact-email').value.trim();
          var subject = document.getElementById('contact-subject').value.trim();
          var message = document.getElementById('contact-message').value.trim();

          if (!name || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !subject || !message) {
            showFeedback('error', 'Please complete your name, a valid email address, subject, and message.');
            return;
          }

          if (submitBtn) submitBtn.disabled = true;
          if (submitLabel) submitLabel.textContent = 'Sending...';
          showFeedback('info', 'Submitting your inquiry...');

          var formData = new FormData(form);
          fetch(FORMSPREE_ENDPOINT, {
            method: 'POST',
            body: formData,
            headers: { 'Accept': 'application/json' }
          })
            .then(function (response) {
              if (response.ok) {
                showFeedback('success', 'Thank you. Your inquiry has been sent to Azure Systems.');
                form.reset();
              } else {
                return response.json().then(function (data) {
                  var errMsg = (data && data.errors && data.errors.length)
                    ? data.errors.map(function (err) { return err.message; }).join(' ')
                    : 'Submission could not be completed. Please try again or email azuresystems2@gmail.com.';
                  showFeedback('error', errMsg);
                });
              }
            })
            .catch(function () {
              showFeedback('error', 'Network error while sending your inquiry. Please check your connection or email azuresystems2@gmail.com.');
            })
            .finally(function () {
              if (submitBtn) submitBtn.disabled = false;
              if (submitLabel) submitLabel.textContent = 'Send Inquiry';
            });
        });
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
  
