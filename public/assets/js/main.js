/* ==========================================================================
   Soma Retreat Lab · main.js (v1.0)
   GSAP + ScrollTrigger + Lenis. Everything degrades: without these libraries
   (or with reduced motion) the page is fully readable and usable.
   In WordPress: wp_enqueue_script( 'soma-main', ..., [ 'gsap', 'scrolltrigger', 'lenis' ] ).
   ========================================================================== */
(() => {
  'use strict';

  const root = document.documentElement;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = matchMedia('(pointer: fine)').matches;
  const hasGsap = typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined';
  const done = () => root.classList.remove('js-anim-pending');

  /* ---------- Images: fade in when decoded ------------------------------ */
  $$('.media img').forEach(img => {
    const on = () => img.classList.add('is-loaded');
    if (img.complete && img.naturalWidth) on(); else img.addEventListener('load', on, { once: true });
  });

  /* ---------- Header: scrolled state, hide on scroll down ---------------- */
  const header = $('[data-header]');
  let lastY = 0;
  const onScrollHeader = y => {
    header.classList.toggle('is-scrolled', y > 40);
    const menuOpen = toggle && toggle.getAttribute('aria-expanded') === 'true';
    header.classList.toggle('is-hidden', !menuOpen && y > 400 && y > lastY + 2);
    if (y < lastY - 2 || y < 400) header.classList.remove('is-hidden');
    lastY = y;
  };

  /* ---------- Mobile menu ------------------------------------------------ */
  const toggle = $('[data-menu-toggle]');
  const menu = $('[data-mobile-menu]');
  const setMenu = open => {
    toggle.setAttribute('aria-expanded', String(open));
    menu.hidden = !open;
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) { lenis && lenis.stop(); $('a', menu).focus(); } else { lenis && lenis.start(); }
  };
  toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
  menu.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !menu.hidden) { setMenu(false); toggle.focus(); } });

  /* ---------- Countdown + "σε Χ ημέρες" ---------------------------------- */
  const pad = n => String(n).padStart(2, '0');
  $$('[data-countdown]').forEach(el => {
    const target = new Date(el.dataset.countdown).getTime();
    const parts = { d: $('[data-cd=d]', el), h: $('[data-cd=h]', el), m: $('[data-cd=m]', el), s: $('[data-cd=s]', el) };
    const tick = () => {
      let t = Math.max(0, Math.floor((target - Date.now()) / 1000));
      if (t === 0) { el.innerHTML = '<p class="next__lead">Το ταξίδι ξεκίνησε. Τα νέα μας στο Instagram.</p>'; return; }
      parts.d.textContent = pad(Math.floor(t / 86400)); t %= 86400;
      parts.h.textContent = pad(Math.floor(t / 3600)); t %= 3600;
      parts.m.textContent = pad(Math.floor(t / 60));
      parts.s.textContent = pad(t % 60);
      setTimeout(tick, 1000);
    };
    tick();
  });
  $$('[data-days-to]').forEach(el => {
    const days = Math.ceil((new Date(el.dataset.daysTo).getTime() - Date.now()) / 86400000);
    el.textContent = days > 1 ? `σε ${days} ημέρες` : days === 1 ? 'αύριο' : '';
  });

  /* ---------- Retreat links preselect the form --------------------------- */
  const select = $('[data-retreat-select]');
  $$('[data-retreat-link]').forEach(a => a.addEventListener('click', () => {
    if (select && [...select.options].some(o => o.value === a.dataset.retreatLink)) select.value = a.dataset.retreatLink;
  }));

  /* ---------- Form (Netlify Forms via fetch) ----------------------------- */
  const form = $('[data-form]');
  if (form) {
    const status = $('[data-form-status]', form);
    if (location.search.includes('sent=1')) { status.textContent = 'Ευχαριστούμε! Θα σου απαντήσουμε σύντομα.'; status.classList.add('is-ok'); }
    form.addEventListener('submit', async e => {
      e.preventDefault();
      const btn = $('button[type=submit]', form);
      btn.disabled = true; status.classList.remove('is-ok'); status.textContent = 'Αποστολή…';
      try {
        const res = await fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams(new FormData(form)).toString() });
        if (!res.ok) throw new Error(res.status);
        form.reset();
        status.textContent = 'Ευχαριστούμε! Θα σου απαντήσουμε σύντομα με πρόγραμμα και τιμή.';
        status.classList.add('is-ok');
      } catch (err) {
        status.textContent = 'Κάτι δεν πήγε καλά με την αποστολή. Δοκίμασε ξανά ή γράψε μας στο email.';
      } finally { btn.disabled = false; }
    });
  }

  /* ---------- Videos: play only while visible ---------------------------- */
  const vids = $$('video[data-autoplay]');
  if (!reduce && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => entries.forEach(({ target: v, isIntersecting }) => {
      if (isIntersecting) { if (v.preload === 'none') { v.preload = 'auto'; v.load(); } v.play().catch(() => {}); }
      else v.pause();
    }), { rootMargin: '200px 0px' });
    vids.forEach(v => io.observe(v));
  }

  /* ---------- Count-up numbers ------------------------------------------- */
  const countUp = el => {
    const end = +el.dataset.count; const t0 = performance.now();
    const step = t => { const p = Math.min(1, (t - t0) / 1600); el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  };

  /* ---------- Breathing cursor ------------------------------------------- */
  if (finePointer && !reduce) {
    const cur = $('.cursor');
    let x = innerWidth / 2, y = innerHeight / 2, cx = x, cy = y;
    addEventListener('pointermove', e => { x = e.clientX; y = e.clientY; cur.classList.toggle('is-media', !!e.target.closest('.media, video, .arch, [data-orb]')); }, { passive: true });
    const loop = () => { cx += (x - cx) * .18; cy += (y - cy) * .18; cur.style.transform = `translate3d(${cx}px,${cy}px,0)`; requestAnimationFrame(loop); };
    loop();
  }

  /* ======================================================================
     Without GSAP (CDN blocked) or with reduced motion: stop here, cleanly.
     ====================================================================== */
  let lenis = null;
  if (!hasGsap || reduce) {
    done();
    $$('[data-count]').forEach(el => (el.textContent = el.dataset.count));
    addEventListener('scroll', () => onScrollHeader(scrollY), { passive: true });
    themeByObserver();
    return;
  }

  const { gsap, ScrollTrigger } = window;
  gsap.registerPlugin(ScrollTrigger);

  /* ---------- Smooth scroll (Lenis) -------------------------------------- */
  if (window.Lenis) {
    lenis = new window.Lenis({ duration: 1.15, smoothWheel: true });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
    $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
      const id = a.getAttribute('href'); const el = id.length > 1 && $(id);
      if (el) { e.preventDefault(); lenis.scrollTo(el, { offset: id === '#epikoinonia' ? -40 : 0, duration: 1.6 }); }
    }));
  }
  const scrollY_ = () => scrollY;
  addEventListener('scroll', () => onScrollHeader(scrollY), { passive: true });

  /* ---------- Split text into words (keeps <em>) ------------------------- */
  const splitWords = el => {
    const walk = node => {
      [...node.childNodes].forEach(n => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(part => {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.append(' '); return; }
            const w = document.createElement('span'); w.className = 'w';
            const i = document.createElement('span'); i.className = 'w__i'; i.textContent = part;
            w.append(i); frag.append(w);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1) walk(n);
      });
    };
    if (!el.dataset.splitDone) { walk(el); el.dataset.splitDone = '1'; el.setAttribute('aria-label', el.textContent.trim()); }
    return $$('.w__i', el);
  };

  /* ---------- Hero intro ------------------------------------------------- */
  const heroIntro = () => {
    const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
    const markPaths = $$('[data-mark] path');
    gsap.set(markPaths, { strokeDashoffset: 1 });
    gsap.set('.hero__title, .hero [data-reveal], .hero__arch', { opacity: 1 });
    done();
    const heroWords = $$('.hero [data-split]').flatMap(splitWords);
    tl.fromTo('.hero__arch', { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.8, ease: 'expo.inOut' }, 0)
      .from('.hero__arch video', { scale: 1.25, duration: 2.6, ease: 'expo.out' }, 0.2)
      .to(markPaths, { strokeDashoffset: 0, duration: 2.2, stagger: 0.55, ease: 'power2.inOut' }, 0.35)
      .from(heroWords, { yPercent: 115, duration: 1.4, stagger: 0.045 }, 0.5)
      .from('.hero [data-reveal]', { y: 24, opacity: 0, duration: 1.2, stagger: 0.12 }, 1.1);
    return tl;
  };
  heroIntro();

  /* ---------- Gallery: pinned horizontal scroll (desktop) ---------------
     Created first so every trigger further down accounts for its pin space. */
  const mm = gsap.matchMedia();
  mm.add('(min-width: 900px)', () => {
    const sec = $('[data-gallery]'); const track = $('[data-gallery-track]'); const bar = $('[data-gallery-progress]');
    if (!sec) return;
    const dist = () => Math.max(0, track.scrollWidth - innerWidth);
    gsap.to(track, {
      x: () => -dist(), ease: 'none',
      scrollTrigger: {
        trigger: $('.gallery__pin', sec), start: 'top top', end: () => '+=' + dist(), pin: true, scrub: 0.6, invalidateOnRefresh: true,
        refreshPriority: 1,
        onUpdate: self => gsap.set(bar, { scaleX: self.progress }),
      },
    });
  });

  /* ---------- Generic reveals -------------------------------------------- */
  $$('[data-split]').filter(el => !el.closest('.hero')).forEach(el => {
    const words = splitWords(el);
    gsap.from(words, { yPercent: 115, duration: 1.3, ease: 'expo.out', stagger: 0.05, scrollTrigger: { trigger: el, start: 'top 85%' } });
  });
  $$('[data-reveal]').filter(el => !el.closest('.hero')).forEach(el => {
    gsap.from(el, { y: 28, opacity: 0, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 90%' } });
  });
  $$('[data-count]').forEach(el => ScrollTrigger.create({ trigger: el, start: 'top 90%', once: true, onEnter: () => countUp(el) }));

  // Manifesto: words light up as you read (scrubbed to scroll)
  $$('[data-words]').forEach(el => {
    const words = splitWords(el);
    gsap.fromTo(words, { opacity: 0.14 }, { opacity: 1, ease: 'none', stagger: 0.1, scrollTrigger: { trigger: el, start: 'top 78%', end: 'bottom 45%', scrub: true } });
  });

  // Image mask reveals + parallax
  $$('[data-mask]').forEach(el => {
    const inner = el.querySelector('.media, video');
    const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 88%' } });
    tl.fromTo(el, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.6, ease: 'expo.inOut' })
      .from(inner, { scale: 1.3, duration: 2, ease: 'expo.out' }, 0.1);
  });
  $$('[data-parallax]').forEach(el => {
    const v = parseFloat(el.dataset.parallax) || 0;
    const amount = v < 0 ? v : (v % 2 ? -8 : 6);
    gsap.fromTo(el, { yPercent: -amount / 2 }, { yPercent: amount, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } });
  });

  // Chapter numerals drift
  $$('.chapter__num').forEach(el => gsap.fromTo(el, { yPercent: 30 }, { yPercent: -30, ease: 'none', scrollTrigger: { trigger: el.closest('.chapter'), start: 'top bottom', end: 'bottom top', scrub: true } }));

  // Invite: logo draws itself with scroll
  $$('[data-draw-on-scroll]').forEach(el => gsap.fromTo(el, { strokeDashoffset: 1 }, { strokeDashoffset: 0, ease: 'none', scrollTrigger: { trigger: el, start: 'top 85%', end: 'bottom 45%', scrub: 1 } }));

  /* ---------- Theme cross-fade per section ------------------------------- */
  const metaTheme = $('meta[name="theme-color"]');
  const setTheme = t => {
    if (document.body.dataset.theme === t) return;
    document.body.dataset.theme = t;
    requestAnimationFrame(() => metaTheme.setAttribute('content', getComputedStyle(document.body).getPropertyValue('--bg').trim() || '#efe4d2'));
  };
  $$('[data-section-theme]').forEach(sec => ScrollTrigger.create({
    trigger: sec, start: 'top 55%', end: 'bottom 55%',
    onToggle: self => self.isActive && setTheme(sec.dataset.sectionTheme),
  }));
  function themeByObserver() {
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && (document.body.dataset.theme = e.target.dataset.sectionTheme)), { rootMargin: '-50% 0px -50% 0px' });
    $$('[data-section-theme]').forEach(s => io.observe(s));
  }

  /* ---------- Activities: floating image follows the cursor -------------- */
  const float = $('[data-activity-float]');
  if (float && finePointer) {
    const xTo = gsap.quickTo(float, 'x', { duration: 0.6, ease: 'power3' });
    const yTo = gsap.quickTo(float, 'y', { duration: 0.6, ease: 'power3' });
    $$('.activity').forEach(li => {
      li.addEventListener('pointerenter', () => {
        float.innerHTML = $('.activity__thumb', li).innerHTML;
        $$('img', float).forEach(i => i.classList.add('is-loaded'));
        float.classList.add('is-on');
      });
      li.addEventListener('pointerleave', () => float.classList.remove('is-on'));
    });
    addEventListener('pointermove', e => { xTo(e.clientX - float.offsetWidth / 2); yTo(e.clientY - float.offsetHeight * 0.6); }, { passive: true });
  }

  /* ---------- Journey line: one continuous stroke from the logo ---------- */
  const journey = $('[data-journey]');
  const main = $('#main');
  const startPath = $('[data-journey-start]');
  let samples = [];
  const buildJourney = () => {
    const path = journey.firstElementChild;
    const mRect = main.getBoundingClientRect();
    const W = main.clientWidth; const H = main.scrollHeight;
    journey.setAttribute('viewBox', `0 0 ${W} ${H}`);
    // start where the hero logo's last stroke ends
    let sx = W * 0.62, sy = innerHeight * 0.9;
    if (startPath) {
      const svg = startPath.ownerSVGElement; const ctm = startPath.getScreenCTM();
      const p = startPath.getPointAtLength(startPath.getTotalLength());
      const pt = svg.createSVGPoint(); pt.x = p.x; pt.y = p.y;
      const s = pt.matrixTransform(ctm);
      sx = s.x - mRect.left; sy = s.y - mRect.top;
    }
    const narrow = W < 900;
    const secs = $$('.site-main > section, .journal > header, .journal > article');
    const pts = [[sx, sy]];
    let side = 1;
    // Run down the outer margin of each section and swoop across in the
    // empty space between sections, so the line never cuts through content.
    secs.slice(1).forEach(sec => {
      const r = sec.getBoundingClientRect(); const top = r.top - mRect.top;
      const x = narrow ? (side > 0 ? W - 8 : 8) : (side > 0 ? W * 0.975 : W * 0.025);
      pts.push([x, top + Math.min(90, r.height * 0.2)]);
      pts.push([x, top + r.height - 30]);
      side *= -1;
    });
    let d = `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
    for (let i = 1; i < pts.length; i++) {
      const [x0, y0] = pts[i - 1]; const [x1, y1] = pts[i]; const dy = (y1 - y0) * 0.55;
      d += ` C${x0.toFixed(1)} ${(y0 + dy).toFixed(1)} ${x1.toFixed(1)} ${(y1 - dy).toFixed(1)} ${x1.toFixed(1)} ${y1.toFixed(1)}`;
    }
    path.setAttribute('d', d);
    const len = path.getTotalLength();
    path.style.strokeDasharray = `${len} ${len}`;
    samples = [];
    for (let i = 0; i <= 600; i++) { const l = (len * i) / 600; samples.push([path.getPointAtLength(l).y, l]); }
    // monotonic y for lookup
    for (let i = 1; i < samples.length; i++) samples[i][0] = Math.max(samples[i][0], samples[i - 1][0]);
    journey.dataset.len = len;
    drawJourney();
  };
  const drawJourney = () => {
    if (!samples.length) return;
    const len = +journey.dataset.len;
    const targetY = scrollY_() + innerHeight * 0.66 - (main.getBoundingClientRect().top + scrollY_());
    let lo = 0, hi = samples.length - 1;
    while (lo < hi) { const mid = (lo + hi) >> 1; if (samples[mid][0] < targetY) lo = mid + 1; else hi = mid; }
    const l = samples[lo][1];
    journey.firstElementChild.style.strokeDashoffset = String(len - l);
  };
  if (journey) {
    ScrollTrigger.addEventListener('refresh', buildJourney);
    addEventListener('scroll', drawJourney, { passive: true });
    document.fonts && document.fonts.ready.then(() => ScrollTrigger.refresh());
  }

  addEventListener('load', () => ScrollTrigger.refresh());
})();
