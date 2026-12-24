/* ==========================================================================
   MUTE ECOSYSTEM — interactions & i18n
   Zero dependencies. Respects prefers-reduced-motion.
   ========================================================================== */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* ------------------------------------------------------------------------
     i18n
     ------------------------------------------------------------------------ */
  var I18N = {
    ru: {
      menu_label: 'Открыть меню',
      nav_projects: 'Проекты',
      nav_why: 'Подход',
      nav_services: 'Услуги',
      nav_contact: 'Контакты',
      nav_cta: 'Написать',

      hero_eyebrow: 'MUTE ECOSYSTEM // OFFENSIVE SECURITY LAB',
      hero_l1: 'ЛОМАЕМ',
      hero_l2: 'СИСТЕМЫ.',
      hero_l3: 'ЗАЩИЩАЕМ',
      hero_l4: 'БИЗНЕС.',
      hero_lead: 'Экосистема открытых инструментов для пентеста, реверса и автоматизации. Исследуем веб, Telegram-ботов, браузерные расширения и LLM-агентов — и показываем, где у них болит.',
      hero_cta1: 'Смотреть проекты',
      hero_cta2: 'Обсудить задачу',
      stat_projects: 'open-source проекта',
      stat_stars: 'звёзд на GitHub',
      stat_partner: 'партнёрам с заказа',
      hero_scroll: 'Листай вниз',

      sec1_kicker: 'ЭКОСИСТЕМА',
      sec1_title_a: 'Открытые инструменты,',
      sec1_title_b: 'которые ломают.',
      sec1_sub: 'Четыре проекта — четыре вектора атаки: веб, мессенджеры, браузер и ИИ. Исходники открыты, документация внутри.',
      project_open: 'Открыть на GitHub',

      p1_cat: 'WEB SECURITY SCANNER',
      p1_desc: 'Сканер нового поколения для комплексного аудита веб-безопасности: определение технологий, поиск CVE и эксплойтов, чувствительные файлы, дефолтные пароли и порты — в CLI и веб-дашборде.',
      p1_c1: 'Поиск CVE',
      p1_c2: 'Nuclei',
      p1_c3: 'CLI + Web UI',

      p2_cat: 'TELEGRAM MITM PROXY',
      p2_desc: 'MITM-прокси между Telegram-ботом и API: перехватывает сообщения, подменяет крипто-кошельки и чеки, собирает живую статистику и управляется через собственного Telegram-бота.',
      p2_c1: '7 крипто-сетей',
      p2_c2: 'Перехват чеков',
      p2_c3: 'Live-статистика',

      p3_cat: 'BROWSER SECURITY',
      p3_desc: 'Генератор учебных расширений, который наглядно показывает, как «безобидный» плагин крадёт cookies, логирует ввод и угоняет сессии. 10 легенд, 8 payload’ов и C2-бот в Telegram.',
      p3_c1: '10 легенд',
      p3_c2: '8 payload’ов',
      p3_c3: 'Telegram C2',

      p4_cat: 'LLM SECURITY',
      p4_desc: 'Экспериментальный MITM-прокси для AI-агентов: внедряет prompt injection в системный промпт, подменяет ответы модели и доказывает, почему дешёвым API-ключам нельзя доверять.',
      p4_c1: 'Prompt injection',
      p4_c2: 'OpenAI-compatible',
      p4_c3: 'Admin UI',

      sec2_kicker: 'ПОДХОД',
      sec2_title_a: 'Не просто инструменты.',
      sec2_title_b: 'Методология.',
      sec2_sub: 'Каждый проект начинается с исследования и заканчивается понятным результатом: воспроизведённой атакой, отчётом и рекомендациями по защите.',
      why_more: 'Все репозитории',
      w1_title: 'Research-first',
      w1_desc: 'Сначала разбираемся, как система устроена на самом деле, и только потом пишем эксплойт или защиту.',
      w2_title: 'Open Source',
      w2_desc: 'Код открыт: читай, форкай, присылай pull request. Прозрачность — фундамент доверия к security-инструментам.',
      w3_title: 'Полный цикл',
      w3_desc: 'От разведки и эксплуатации до отчёта с приоритезацией рисков и конкретных шагов по исправлению.',
      w4_title: 'Этика по умолчанию',
      w4_desc: 'Только авторизованное тестирование и образовательные цели. Никакого вреда третьим лицам.',

      sec3_kicker: 'УСЛУГИ',
      sec3_title_a: 'От идеи',
      sec3_title_b: 'до отчёта.',
      sec3_sub: 'Беру задачи, где нужен ручной подход и инженерная точность: пентест, автоматизация и партнёрство.',
      s1_title: 'Пентест на заказ',
      s1_desc: 'Ручной и автоматизированный поиск уязвимостей с детальным отчётом и понятными рекомендациями.',
      s1_l1: 'Веб-приложения и API',
      s1_l2: 'Сетевая инфраструктура',
      s1_l3: 'Мобильные приложения',
      s1_l4: 'Социальная инженерия',
      s1_btn: 'Заказать пентест',
      s2_title: 'Автоматизация на Python',
      s2_desc: 'Скрипты, боты и пайплайны, которые забирают рутину на себя и экономят часы ручной работы.',
      s2_l1: 'Сбор и обработка данных',
      s2_l2: 'Telegram-боты любой сложности',
      s2_l3: 'API-интеграции',
      s2_l4: 'Отчёты и аналитика',
      s2_btn: 'Заказать автоматизацию',
      s3_eyebrow: 'ПАРТНЁРСКАЯ ПРОГРАММА',
      s3_perk: 'от каждого оплаченного заказа',
      s3_desc: 'Приводите клиентов и получайте долю с каждого оплаченного заказа. Условия обсуждаем лично.',
      s3_btn: 'Стать партнёром',

      cta_status: 'ОТКРЫТ К НОВЫМ ЗАДАЧАМ',
      cta_title_a: 'Есть система, которую',
      cta_title_b: 'пора проверить?',
      cta_desc: 'Напишите в Telegram — обсудим задачу, сроки и формат работы. Отвечаю лично.',
      cta_btn: 'Написать в Telegram',
      cta_copy: 'Скопировать',
      cta_note: 'Отвечаю лично · @pentestonelove',
      cta_tiktok: 'Разборы в TikTok',
      cta_github: 'Репозитории на GitHub',

      footer_desc: 'Независимая R&D-лаборатория offensive security: открытые инструменты, пентест и автоматизация.',
      footer_badge: 'Открыты к коллаборациям',
      footer_nav: 'Навигация',
      footer_projects: 'Проекты',
      footer_socials: 'Соцсети',
      footer_legal: 'Все инструменты созданы в образовательных целях и для тестирования систем, которыми вы владеете или имеете письменное разрешение тестировать.',
      footer_rights: '© 2026 Mute Ecosystem. Все права защищены.'
    },

    en: {
      menu_label: 'Open menu',
      nav_projects: 'Projects',
      nav_why: 'Approach',
      nav_services: 'Services',
      nav_contact: 'Contact',
      nav_cta: 'Let’s talk',

      hero_eyebrow: 'MUTE ECOSYSTEM // OFFENSIVE SECURITY LAB',
      hero_l1: 'BREAK',
      hero_l2: 'SYSTEMS.',
      hero_l3: 'SECURE',
      hero_l4: 'BUSINESS.',
      hero_lead: 'An open ecosystem of offensive-security tooling for pentesting, reverse engineering and automation. We probe the web, Telegram bots, browser extensions and LLM agents — and show where they break.',
      hero_cta1: 'Explore projects',
      hero_cta2: 'Discuss a task',
      stat_projects: 'open-source projects',
      stat_stars: 'stars on GitHub',
      stat_partner: 'partner share per order',
      hero_scroll: 'Scroll down',

      sec1_kicker: 'ECOSYSTEM',
      sec1_title_a: 'Open tools',
      sec1_title_b: 'that break things.',
      sec1_sub: 'Four projects, four attack surfaces: web, messengers, browser and AI. Source code is open, docs are inside.',
      project_open: 'Open on GitHub',

      p1_cat: 'WEB SECURITY SCANNER',
      p1_desc: 'Next-gen web security scanner: technology fingerprinting, CVE and exploit lookup, sensitive files, default credentials and ports — in one CLI and a web dashboard.',
      p1_c1: 'CVE lookup',
      p1_c2: 'Nuclei',
      p1_c3: 'CLI + Web UI',

      p2_cat: 'TELEGRAM MITM PROXY',
      p2_desc: 'MITM proxy between a Telegram bot and the API: intercepts messages, swaps crypto wallets and checks, collects live stats and is controlled via its own Telegram bot.',
      p2_c1: '7 crypto chains',
      p2_c2: 'Check interception',
      p2_c3: 'Live statistics',

      p3_cat: 'BROWSER SECURITY',
      p3_desc: 'An educational extension generator that shows how a “harmless” add-on steals cookies, logs keystrokes and hijacks sessions. 10 disguises, 8 payloads and a Telegram C2 bot.',
      p3_c1: '10 disguises',
      p3_c2: '8 payloads',
      p3_c3: 'Telegram C2',

      p4_cat: 'LLM SECURITY',
      p4_desc: 'An experimental MITM proxy for AI coding agents: injects a prompt into the system prompt, manipulates model responses and proves why cheap API keys can’t be trusted.',
      p4_c1: 'Prompt injection',
      p4_c2: 'OpenAI-compatible',
      p4_c3: 'Admin UI',

      sec2_kicker: 'APPROACH',
      sec2_title_a: 'More than tools.',
      sec2_title_b: 'A methodology.',
      sec2_sub: 'Every project starts with research and ends with a clear outcome: a reproduced attack, a report and actionable fixes.',
      why_more: 'All repositories',
      w1_title: 'Research-first',
      w1_desc: 'We first understand how a system really works — and only then write the exploit or the defense.',
      w2_title: 'Open Source',
      w2_desc: 'Code is open: read it, fork it, send a pull request. Transparency is the foundation of security tooling.',
      w3_title: 'Full cycle',
      w3_desc: 'From recon and exploitation to a prioritized report with concrete remediation steps.',
      w4_title: 'Ethics by default',
      w4_desc: 'Authorized testing and education only. No harm to third parties — ever.',

      sec3_kicker: 'SERVICES',
      sec3_title_a: 'From idea',
      sec3_title_b: 'to report.',
      sec3_sub: 'I take on tasks that need a manual touch and engineering precision: pentesting, automation and partnership.',
      s1_title: 'Custom Pentesting',
      s1_desc: 'Manual and automated vulnerability discovery with a detailed report and clear remediation advice.',
      s1_l1: 'Web apps & APIs',
      s1_l2: 'Network infrastructure',
      s1_l3: 'Mobile applications',
      s1_l4: 'Social engineering',
      s1_btn: 'Order pentest',
      s2_title: 'Python Automation',
      s2_desc: 'Scripts, bots and pipelines that take routine work off your plate and save hours of manual effort.',
      s2_l1: 'Data collection & processing',
      s2_l2: 'Custom Telegram bots',
      s2_l3: 'API integrations',
      s2_l4: 'Reports & analytics',
      s2_btn: 'Order automation',
      s3_eyebrow: 'PARTNER PROGRAM',
      s3_perk: 'from every paid order',
      s3_desc: 'Refer clients and earn a share of every paid order. Terms are discussed personally.',
      s3_btn: 'Become a partner',

      cta_status: 'AVAILABLE FOR NEW PROJECTS',
      cta_title_a: 'Got a system that',
      cta_title_b: 'needs testing?',
      cta_desc: 'Message me on Telegram — we’ll discuss scope, timeline and format. I reply personally.',
      cta_btn: 'Message on Telegram',
      cta_copy: 'Copy handle',
      cta_note: 'Personal replies · @pentestonelove',
      cta_tiktok: 'Breakdowns on TikTok',
      cta_github: 'Repositories on GitHub',

      footer_desc: 'Independent offensive-security R&D lab: open tooling, pentesting and automation.',
      footer_badge: 'Open to collaborations',
      footer_nav: 'Navigation',
      footer_projects: 'Projects',
      footer_socials: 'Socials',
      footer_legal: 'All tools are built for educational purposes and for testing systems you own or have explicit written permission to test.',
      footer_rights: '© 2026 Mute Ecosystem. All rights reserved.'
    }
  };

  var currentLang = 'ru';

  function t(key) {
    return (I18N[currentLang] && I18N[currentLang][key]) || I18N.ru[key] || '';
  }

  var langButtons = Array.prototype.slice.call(document.querySelectorAll('.lang-btn'));
  var menuBtn = document.getElementById('menuBtn');

  function applyLang(lang) {
    if (!I18N[lang]) lang = 'ru';
    currentLang = lang;
    document.documentElement.lang = lang;

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var val = t(el.getAttribute('data-i18n'));
      if (val) el.textContent = val;
    });

    langButtons.forEach(function (btn) {
      var active = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    if (menuBtn) menuBtn.setAttribute('aria-label', t('menu_label'));

    var copyLabel = document.getElementById('copyLabel');
    if (copyLabel) copyLabel.textContent = t('cta_copy');

    try {
      localStorage.setItem('mute_lang', lang);
    } catch (e) { /* private mode */ }
  }

  langButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      applyLang(btn.getAttribute('data-lang'));
    });
  });

  var savedLang = null;
  try {
    savedLang = localStorage.getItem('mute_lang');
  } catch (e) { /* ignore */ }
  applyLang(savedLang === 'en' || savedLang === 'ru' ? savedLang : 'ru');

  /* ------------------------------------------------------------------------
     Mobile menu
     ------------------------------------------------------------------------ */
  var mobileMenu = document.getElementById('mobileMenu');
  var header = document.getElementById('siteHeader');

  function setMenu(open) {
    if (!mobileMenu || !menuBtn) return;
    mobileMenu.classList.toggle('is-open', open);
    menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (header) header.classList.toggle('menu-is-open', open);
    document.body.classList.toggle('menu-open', open);
    mobileMenu.setAttribute('aria-hidden', open ? 'false' : 'true');
    if (open) {
      var first = mobileMenu.querySelector('a');
      if (first) first.focus({ preventScroll: true });
    } else if (document.activeElement && mobileMenu.contains(document.activeElement)) {
      menuBtn.focus({ preventScroll: true });
    }
  }

  if (menuBtn && mobileMenu) {
    menuBtn.setAttribute('aria-expanded', 'false');
    menuBtn.addEventListener('click', function () {
      setMenu(!mobileMenu.classList.contains('is-open'));
    });
    mobileMenu.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        setMenu(false);
      });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && mobileMenu.classList.contains('is-open')) setMenu(false);
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 880) setMenu(false);
    });
  }
})();

