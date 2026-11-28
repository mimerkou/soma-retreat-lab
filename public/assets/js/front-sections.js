/* ==========================================================================
   Soma Retreat Lab · front-sections.js — v3 Stage 02 (home page)
   1. Ambient loop (More Than a Journey): plays only while visible, pause/play
      control, a manual pause is respected, no autoplay with reduced motion.
   2. Destination Takeover: slow zoom-out 1.08 → 1, internal parallax, masked
      title reveal, the rest of the copy as one calm block. No pin.
   3. More Than a Journey: two-layer parallax on the media, masked title lines,
      Flow Line drawn by scroll. No pin.
   4. Living Canvas (desktop ≥ 64em only): short pin under the sticky header
      and ONE scrubbed timeline that layers the three scenes with cinematic
      masks; chapter indicator + three segments stay in sync and work as
      navigation. Mobile/tablet/reduced motion keep the native vertical flow.
   gsap.matchMedia() reverts every tween/ScrollTrigger when a query stops
   matching (breakpoint or reduced-motion change). Without GSAP or JS all
   content is visible and static.
   ========================================================================== */
(() => {
  'use strict';

  const reduceMQ = matchMedia('(prefers-reduced-motion: reduce)');
  const header = document.querySelector('[data-header]');
  const headerH = () => (header ? header.offsetHeight : 0);

  /* ---------- 1. Ambient loop ------------------------------------------ */
  document.querySelectorAll('[data-ambient]').forEach(fig => { // philosophy loop + Memory Wall loops
    const video = fig.querySelector('[data-ambient-video]');
    const toggle = fig.querySelector('[data-ambient-toggle]');
    if (!video || !toggle) return;
    let userPaused = reduceMQ.matches; // reduced motion: poster until the visitor asks
    const setState = playing => {
      toggle.setAttribute('aria-pressed', String(playing));
      toggle.setAttribute('aria-label', playing ? 'Παύση βίντεο' : 'Αναπαραγωγή βίντεο');
    };
    const play = () => video.play().catch(() => setState(false)); // blocked → poster stays
    video.addEventListener('playing', () => setState(true));
    video.addEventListener('pause', () => setState(false));
    toggle.addEventListener('click', () => {
      if (video.paused) { userPaused = false; play(); } else { userPaused = true; video.pause(); }
    });
    new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !userPaused) play();
      else if (!e.isIntersecting && !video.paused) video.pause();
    }, { threshold: 0.25 }).observe(video);
  });


  /* ==========================================================================
     Stage 03 — calmer second half: no pins, no forced horizontal scroll.
     ========================================================================== */

  /* ---------- 5. Travel Collection: overflow-aware row ------------------ */
  // Controls exist only when the row really overflows (e.g. 4 trips on desktop,
  // or any narrow screen). Native scroll + swipe + snap; prev/next move by one
  // trip; optional mouse drag that never turns a drag into a click.
  const trips = document.querySelector('[data-trips]');
  if (trips) {
    const vp = trips.querySelector('[data-trips-viewport]');
    const controls = trips.querySelector('[data-trips-controls]');
    const prev = trips.querySelector('[data-trips-prev]');
    const next = trips.querySelector('[data-trips-next]');
    const bar = trips.querySelector('[data-trips-bar]');
    const items = () => [...trips.querySelectorAll('[data-trip]')];
    const max = () => vp.scrollWidth - vp.clientWidth;
    const sync = () => {
      const overflow = max() > 2;
      controls.hidden = !overflow;
      if (!overflow) return;
      const m = max();
      prev.disabled = vp.scrollLeft <= 2;
      next.disabled = vp.scrollLeft >= m - 2;
      const visible = vp.clientWidth / vp.scrollWidth;
      bar.style.width = (visible * 100).toFixed(2) + '%';
      bar.style.transform = `translateX(${((vp.scrollLeft / m) * ((1 - visible) / visible) * 100).toFixed(2)}%)`;
    };
    const step = dir => {
      const left = vp.getBoundingClientRect().left;
      const pad = parseFloat(getComputedStyle(vp).paddingLeft) || 0;
      const list = items();
      const target = dir > 0
        ? list.find(el => el.getBoundingClientRect().left - left - pad > 8)
        : [...list].reverse().find(el => el.getBoundingClientRect().left - left - pad < -8);
      if (target) vp.scrollBy({ left: target.getBoundingClientRect().left - left - pad, behavior: reduceMQ.matches ? 'auto' : 'smooth' });
    };
    prev.addEventListener('click', () => step(-1));
    next.addEventListener('click', () => step(1));
    vp.addEventListener('scroll', sync, { passive: true });
    new ResizeObserver(sync).observe(vp);
    sync();

    // mouse drag (touch already scrolls natively)
    let down = null, dragged = false;
    vp.addEventListener('pointerdown', e => {
      if (e.pointerType !== 'mouse' || e.button !== 0 || max() <= 2) return;
      down = { x: e.clientX, left: vp.scrollLeft }; dragged = false;
    });
    window.addEventListener('pointermove', e => {
      if (!down) return;
      const dx = e.clientX - down.x;
      if (!dragged && Math.abs(dx) > 6) { dragged = true; vp.classList.add('is-dragging'); }
      if (dragged) vp.scrollLeft = down.left - dx;
    });
    window.addEventListener('pointerup', () => {
      if (!down) return;
      down = null;
      if (dragged) requestAnimationFrame(() => vp.classList.remove('is-dragging'));
    });
    vp.addEventListener('click', e => { if (dragged) { e.preventDefault(); e.stopPropagation(); dragged = false; } }, true);
    vp.addEventListener('dragstart', e => e.preventDefault());
  }


  const { gsap, ScrollTrigger } = window;
  if (!gsap || !ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);
  const mm = gsap.matchMedia();

  /* ---------- 2. Destination Takeover ---------------------------------- */
  const destination = () => {
    const item = document.querySelector('[data-dest-item]:not([hidden])');
    if (!item) return; // no upcoming retreat → section removed, no trigger
    const media = item.querySelector('[data-dest-media]');
    const pic = media.querySelector('.media');
    gsap.fromTo(media, { scale: 1.08 }, {
      scale: 1, ease: 'none',
      scrollTrigger: { trigger: item, start: 'top bottom', end: 'top 15%', scrub: 0.6 },
    });
    gsap.fromTo(pic, { yPercent: -4 }, {
      yPercent: 4, ease: 'none',
      scrollTrigger: { trigger: item, start: 'top bottom', end: 'bottom top', scrub: true },
    });
    gsap.timeline({ scrollTrigger: { trigger: item, start: 'top 70%', once: true } })
      .from(item.querySelector('[data-dest-title]'), { yPercent: 125, duration: 1.4, ease: 'expo.out' })
      .from(item.querySelectorAll('[data-dest-fade]'), { opacity: 0, y: 14, duration: 1.1, ease: 'power2.out', stagger: 0.12 }, 0.35);
  };

  /* ---------- 3. More Than a Journey ----------------------------------- */
  const philosophy = () => {
    const s = document.querySelector('[data-phil]');
    if (!s) return;
    gsap.timeline({ scrollTrigger: { trigger: s, start: 'top 72%', once: true } })
      .from(s.querySelectorAll('[data-phil-fade]'), { opacity: 0, y: 10, duration: 0.8, ease: 'power2.out' })
      .from(s.querySelectorAll('[data-phil-line]'), { yPercent: 125, duration: 1.25, ease: 'expo.out', stagger: 0.12 }, 0.1);
    const body = s.querySelector('[data-phil-body]');
    gsap.from(body, { opacity: 0, y: 18, duration: 1, ease: 'power2.out', scrollTrigger: { trigger: body, start: 'top 88%', once: true } });

    // multi-layer depth: frames drift at different speeds, images move inside them
    const pass = () => ({ trigger: s, start: 'top bottom', end: 'bottom top', scrub: true });
    gsap.fromTo('[data-phil-photo]', { y: 28 }, { y: -28, ease: 'none', scrollTrigger: pass() });
    gsap.fromTo('[data-phil-photo-inner]', { yPercent: -4 }, { yPercent: 4, ease: 'none', scrollTrigger: pass() });
    gsap.fromTo('[data-phil-ambient]', { y: 48 }, { y: -36, ease: 'none', scrollTrigger: pass() });
    gsap.fromTo('[data-phil-ambient-inner]', { yPercent: 4 }, { yPercent: -4, ease: 'none', scrollTrigger: pass() });

  };

  // the Flow Line is part of the desktop composition only
  const flowLine = () => {
    const flow = document.querySelector('[data-phil-flow]');
    if (!flow) return;
    gsap.fromTo(flow, { strokeDashoffset: 1 }, {
      strokeDashoffset: 0, ease: 'none',
      scrollTrigger: { trigger: flow.ownerSVGElement, start: 'top 88%', end: 'bottom 62%', scrub: 0.8 },
    });
  };

  mm.add('(prefers-reduced-motion: no-preference)', () => { destination(); philosophy(); });
  mm.add('(min-width: 64em) and (prefers-reduced-motion: no-preference)', flowLine);

  /* ---------- 4. Living Canvas (desktop) ------------------------------- */
  mm.add('(min-width: 64em) and (prefers-reduced-motion: no-preference)', () => {
    const s = document.querySelector('[data-canvas]');
    const scenes = s ? [...s.querySelectorAll('[data-scene]')] : [];
    if (scenes.length !== 3) return;
    s.classList.add('is-pinned');

    const pick = sel => scenes.map(sc => sc.querySelector(sel));
    const layer = pick('[data-scene-layer]');
    const media = pick('[data-scene-media]');
    const title = pick('[data-scene-title]');
    const support = pick('[data-scene-support]');
    const num = s.querySelector('[data-canvas-num]');
    const segs = [...s.querySelectorAll('[data-canvas-seg]')];
    const fills = segs.map(a => a.querySelector('.canvas__seg-fill'));

    // Next scenes' photos load before their mask opens (never a dark empty frame),
    // without weighing on the initial page load.
    const preload = new IntersectionObserver(entries => {
      if (!entries.some(e => e.isIntersecting)) return;
      s.querySelectorAll('.scene__img img').forEach(img => { img.loading = 'eager'; });
      preload.disconnect();
    }, { rootMargin: '150% 0px' });
    preload.observe(s);

    // scenes 2 and 3 wait behind closed masks; their copy waits below its mask
    // (masks are set by the fromTo tweens below: explicit four-value insets, so the
    // browser never collapses them to a shorthand GSAP would interpolate wrongly)
    gsap.set(media[1], { scale: 1.22 });
    gsap.set(media[2], { yPercent: 12, scale: 1.12 });
    gsap.set([title[1], title[2]], { yPercent: 120, opacity: 0 });
    gsap.set([support[1], support[2]], { opacity: 0, y: 16 });
    gsap.set(layer, { '--dim': 0 });

    const labels = [0, 1.2, 2.45];       // where each chapter is fully composed
    const shownAt = [0, 0.8, 2];         // where each title arrives (indicator switches)
    let current = -1;
    const update = t => {
      const idx = t >= shownAt[2] ? 2 : t >= shownAt[1] ? 1 : 0;
      if (idx !== current) {
        current = idx;
        num.textContent = String(idx + 1).padStart(2, '0');
        segs.forEach((a, i) => (i === idx ? a.setAttribute('aria-current', 'step') : a.removeAttribute('aria-current')));
      }
    };

    // Stage 02.1: one continuous take. Every photo is always drifting (no static
    // holds), the outgoing scene recedes and dims while the next one opens over
    // it, and copy hands over inside the transition (exit starts just before the
    // mask, entry lands while the mask is still finishing). Same total length.
    const tl = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: {
        trigger: s, start: () => 'top ' + headerH(), end: () => '+=' + Math.round(innerHeight * 1.3),
        pin: true, scrub: 1, anticipatePin: 1, invalidateOnRefresh: true,
        onUpdate: self => {
          const t = self.progress * tl.duration();
          update(t);
          fills.forEach((f, i) => gsap.set(f, { scaleX: gsap.utils.clamp(0, 1, self.progress * 3 - i) }));
        },
      },
    });

    tl
      // 01 · slow drift, then recedes under the opening aperture
      .to(media[0], { scale: 1.1, yPercent: -2, duration: 1.1 }, 0)
      .to(layer[0], { '--dim': 0.45, duration: 0.7, ease: 'power1.in' }, 0.38)
      .to(support[0], { opacity: 0, y: -12, duration: 0.28, ease: 'power1.in' }, 0.26)
      .to(title[0], { yPercent: -110, opacity: 0, duration: 0.34, ease: 'power2.in' }, 0.28)
      // 01 → 02 · a widescreen aperture opens from the horizon line, with depth
      .fromTo(layer[1], { clipPath: 'inset(50% 0% 50% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.75, ease: 'power3.inOut', immediateRender: true }, 0.35)
      .to(media[1], { scale: 1, duration: 0.9, ease: 'power2.out' }, 0.35)
      .to(title[1], { yPercent: 0, opacity: 1, duration: 0.42, ease: 'power3.out' }, 0.78)
      .to(support[1], { opacity: 1, y: 0, duration: 0.38, ease: 'power2.out' }, 0.9)
      .to(media[1], { scale: 1.05, duration: 1.2 }, 1.25)
      // 02 → 03 · the warm scene rises from below like a curtain, with parallax
      .to(support[1], { opacity: 0, y: -12, duration: 0.28, ease: 'power1.in' }, 1.48)
      .to(title[1], { yPercent: -110, opacity: 0, duration: 0.34, ease: 'power2.in' }, 1.5)
      .to(media[1], { yPercent: -6, duration: 0.8, ease: 'power2.inOut' }, 1.55)
      .to(layer[1], { '--dim': 0.4, duration: 0.7, ease: 'power1.in' }, 1.58)
      .fromTo(layer[2], { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.75, ease: 'power3.inOut', immediateRender: true }, 1.55)
      .to(media[2], { yPercent: 0, scale: 1, duration: 0.9, ease: 'power2.out' }, 1.55)
      .to(title[2], { yPercent: 0, opacity: 1, duration: 0.42, ease: 'power3.out' }, 1.98)
      .to(support[2], { opacity: 1, y: 0, duration: 0.38, ease: 'power2.out' }, 2.1)
      .to(media[2], { scale: 1.04, duration: 0.25 }, 2.45); // keeps breathing to the end (total 2.7 as before)
    update(0);

    // chapter segments = navigation synced with the timeline
    const onSeg = e => {
      const i = segs.indexOf(e.currentTarget);
      const st = tl.scrollTrigger;
      if (i < 0 || !st) return;
      e.preventDefault();
      const y = st.start + (st.end - st.start) * (labels[i] / tl.duration()) + (i ? 2 : 0);
      window.scrollTo({ top: Math.ceil(y), behavior: 'smooth' });
    };
    segs.forEach(a => a.addEventListener('click', onSeg));

    return () => {
      segs.forEach(a => { a.removeEventListener('click', onSeg); a.removeAttribute('aria-current'); });
      preload.disconnect();
      s.classList.remove('is-pinned');
    };
  });
  /* ---------- 6. Stage 03 motion: refined, once, no pins ------------------ */
  const stage3 = () => {
    // masked heading lines + calm fade-up of supporting copy, per section
    document.querySelectorAll('.trips, .people-v3, .moments, .invite-v3').forEach(sec => {
      const lines = sec.querySelectorAll('[data-line]');
      const ups = sec.querySelectorAll('[data-reveal-up]');
      gsap.timeline({ scrollTrigger: { trigger: sec, start: 'top 75%', once: true } })
        .from(lines, { yPercent: 120, duration: 1.2, ease: 'expo.out', stagger: 0.1 })
        .from(ups, { opacity: 0, y: 14, duration: 0.9, ease: 'power2.out', stagger: 0.08 }, 0.25);
    });

    // Travel Collection: frames open upwards, one after the other
    const frames = document.querySelectorAll('[data-trip-frame]');
    if (frames.length) {
      gsap.fromTo(frames, { clipPath: 'inset(100% 0% 0% 0%)' }, {
        clipPath: 'inset(0% 0% 0% 0%)', duration: 1.3, ease: 'expo.inOut', stagger: 0.12,
        scrollTrigger: { trigger: '[data-trips-track]', start: 'top 80%', once: true },
      });
    }

    // Portraits: simple reveal, the second follows
    const portraits = document.querySelectorAll('[data-portrait-frame]');
    if (portraits.length) {
      gsap.fromTo(portraits, { clipPath: 'inset(100% 0% 0% 0%)' }, {
        clipPath: 'inset(0% 0% 0% 0%)', duration: 1.3, ease: 'expo.inOut', stagger: 0.18,
        scrollTrigger: { trigger: portraits[0], start: 'top 82%', once: true },
      });
    }

    // Memory Wall: natural staggered appearance as each media enters
    ScrollTrigger.batch('[data-moment]', {
      start: 'top 88%', once: true,
      onEnter: els => gsap.from(els, { opacity: 0, y: 28, duration: 1.1, ease: 'power2.out', stagger: 0.12 }),
    });
    // selective, subtle parallax on the two landscape memories only
    document.querySelectorAll('.moment--01 .media, .moment--05 .media').forEach(m => {
      gsap.fromTo(m, { yPercent: -3, scale: 1.06 }, {
        yPercent: 3, scale: 1.06, ease: 'none',
        scrollTrigger: { trigger: m.closest('[data-moment]'), start: 'top bottom', end: 'bottom top', scrub: true },
      });
    });

    // Invitation: the organic line draws itself before the words
    const flow = document.querySelector('[data-invite-flow]');
    if (flow) {
      gsap.fromTo(flow, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.6, ease: 'power2.inOut',
        scrollTrigger: { trigger: flow, start: 'top 85%', once: true } });
    }
  };
  mm.add('(prefers-reduced-motion: no-preference)', stage3);
})();
