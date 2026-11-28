/* ==========================================================================
   Soma Retreat Lab · main.js (v2.0)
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

  /* ---------- Client Preview Mode (Stage 05.2) ---------------------------
     Links to unfinished pages are rendered with href="#" + data-preview-href (build.mjs).
     Stop the jump to the top / the hash change; everything else behaves as before. */
  document.addEventListener('click', e => { const a = e.target.closest('a[data-preview-href]'); if (a) e.preventDefault(); });

  /* ---------- Header + mobile menu --------------------------------------- */
  const header = $('[data-header]');
  const toggle = $('[data-menu-toggle]');
  const menu = $('[data-mobile-menu]');
  // v3: the header is always sticky; scrolling only reveals a hairline border
  const onScrollHeader = () => header.classList.toggle('is-scrolled', scrollY > 8);
  addEventListener('scroll', onScrollHeader, { passive: true });
  onScrollHeader();
  // Stage 03.1: animated open/close (exit transition before [hidden]), scroll lock on
  // html + body, focus kept inside (toggle <-> links), Escape, closes on desktop resize.
  const reduceMenu = matchMedia('(prefers-reduced-motion: reduce)');
  let closeTimer = null;
  const isOpen = () => toggle.getAttribute('aria-expanded') === 'true';
  const setMenu = (open, { focusToggle = false } = {}) => {
    clearTimeout(closeTimer);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Κλείσιμο μενού' : 'Άνοιγμα μενού');
    document.documentElement.classList.toggle('menu-open', open);
    if (open) {
      menu.hidden = false;
      requestAnimationFrame(() => requestAnimationFrame(() => menu.classList.add('is-open')));
      lenis && lenis.stop();
      setTimeout(() => { const first = $('a', menu); first && first.focus({ preventScroll: true }); }, reduceMenu.matches ? 0 : 120);
    } else {
      menu.classList.remove('is-open');
      closeTimer = setTimeout(() => { menu.hidden = true; }, reduceMenu.matches ? 280 : 420); // reduced motion: short fade (v3.css §18.2)
      lenis && lenis.start();
      if (focusToggle) toggle.focus();
    }
  };
  toggle.addEventListener('click', () => setMenu(!isOpen()));
  menu.addEventListener('click', e => { if (e.target.closest('a') && !e.target.closest('a[data-preview-href]')) setMenu(false); });
  document.addEventListener('keydown', e => {
    if (!isOpen()) return;
    if (e.key === 'Escape') { setMenu(false, { focusToggle: true }); return; }
    if (e.key !== 'Tab') return;
    const links = $$('a', menu); const first = toggle, last = links[links.length - 1];
    if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    else if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
  });
  matchMedia('(min-width: 64em)').addEventListener('change', e => { if (e.matches && isOpen()) setMenu(false); });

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
    const legacyHero = $$('.hero__copy, .hero__mark'); // v1 hero (inner pages only)
    if (legacyHero.length) gsap.set(legacyHero, { opacity: 1 });
    done();
    const heroLogo = $('.hero [data-logo-draw]');
    if (heroLogo) {
      const L = logoMask(heroLogo);
      maskOn(L);
      gsap.set(L.paths, { strokeDashoffset: 1 }); gsap.set(L.oma, { scaleX: 0 });
      tl.to(L.paths, { strokeDashoffset: 0, duration: 2.1, stagger: 0.5, ease: 'power2.inOut' }, 0.3)
        .to(L.oma, { scaleX: 1, duration: 1.4, ease: 'power2.inOut', onComplete: () => maskOff(L) }, 1.6);
    }
    if (first) {
      const words = $$('[data-split]', first).flatMap(splitWords);
      const reveals = $$('[data-reveal]', first);
      // guard empty target lists (the v3 home hero has neither): no GSAP console warnings
      if (words.length) tl.from(words, { yPercent: 115, duration: 1.4, stagger: 0.04 }, 0.4);
      if (reveals.length) tl.from(reveals, { y: 24, opacity: 0, duration: 1.2, stagger: 0.08 }, 0.9);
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
    gsap.from(el, { y: 16, opacity: 0, duration: 1, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 92%' } });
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
  // Archive cards arrive in a gentle cascade, row by row
  ScrollTrigger.batch('.card', { start: 'top 90%', once: true, onEnter: els => gsap.from(els, { y: 40, opacity: 0, duration: 1.2, ease: 'expo.out', stagger: 0.12 }) });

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
