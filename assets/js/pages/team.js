    (function () {
      var menuToggle = document.getElementById('mobile-menu-toggle');
      var menuClose = document.getElementById('mobile-menu-close');
      var mobileDrawer = document.getElementById('mobile-nav-drawer');
      if (menuToggle && mobileDrawer) menuToggle.addEventListener('click', function () { mobileDrawer.hidden = false; });
      if (menuClose && mobileDrawer) menuClose.addEventListener('click', function () { mobileDrawer.hidden = true; });

      var TEAM_MEMBERS = [
        {
          id: 'subhajit',
          name: 'Subhajit Pal',
          initials: 'SP',
          photo: '',
          designation: 'Founder & Systems Engineer',
          responsibilities: 'Project Lead · Planning, R&D, Mechanical & Embedded Systems',
          bio: 'Subhajit leads the overall direction, project development, and engineering initiatives of Azure Systems. Passionate about transforming theoretical concepts into practical prototypes through independent experimentation and interdisciplinary development, he oversees project planning, technical exploration, R&D, mechanical and embedded systems development, and the long-term vision of Azure Systems.',
          interests: 'Travel · Public Speaking',
          links: []
        },
        {
          id: 'trishan',
          name: 'Trishan Dey',
          initials: 'TD',
          photo: '',
          designation: 'Software & Embedded Systems Engineer',
          responsibilities: 'Software Architecture, Embedded Programming & System Integration',
          bio: 'Trishan contributes to the software development and embedded systems aspects of Azure Systems\' engineering initiatives. His responsibilities include software architecture, embedded programming, system integration, and supporting the development of intelligent technological platforms.',
          interests: 'Football · Formula 1',
          links: []
        },
        {
          id: 'hitesh',
          name: 'Hitesh Dash',
          initials: 'HD',
          photo: '',
          designation: 'Documentation & Procurement',
          responsibilities: 'Technical Documentation, Project Records & Procurement Coordination',
          bio: 'Hitesh supports the operational and documentation aspects of Azure Systems\' projects. His responsibilities include technical documentation, project records, procurement coordination, and assisting with the organisation and execution of engineering initiatives.',
          interests: 'Photography · Sports',
          links: []
        },
        {
          id: 'sankhadeep',
          name: 'Shankhadeep Mukherjee',
          initials: 'SM',
          photo: '',
          designation: 'Finance & Business Strategy Lead',
          responsibilities: 'Project Cost Analysis, Budgeting, Profitability & Market Strategy',
          bio: 'Shankhadeep is responsible for the business and financial aspects of Azure Systems. He oversees project cost analysis, budgeting, profitability assessments, and market strategy, evaluating the commercial feasibility of engineering initiatives and aligning technical innovation with sustainable business growth.',
          interests: 'Writing · Public Speaking',
          links: []
        },
        {
          id: 'shivam',
          name: 'Shivam Banerjee',
          initials: 'SB',
          photo: '',
          designation: 'Core Team Member',
          responsibilities: 'Research & Engineering Support',
          bio: 'Shivam contributes to Azure Systems\' research initiatives, supporting interdisciplinary exploration, project analysis, and technical development across ongoing prototypes.',
          interests: 'Music',
          links: []
        }
      ];

      function buildPortraitMedia(member) {
        if (member.photo) {
          return '<img loading="lazy" src="' + member.photo + '" alt="' + member.name + ' portrait">';
        }
        return (
          '<div class="flex flex-col items-center justify-center gap-2 select-none" aria-hidden="true">' +
            '<div class="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-surface-high/70 border border-outline/60 flex items-center justify-center shadow-inner">' +
              '<span class="font-display text-headline-md sm:text-headline-lg text-secondary tracking-tight">' + member.initials + '</span>' +
            '</div>' +
          '</div>'
        );
      }

      function buildLinksMarkup(links) {
        if (!links || !links.length) return '';
        return (
          '<div class="flex flex-wrap gap-2 pt-1">' +
            links.map(function (link) {
              return (
                '<a href="' + link.url + '" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-surface-high border border-outline-variant hover:border-secondary text-on-surface font-mono text-mono-md transition-colors">' +
                  link.label +
                  '<span class="material-symbols-outlined text-label-md" aria-hidden="true">arrow_outward</span>' +
                '</a>'
              );
            }).join('') +
          '</div>'
        );
      }

      function createMemberCard(member) {
        var article = document.createElement('article');
        article.className = 'team-card';
        article.setAttribute('data-member', member.id);
        article.setAttribute('data-expanded', 'false');

        var mediaHtml = buildPortraitMedia(member);
        var linksHtml = buildLinksMarkup(member.links);

        article.innerHTML =
          '<button type="button" class="team-card__trigger w-full block text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary" aria-expanded="false" aria-controls="member-details-' + member.id + '">' +
            '<div class="team-card__portrait">' +
              '<div class="team-card__media">' + mediaHtml + '</div>' +
              '<div class="team-card__gradient"></div>' +
              '<div class="absolute top-0 inset-x-0 p-3.5 sm:p-4">' +
                '<span class="inline-block font-mono text-[11px] sm:text-mono-md text-secondary uppercase tracking-wider leading-snug">' + member.designation + '</span>' +
              '</div>' +
              '<div class="absolute bottom-0 inset-x-0 p-3.5 sm:p-5 flex flex-col gap-1.5">' +
                '<h2 data-design-text-token="headline-md" class="font-headline text-title-md sm:text-headline-md text-on-surface leading-tight">' + member.name + '</h2>' +
                '<div class="team-card__hover-reveal">' +
                  '<p class="font-body text-body-md text-on-surface-variant line-clamp-2">' + member.responsibilities + '</p>' +
                  '<span class="inline-flex items-center gap-1 font-mono text-label-md text-secondary mt-1">View profile <span class="material-symbols-outlined text-label-md" aria-hidden="true">arrow_forward</span></span>' +
                '</div>' +
              '</div>' +
            '</div>' +
          '</button>' +
          '<div id="member-details-' + member.id + '" class="team-card__details" hidden>' +
            '<div class="grid grid-cols-1 md:grid-cols-12">' +
              '<div class="md:col-span-4 team-card__portrait max-h-72 md:max-h-none">' +
                '<div class="team-card__media">' + mediaHtml + '</div>' +
                '<div class="team-card__gradient"></div>' +
              '</div>' +
              '<div class="md:col-span-8 p-6 sm:p-8 flex flex-col justify-between gap-6 bg-surface">' +
                '<div class="flex flex-col gap-4">' +
                  '<div class="flex items-start justify-between gap-4">' +
                    '<div class="flex flex-col gap-1">' +
                      '<span class="font-mono text-mono-md text-secondary uppercase tracking-wider">' + member.designation + '</span>' +
                      '<h2 data-design-text-token="headline-lg" class="font-display text-headline-lg-mobile md:text-headline-lg text-on-surface">' + member.name + '</h2>' +
                    '</div>' +
                    '<button type="button" class="team-card__close inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-surface-high border border-outline-variant hover:border-secondary text-on-surface font-mono text-label-md transition-colors flex-shrink-0" aria-label="Collapse ' + member.name + ' profile">' +
                      '<span>Close</span>' +
                      '<span class="material-symbols-outlined text-label-md" aria-hidden="true">close</span>' +
                    '</button>' +
                  '</div>' +
                  '<div class="flex flex-col gap-1">' +
                    '<span class="font-mono text-label-md text-on-surface-variant uppercase tracking-wider">Responsibilities</span>' +
                    '<p data-design-text-token="title-md" class="font-title text-title-md text-on-surface">' + member.responsibilities + '</p>' +
                  '</div>' +
                  '<div class="flex flex-col gap-1">' +
                    '<span class="font-mono text-label-md text-on-surface-variant uppercase tracking-wider">Biography</span>' +
                    '<p data-design-text-token="body-lg" class="font-body text-body-lg text-on-surface-variant text-pretty max-w-prose">' + member.bio + '</p>' +
                  '</div>' +
                '</div>' +
                '<div class="pt-4 border-t border-outline-variant flex flex-wrap items-center justify-between gap-4">' +
                  '<div class="flex flex-col gap-0.5">' +
                    '<span class="font-mono text-label-md text-on-surface-variant uppercase tracking-wider">Personal Interests</span>' +
                    '<span data-design-text-token="mono-md" class="font-mono text-mono-md text-secondary">' + member.interests + '</span>' +
                  '</div>' +
                  linksHtml +
                '</div>' +
              '</div>' +
            '</div>' +
          '</div>';

        return article;
      }

      var grid = document.getElementById('team-grid');
      if (grid) {
        TEAM_MEMBERS.forEach(function (member) {
          grid.appendChild(createMemberCard(member));
        });

        var cards = grid.querySelectorAll('.team-card');

        function setExpanded(targetCard, expand) {
          cards.forEach(function (card) {
            var isTarget = card === targetCard;
            var shouldOpen = isTarget ? expand : false;
            card.setAttribute('data-expanded', shouldOpen ? 'true' : 'false');
            var trigger = card.querySelector('.team-card__trigger');
            var details = card.querySelector('.team-card__details');
            if (trigger) {
              trigger.hidden = shouldOpen;
              trigger.setAttribute('aria-expanded', shouldOpen ? 'true' : 'false');
            }
            if (details) {
              details.hidden = !shouldOpen;
            }
          });
        }

        cards.forEach(function (card) {
          var trigger = card.querySelector('.team-card__trigger');
          var closeBtn = card.querySelector('.team-card__close');

          if (trigger) {
            trigger.addEventListener('click', function () {
              setExpanded(card, true);
              if (closeBtn) closeBtn.focus();
            });
          }

          if (closeBtn) {
            closeBtn.addEventListener('click', function () {
              setExpanded(card, false);
              if (trigger) trigger.focus();
            });
          }
        });

        document.addEventListener('keydown', function (e) {
          if (e.key === 'Escape') {
            var openCard = grid.querySelector('.team-card[data-expanded="true"]');
            if (openCard) {
              var trigger = openCard.querySelector('.team-card__trigger');
              setExpanded(openCard, false);
              if (trigger) trigger.focus();
            }
          }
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
  
