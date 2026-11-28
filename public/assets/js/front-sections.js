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
  document.querySelectorAll('[data-phil-ambient]').forEach(fig => {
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

    // scenes 2 and 3 wait behind closed masks; their copy waits below its mask
    gsap.set(layer[1], { clipPath: 'inset(50% 0% 50% 0%)' });
    gsap.set(layer[2], { clipPath: 'inset(100% 0% 0% 0%)' });
    gsap.set(media[1], { scale: 1.28 });
    gsap.set(media[2], { yPercent: 14, scale: 1.12 });
    gsap.set([title[1], title[2]], { yPercent: 130, opacity: 0 });
    gsap.set([support[1], support[2]], { opacity: 0, y: 18 });

    const labels = [0, 1.2, 2.45];       // where each chapter is fully composed
    const shownAt = [0, 0.85, 2.1];      // where each title appears (indicator switches)
    let current = -1;
    const update = t => {
      const idx = t >= shownAt[2] ? 2 : t >= shownAt[1] ? 1 : 0;
      if (idx !== current) {
        current = idx;
        num.textContent = String(idx + 1).padStart(2, '0');
        segs.forEach((a, i) => (i === idx ? a.setAttribute('aria-current', 'step') : a.removeAttribute('aria-current')));
      }
    };

    const tl = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: {
        trigger: s, start: () => 'top ' + headerH(), end: () => '+=' + Math.round(innerHeight * 1.3),
        pin: true, scrub: 0.8, anticipatePin: 1, invalidateOnRefresh: true,
        onUpdate: self => {
          const t = self.progress * tl.duration();
          update(t);
          fills.forEach((f, i) => gsap.set(f, { scaleX: gsap.utils.clamp(0, 1, self.progress * 3 - i) }));
        },
      },
    });

    tl.to(media[0], { scale: 1.06, duration: 0.35 }, 0)
      // 01 → 02 · a widescreen aperture opens from the horizon line, with depth
      .to(title[0], { yPercent: -130, opacity: 0, duration: 0.3, ease: 'power2.in' }, 0.3)
      .to(support[0], { opacity: 0, y: -14, duration: 0.25, ease: 'power1.in' }, 0.3)
      .to(layer[1], { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.8, ease: 'power2.inOut' }, 0.35)
      .to(media[1], { scale: 1, duration: 1, ease: 'power2.out' }, 0.35)
      .to(media[0], { scale: 1.16, yPercent: -3, duration: 0.8, ease: 'power2.inOut' }, 0.35)
      .to(title[1], { yPercent: 0, opacity: 1, duration: 0.45, ease: 'power3.out' }, 0.85)
      .to(support[1], { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' }, 1)
      // 02 → 03 · the warm scene rises from below like a curtain, with parallax
      .to(title[1], { yPercent: -130, opacity: 0, duration: 0.3, ease: 'power2.in' }, 1.55)
      .to(support[1], { opacity: 0, y: -14, duration: 0.25, ease: 'power1.in' }, 1.55)
      .to(layer[2], { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.8, ease: 'power2.inOut' }, 1.6)
      .to(media[2], { yPercent: 0, scale: 1, duration: 1, ease: 'power2.out' }, 1.6)
      .to(media[1], { yPercent: -8, scale: 1.06, duration: 0.8, ease: 'power2.inOut' }, 1.6)
      .to(title[2], { yPercent: 0, opacity: 1, duration: 0.45, ease: 'power3.out' }, 2.1)
      .to(support[2], { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' }, 2.25)
      .to({}, { duration: 0.25 }, 2.45); // short rest on the last chapter, then the page flows on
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
      s.classList.remove('is-pinned');
    };
  });
})();