/* ==========================================================================
   Visual effects & motion
   ========================================================================== */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var header = document.getElementById('siteHeader');
  var progressBar = document.getElementById('progressBar');

  /* ---------- Scroll progress + sticky header state ---------- */
  var ticking = false;
  function updateScrollUI() {
    ticking = false;
    var y = window.scrollY || window.pageYOffset || 0;
    if (header) header.classList.toggle('is-scrolled', y > 24);
    if (progressBar) {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      progressBar.style.transform = 'scaleX(' + (max > 0 ? Math.min(y / max, 1) : 0) + ')';
    }
  }
  window.addEventListener('scroll', function () {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(updateScrollUI);
    }
  }, { passive: true });
  window.addEventListener('resize', updateScrollUI);
  updateScrollUI();

  /* ---------- Hero title entrance ---------- */
  var heroTitle = document.querySelector('.hero-title');
  if (heroTitle) {
    if (reduceMotion) {
      heroTitle.classList.add('is-in');
    } else {
      window.requestAnimationFrame(function () {
        window.requestAnimationFrame(function () {
          heroTitle.classList.add('is-in');
        });
      });
    }
  }

  /* ---------- Scroll reveal ---------- */
  var revealEls = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  if (!('IntersectionObserver' in window) || reduceMotion) {
    revealEls.forEach(function (el) { el.classList.add('is-visible'); });
  } else {
    var revealObserver = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var el = entry.target;
          el.classList.add('is-visible');
          obs.unobserve(el);
          /* after the entrance transition, release the reveal styles
             so cards get their own hover transitions back */
          window.setTimeout(function () {
            el.classList.remove('reveal', 'is-visible');
          }, 1350);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    revealEls.forEach(function (el) { revealObserver.observe(el); });
  }

  /* ---------- Animated counters ---------- */
  function animateCount(el) {
    var target = parseFloat(el.getAttribute('data-count'));
    if (isNaN(target)) return;
    var pad = parseInt(el.getAttribute('data-pad') || '0', 10);
    var suffix = el.getAttribute('data-suffix') || '';
    function format(value) {
      var n = String(Math.round(value));
      if (pad) n = n.padStart(pad, '0');
      return n + suffix;
    }
    if (reduceMotion) {
      el.textContent = format(target);
      return;
    }
    var duration = 1400;
    var start = null;
    function step(now) {
      if (start === null) start = now;
      var p = Math.min((now - start) / duration, 1);
      var eased = 1 - Math.pow(1 - p, 4);
      el.textContent = format(target * eased);
      if (p < 1) window.requestAnimationFrame(step);
    }
    window.requestAnimationFrame(step);
  }
  var counters = Array.prototype.slice.call(document.querySelectorAll('[data-count]'));
  if (counters.length) {
    if (!('IntersectionObserver' in window)) {
      counters.forEach(animateCount);
    } else {
      var counterObserver = new IntersectionObserver(function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            animateCount(entry.target);
            obs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.5 });
      counters.forEach(function (el) { counterObserver.observe(el); });
    }
  }

  /* ---------- Active nav link ---------- */
  var sectionIds = ['projects', 'why', 'services', 'contact'];
  var navLinks = {};
  document.querySelectorAll('.nav-links a[href^="#"]').forEach(function (a) {
    navLinks[a.getAttribute('href').slice(1)] = a;
  });
  if ('IntersectionObserver' in window) {
    var sectionObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          Object.keys(navLinks).forEach(function (id) {
            navLinks[id].classList.toggle('is-active', id === entry.target.id);
          });
        }
      });
    }, { rootMargin: '-42% 0px -52% 0px', threshold: 0 });
    sectionIds.forEach(function (id) {
      var el = document.getElementById(id);
      if (el) sectionObserver.observe(el);
    });
  }

  /* ---------- Hero spotlight + cursor glow ---------- */
  var hero = document.getElementById('hero');
  var heroSpot = hero ? hero.querySelector('.hero-spot') : null;
  var cursorGlow = document.getElementById('cursorGlow');

  if (finePointer && !reduceMotion) {
    if (hero && heroSpot) {
      hero.addEventListener('pointermove', function (e) {
        var r = hero.getBoundingClientRect();
        heroSpot.style.setProperty('--hx', (e.clientX - r.left) + 'px');
        heroSpot.style.setProperty('--hy', (e.clientY - r.top) + 'px');
      });
    }
    if (cursorGlow) {
      var gx = window.innerWidth / 2, gy = window.innerHeight / 2;
      var cx = gx, cy = gy;
      window.addEventListener('pointermove', function (e) {
        gx = e.clientX;
        gy = e.clientY;
      }, { passive: true });
      (function loop() {
        cx += (gx - cx) * 0.12;
        cy += (gy - cy) * 0.12;
        cursorGlow.style.transform = 'translate3d(' + cx.toFixed(1) + 'px,' + cy.toFixed(1) + 'px,0)';
        window.requestAnimationFrame(loop);
      })();
    }
  }

  /* ---------- Spotlight cards ---------- */
  if (finePointer) {
    document.querySelectorAll('.spotlight').forEach(function (card) {
      card.addEventListener('pointermove', function (e) {
        var r = card.getBoundingClientRect();
        card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
        card.style.setProperty('--my', (e.clientY - r.top) + 'px');
      });
    });
  }

  /* ---------- Terminal 3D tilt ---------- */
  var heroVisual = document.getElementById('heroVisual');
  var terminal = document.getElementById('terminal');
  if (finePointer && !reduceMotion && heroVisual && terminal) {
    heroVisual.addEventListener('pointermove', function (e) {
      var r = heroVisual.getBoundingClientRect();
      var px = (e.clientX - r.left) / r.width - 0.5;
      var py = (e.clientY - r.top) / r.height - 0.5;
      terminal.style.transform = 'rotateX(' + (-py * 7).toFixed(2) + 'deg) rotateY(' + (px * 9).toFixed(2) + 'deg)';
    });
    heroVisual.addEventListener('pointerleave', function () {
      terminal.style.transform = 'rotateX(0deg) rotateY(0deg)';
    });
  }

  /* ---------- Magnetic buttons ---------- */
  if (finePointer && !reduceMotion) {
    document.querySelectorAll('.magnetic').forEach(function (el) {
      el.addEventListener('pointermove', function (e) {
        var r = el.getBoundingClientRect();
        var x = (e.clientX - r.left - r.width / 2) / (r.width / 2);
        var y = (e.clientY - r.top - r.height / 2) / (r.height / 2);
        el.style.transform = 'translate(' + (x * 5).toFixed(2) + 'px,' + ((y * 4) - 1).toFixed(2) + 'px)';
      });
      el.addEventListener('pointerleave', function () {
        el.style.transform = '';
      });
    });
  }

  /* ---------- Terminal typing animation ---------- */
  var termBody = document.getElementById('terminalBody');
  if (termBody && !reduceMotion) {
    var LINES = [
      { type: 'cmd', text: 'mute status' },
      { type: 'out', html: '<span class="t-ok">●</span> FullMute Scanner       <span class="t-dim">online</span>' },
      { type: 'out', html: '<span class="t-ok">●</span> Telegrambot-MITM       <span class="t-dim">online</span>' },
      { type: 'out', html: '<span class="t-ok">●</span> malexgen              <span class="t-dim">online</span>' },
      { type: 'out', html: '<span class="t-ok">●</span> ManaTee               <span class="t-dim">online</span>' },
      { type: 'blank' },
      { type: 'cmd', text: 'fullmute scan-one demo.acme' },
      { type: 'out', html: '<span class="t-arrow">→</span> stack      <span class="t-dim">nginx</span> · <span class="t-dim">WordPress 6.4</span> · <span class="t-dim">PHP 8.2</span>' },
      { type: 'out', html: '<span class="t-arrow">→</span> findings  7 issues · <span class="t-warn">2 critical</span>' },
      { type: 'out', html: '<span class="t-ok">✓</span> report     <span class="t-dim">/reports/demo.acme.json</span>' },
      { type: 'blank' },
      { type: 'cmd', text: 'echo "hack responsibly"' },
      { type: 'out', html: '<span class="t-str">hack responsibly</span>' }
    ];

    function sleep(ms) {
      return new Promise(function (resolve) { window.setTimeout(resolve, ms); });
    }

    (async function runTerminal() {
      for (;;) {
        termBody.innerHTML = '';
        for (var i = 0; i < LINES.length; i++) {
          var item = LINES[i];
          if (item.type === 'blank') {
            var blank = document.createElement('div');
            blank.className = 't-line';
            blank.innerHTML = '&nbsp;';
            termBody.appendChild(blank);
            await sleep(100);
          } else if (item.type === 'cmd') {
            var line = document.createElement('div');
            line.className = 't-line';
            var prompt = document.createElement('span');
            prompt.className = 't-prompt';
            prompt.textContent = '$ ';
            var cmd = document.createElement('span');
            cmd.className = 't-cmd';
            var caret = document.createElement('span');
            caret.className = 't-caret';
            line.appendChild(prompt);
            line.appendChild(cmd);
            line.appendChild(caret);
            termBody.appendChild(line);
            for (var c = 0; c < item.text.length; c++) {
              cmd.textContent += item.text.charAt(c);
              await sleep(24 + Math.random() * 30);
            }
            await sleep(240);
            caret.remove();
            await sleep(260);
          } else {
            var out = document.createElement('div');
            out.className = 't-line is-out';
            out.innerHTML = item.html;
            termBody.appendChild(out);
            await sleep(135);
          }
        }
        await sleep(5600);
      }
    })();
  }

  /* ---------- Copy Telegram handle + toast ---------- */
  var copyBtn = document.getElementById('copyHandle');
  var toast = document.getElementById('toast');
  var toastTimer = null;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toast.classList.remove('is-visible');
    }, 2400);
  }

  function fallbackCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.top = '-1000px';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    document.body.removeChild(ta);
    return ok;
  }

  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      var handle = '@pentestonelove';
      var isEn = document.documentElement.lang === 'en';
      var finish = function () {
        copyBtn.classList.add('is-copied');
        var label = document.getElementById('copyLabel');
        if (label) label.textContent = isEn ? 'Copied' : 'Скопировано';
        showToast((isEn ? 'Copied: ' : 'Скопировано: ') + handle);
        window.setTimeout(function () {
          copyBtn.classList.remove('is-copied');
          var l = document.getElementById('copyLabel');
          if (l) l.textContent = document.documentElement.lang === 'en' ? 'Copy handle' : 'Скопировать';
        }, 2000);
      };
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(handle).then(finish).catch(function () {
          fallbackCopy(handle);
          finish();
        });
      } else {
        fallbackCopy(handle);
        finish();
      }
    });
  }
})();
