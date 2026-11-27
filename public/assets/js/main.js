/* ==========================================================================
   Soma Retreat Lab · main.js (v1.1)
   GSAP + ScrollTrigger + Lenis. Everything degrades: without these libraries
   (or with reduced motion) every page is fully readable and usable.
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
  let lenis = null;

  /* ---------- Images: fade in when decoded ------------------------------ */
  $$('.media img').forEach(img => {
    const on = () => img.classList.add('is-loaded');
    if (img.complete && img.naturalWidth) on(); else img.addEventListener('load', on, { once: true });
  });

  /* ---------- Header + mobile menu --------------------------------------- */
  const header = $('[data-header]');
  const toggle = $('[data-menu-toggle]');
  const menu = $('[data-mobile-menu]');
  let lastY = 0;
  const onScrollHeader = () => {
    const y = scrollY;
    header.classList.toggle('is-scrolled', y > 40);
    const menuOpen = toggle.getAttribute('aria-expanded') === 'true';
    if (!menuOpen && y > 400 && y > lastY + 2) header.classList.add('is-hidden');
    else if (y < lastY - 2 || y < 400) header.classList.remove('is-hidden');
    lastY = y;
  };
  addEventListener('scroll', onScrollHeader, { passive: true });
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
      if (t === 0) { el.innerHTML = '<p>Το ταξίδι ξεκίνησε! Τα νέα μας στο Instagram.</p>'; return; }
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

  /* ---------- Form: preselect retreat (?retreat=slug), Netlify submit ----- */
  const form = $('[data-form]');
  if (form) {
    const select = $('[data-retreat-select]', form);
    const want = new URLSearchParams(location.search).get('retreat') || form.dataset.defaultRetreat;
    if (want && [...select.options].some(o => o.value === want)) select.value = want;
    const status = $('[data-form-status]', form);
    if (location.search.includes('sent=1')) { status.textContent = 'Ευχαριστούμε! Θα σου απαντήσουμε σύντομα.'; status.classList.add('is-ok'); }
    form.addEventListener('submit', async e => {
      e.preventDefault();
      const btn = $('button[type=submit]', form);
      btn.disabled = true; status.classList.remove('is-ok'); status.textContent = 'Αποστολή…';
      try {
        const res = await fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams(new FormData(form)).toString() });
        if (!res.ok) throw new Error(res.status);
        form.reset(); if (want) select.value = want;
        status.textContent = 'Ευχαριστούμε! Θα σου απαντήσουμε σύντομα με πρόγραμμα και τιμή.';
        status.classList.add('is-ok');
      } catch (err) {
        status.textContent = 'Κάτι δεν πήγε καλά με την αποστολή. Δοκίμασε ξανά ή γράψε μας στο email.';
      } finally { btn.disabled = false; }
    });
  }

  /* ---------- Archive filters -------------------------------------------- */
  const filters = $('[data-filters]');
  if (filters) {
    const cards = $$('[data-cards] .card'); const empty = $('[data-empty]');
    filters.addEventListener('click', e => {
      const b = e.target.closest('[data-filter]'); if (!b) return;
      $$('[data-filter]', filters).forEach(x => { const on = x === b; x.classList.toggle('is-active', on); x.setAttribute('aria-pressed', String(on)); });
      const f = b.dataset.filter; let shown = 0;
      cards.forEach(c => { const ok = f === 'all' || c.dataset.activities.split(' ').includes(f); c.hidden = !ok; if (ok) shown++; });
      empty.hidden = shown > 0;
      window.ScrollTrigger && ScrollTrigger.refresh();
    });
  }

  /* ---------- Lightbox (retreat gallery) --------------------------------- */
  const dlg = $('[data-lightbox-dialog]');
  if (dlg && typeof dlg.showModal === 'function') {
    const btns = $$('[data-lightbox]'); const big = $('[data-lightbox-img]', dlg); let cur = 0;
    const show = i => { cur = (i + btns.length) % btns.length; const im = $('img', btns[cur]); big.src = im.dataset.full || im.currentSrc; big.alt = im.alt; };
    btns.forEach((b, i) => b.addEventListener('click', () => { show(i); dlg.showModal(); lenis && lenis.stop(); }));
    $('[data-lightbox-close]', dlg).addEventListener('click', () => dlg.close());
    $('[data-lightbox-prev]', dlg).addEventListener('click', () => show(cur - 1));
    $('[data-lightbox-next]', dlg).addEventListener('click', () => show(cur + 1));
    dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
    dlg.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') show(cur - 1); if (e.key === 'ArrowRight') show(cur + 1); });
    dlg.addEventListener('close', () => lenis && lenis.start());
  }

  /* ---------- Activities: one fixed image column follows the active row -- */
  const actList = $('[data-activity-list]');
  if (actList) {
    const rows = $$('.activity', actList); const imgs = $$('[data-activity-img]');
    const activate = i => {
      rows.forEach((r, j) => r.classList.toggle('is-active', j === i));
      imgs.forEach((im, j) => im.classList.toggle('is-active', j === i));
    };
    rows.forEach((r, i) => { r.addEventListener('pointerenter', () => activate(i)); r.addEventListener('focus', () => activate(i)); });
    // while scrolling, the row crossing the middle of the screen becomes active
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && activate(rows.indexOf(e.target))), { rootMargin: '-45% 0px -45% 0px' });
      rows.forEach(r => io.observe(r));
    }
  }

  /* ---------- Videos: play only while visible ---------------------------- */
  if (!reduce && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => entries.forEach(({ target: v, isIntersecting }) => {
      if (isIntersecting) { if (v.preload === 'none') { v.preload = 'auto'; v.load(); } v.play().catch(() => {}); }
      else v.pause();
    }), { rootMargin: '200px 0px' });
    $$('video[data-autoplay]').forEach(v => io.observe(v));
  }

  /* ---------- Breathing cursor ------------------------------------------- */
  if (finePointer && !reduce) {
    const cur = $('.cursor');
    let x = innerWidth / 2, y = innerHeight / 2, cx = x, cy = y;
    addEventListener('pointermove', e => { x = e.clientX; y = e.clientY; cur.classList.toggle('is-media', !!e.target.closest('.media, video, .arch, [data-orb]')); }, { passive: true });
    const loop = () => { cx += (x - cx) * .18; cy += (y - cy) * .18; cur.style.transform = `translate3d(${cx}px,${cy}px,0)`; requestAnimationFrame(loop); };
    loop();
  }

  /* ======================================================================
     Colour blending: the page colours melt from one section's palette to the
     next as you scroll (no hard switch). Palettes are read from the CSS.
     ====================================================================== */
  const KEYS = ['--bg', '--bg-2', '--ink', '--ink-2', '--accent', '--accent-ink', '--line', '--line-strong'];
  const sections = $$('[data-section-theme]');
  const probe = document.createElement('div'); probe.style.cssText = 'position:absolute;width:0;height:0;visibility:hidden';
  document.body.append(probe);
  const toRGBA = str => { probe.style.color = ''; probe.style.color = str; const m = getComputedStyle(probe).color.match(/[\d.]+/g).map(Number); return [m[0], m[1], m[2], m[3] ?? 1]; };
  const palettes = {};
  const paletteOf = name => {
    if (palettes[name]) return palettes[name];
    probe.dataset.theme = name; const cs = getComputedStyle(probe);
    return (palettes[name] = KEYS.map(k => toRGBA(cs.getPropertyValue(k).trim())));
  };
  let tops = [];
  const measure = () => { tops = sections.map(s => s.getBoundingClientRect().top + scrollY); };
  const ease = t => t * t * (3 - 2 * t);
  let lastKey = '';
  const metaTheme = $('meta[name="theme-color"]');
  const blend = () => {
    if (!sections.length) return;
    const probeY = scrollY + innerHeight * 0.6;
    let i = 0; for (let k = 0; k < tops.length; k++) if (tops[k] <= probeY) i = k;
    const a = paletteOf(sections[Math.max(0, i - 1)].dataset.sectionTheme);
    const b = paletteOf(sections[i].dataset.sectionTheme);
    const t = ease(Math.min(1, Math.max(0, (probeY - tops[i]) / (innerHeight * 0.55))));
    const key = i + ':' + t.toFixed(3);
    if (key === lastKey) return; lastKey = key;
    KEYS.forEach((k, n) => {
      const c = a[n].map((v, j) => v + (b[n][j] - v) * t);
      document.body.style.setProperty(k, `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${c[3].toFixed(3)})`);
    });
    if (t === 1 || t === 0) metaTheme.setAttribute('content', getComputedStyle(document.body).getPropertyValue('--bg').trim());
  };
  measure(); blend();
  addEventListener('scroll', blend, { passive: true });
  addEventListener('resize', () => { measure(); blend(); });
  addEventListener('load', () => { measure(); blend(); });

  /* ---------- Count-up numbers ------------------------------------------- */
  const countUp = el => {
    const end = +el.dataset.count; const t0 = performance.now();
    const step = t => { const p = Math.min(1, (t - t0) / 1600); el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  };

  /* ---------- Logo reveal helpers: mask only while animating ------------- */
  const logoMask = svg => { const m = $('mask', svg); return { svg, paths: $$('mask path', svg), oma: $('.logo__oma', svg), use: $('.logo__path', svg), id: m && m.id }; };
  const maskOn = L => L.use.setAttribute('mask', `url(#${L.id})`);
  const maskOff = L => L.use.removeAttribute('mask'); // final state = the client's logo, untouched

  /* ======================================================================
     Without GSAP (CDN blocked) or with reduced motion: stop here, cleanly.
     ====================================================================== */
  if (!hasGsap || reduce) {
    $$('[data-logo-draw]').forEach(s => maskOff(logoMask(s)));
    done();
    $$('[data-count]').forEach(el => (el.textContent = el.dataset.count));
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
      if (el) { e.preventDefault(); lenis.scrollTo(el, { offset: -40, duration: 1.6 }); }
    }));
  }
  ScrollTrigger.addEventListener('refresh', () => { measure(); lastKey = ''; blend(); });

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
    if (!el.dataset.splitDone) { el.setAttribute('aria-label', el.textContent.trim().replace(/\s+/g, ' ')); walk(el); el.dataset.splitDone = '1'; }
    return $$('.w__i', el);
  };

  /* ---------- Intro (first section of every page) ----------------------- */
  const intro = () => {
    const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
    const first = $('#main > section, #main > article');
    gsap.set('.hero__title, .hero [data-reveal], .hero__arch, .hero__mark', { opacity: 1 });
    done();
    const heroLogo = $('.hero [data-logo-draw]');
    if (heroLogo) {
      const L = logoMask(heroLogo);
      maskOn(L);
      gsap.set(L.paths, { strokeDashoffset: 1 }); gsap.set(L.oma, { scaleX: 0 });
      tl.to(L.paths, { strokeDashoffset: 0, duration: 2.1, stagger: 0.5, ease: 'power2.inOut' }, 0.3)
        .to(L.oma, { scaleX: 1, duration: 1.4, ease: 'power2.inOut', onComplete: () => maskOff(L) }, 1.6);
    }
    if ($('.hero__arch')) {
      tl.fromTo('.hero__arch', { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.8, ease: 'expo.inOut' }, 0)
        .from('.hero__arch video', { scale: 1.25, duration: 2.6 }, 0.2);
    }
    if (first) {
      const words = $$('[data-split]', first).flatMap(splitWords);
      tl.from(words, { yPercent: 115, duration: 1.4, stagger: 0.04 }, 0.4)
        .from($$('[data-reveal]', first), { y: 24, opacity: 0, duration: 1.2, stagger: 0.08 }, 0.9);
      const arch = $('.retreat-hero__arch', first);
      if (arch) tl.fromTo(arch, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.7, ease: 'expo.inOut' }, 0)
        .from($('.media', arch), { scale: 1.25, duration: 2.4 }, 0.15);
    }
    return first;
  };
  const firstSection = intro();

  /* ---------- Gallery: pinned horizontal scroll (desktop) ---------------
     Created before other triggers so they account for its pin space. */
  const mm = gsap.matchMedia();
  mm.add('(min-width: 900px)', () => {
    const sec = $('[data-gallery]'); if (!sec) return;
    const track = $('[data-gallery-track]'); const bar = $('[data-gallery-progress]');
    const dist = () => Math.max(0, track.scrollWidth - innerWidth);
    gsap.to(track, {
      x: () => -dist(), ease: 'none',
      scrollTrigger: {
        trigger: $('.gallery__pin', sec), start: 'top top', end: () => '+=' + dist(), pin: true, scrub: 0.6, invalidateOnRefresh: true,
        onUpdate: self => gsap.set(bar, { scaleX: self.progress }),
      },
    });
  });

  /* ---------- Generic reveals -------------------------------------------- */
  const notFirst = el => !firstSection || !firstSection.contains(el);
  $$('[data-split]').filter(notFirst).forEach(el => {
    gsap.from(splitWords(el), { yPercent: 115, duration: 1.3, ease: 'expo.out', stagger: 0.05, scrollTrigger: { trigger: el, start: 'top 85%' } });
  });
  $$('[data-reveal]').filter(notFirst).forEach(el => {
    gsap.from(el, { y: 28, opacity: 0, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 92%' } });
  });
  $$('[data-count]').forEach(el => ScrollTrigger.create({ trigger: el, start: 'top 90%', once: true, onEnter: () => countUp(el) }));
  $$('[data-words]').forEach(el => {
    gsap.fromTo(splitWords(el), { opacity: 0.14 }, { opacity: 1, ease: 'none', stagger: 0.1, scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 50%', scrub: true } });
  });
  $$('[data-mask]').filter(notFirst).forEach(el => {
    const inner = el.querySelector('.media, video');
    gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 88%' } })
      .fromTo(el, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.6, ease: 'expo.inOut' })
      .from(inner, { scale: 1.3, duration: 2, ease: 'expo.out' }, 0.1);
  });
  $$('[data-parallax]').forEach(el => {
    const v = parseFloat(el.dataset.parallax) || 0;
    const amount = v < 0 ? v : (v % 2 ? -8 : 6);
    gsap.fromTo(el, { yPercent: -amount / 2 }, { yPercent: amount, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } });
  });
  $$('.chapter__num').forEach(el => gsap.fromTo(el, { yPercent: 30 }, { yPercent: -30, ease: 'none', scrollTrigger: { trigger: el.closest('.chapter'), start: 'top bottom', end: 'bottom top', scrub: true } }));

  // Invite: the logo draws itself with the scroll, then the mask is removed
  $$('[data-draw-on-scroll] [data-logo-draw]').forEach(svg => {
    const L = logoMask(svg);
    maskOn(L);
    const tl = gsap.timeline({
      scrollTrigger: { trigger: svg, start: 'top 85%', end: 'bottom 50%', scrub: 1,
        onUpdate: self => (self.progress > 0.995 ? maskOff(L) : maskOn(L)) },
    });
    tl.fromTo(L.paths, { strokeDashoffset: 1 }, { strokeDashoffset: 0, stagger: 0.25, duration: 1, ease: 'none' })
      .fromTo(L.oma, { scaleX: 0 }, { scaleX: 1, duration: 0.6, ease: 'none' }, 0.7);
  });

  /* ---------- Journey line (home): continues from the logo's last stroke - */
  const journey = $('[data-journey]');
  const main = $('#main');
  let samples = [];
  const buildJourney = () => {
    const path = journey.firstElementChild;
    const mRect = main.getBoundingClientRect();
    const W = main.clientWidth; const H = main.scrollHeight;
    journey.setAttribute('viewBox', `0 0 ${W} ${H}`);
    let sx = W * 0.6, sy = innerHeight * 0.9;
    const from = $('.hero [data-journey-from]');
    if (from) {
      const [px, py] = from.dataset.journeyFrom.split(',').map(Number);
      const pt = from.createSVGPoint(); pt.x = px; pt.y = py;
      const s = pt.matrixTransform(from.getScreenCTM());
      sx = s.x - mRect.left; sy = s.y - mRect.top;
    }
    const narrow = W < 900;
    const secs = $$('.site-main > section, .journal > header, .journal > article, .journal > div');
    const pts = [[sx, sy]];
    let side = 1;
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
    for (let i = 1; i < samples.length; i++) samples[i][0] = Math.max(samples[i][0], samples[i - 1][0]);
    journey.dataset.len = len;
    drawJourney();
  };
  const drawJourney = () => {
    if (!samples.length) return;
    const len = +journey.dataset.len;
    const targetY = scrollY + innerHeight * 0.66 - (main.getBoundingClientRect().top + scrollY);
    let lo = 0, hi = samples.length - 1;
    while (lo < hi) { const mid = (lo + hi) >> 1; if (samples[mid][0] < targetY) lo = mid + 1; else hi = mid; }
    journey.firstElementChild.style.strokeDashoffset = String(len - samples[lo][1]);
  };
  if (journey) {
    ScrollTrigger.addEventListener('refresh', buildJourney);
    addEventListener('scroll', drawJourney, { passive: true });
  }

  document.fonts && document.fonts.ready.then(() => ScrollTrigger.refresh());
  addEventListener('load', () => ScrollTrigger.refresh());
})();
