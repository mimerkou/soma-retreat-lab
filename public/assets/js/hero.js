/* ==========================================================================
   Soma Retreat Lab · hero.js — v3 Stage 01 (asymmetric split, video first)
   1. Brand film: muted autoplay (unless reduced motion), pause/play control,
      poster fallback when autoplay is blocked, pauses when off-screen.
   2. Entrance (GSAP, ~1.9s, overlapping).
   3. "Enter the Experience" (desktop only): the copy steps aside and the
      65% film frame opens to the whole screen during a short pin, then the
      page continues. Mobile keeps plain native scroll.
   Loaded before main.js. Without JS/GSAP or with reduced motion the hero is
   fully visible and static, and the film shows its poster.
   ========================================================================== */
(() => {
  'use strict';

  const section = document.querySelector('[data-hero-section]');
  if (!section) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const video = section.querySelector('[data-hero-video]');
  const toggle = section.querySelector('[data-film-toggle]');
  const label = section.querySelector('[data-film-label]');
  const frame = section.querySelector('[data-frame]');

  /* ---------- 1. Brand film -------------------------------------------- */
  let userPaused = reduce;
  const setState = playing => {
    toggle.setAttribute('aria-pressed', String(playing));
    label.textContent = playing ? 'Παύση' : 'Αναπαραγωγή';
    toggle.setAttribute('aria-label', playing ? 'Παύση βίντεο' : 'Αναπαραγωγή βίντεο');
  };
  const play = () => video.play().then(() => setState(true)).catch(() => setState(false)); // blocked → poster stays
  if (video && toggle) {
    setState(false);
    toggle.addEventListener('click', () => {
      if (video.paused) { userPaused = false; play(); } else { userPaused = true; video.pause(); setState(false); }
    });
    video.addEventListener('pause', () => setState(false));
    video.addEventListener('playing', () => setState(true));
    new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !userPaused) play();
      else if (!e.isIntersecting && !video.paused) video.pause();
    }, { threshold: 0.15 }).observe(video);
  }

  /* ---------- 2. Entrance --------------------------------------------- */
  const { gsap, ScrollTrigger } = window;
  if (!gsap || !ScrollTrigger || reduce) { document.documentElement.classList.remove('js-anim-pending'); return; }
  gsap.registerPlugin(ScrollTrigger);

  // split the title into word masks (keeps <em>, no fixed line breaks)
  const title = section.querySelector('[data-hero="title"]');
  title.setAttribute('aria-label', title.textContent.trim().replace(/\s+/g, ' '));
  const walk = node => [...node.childNodes].forEach(n => {
    if (n.nodeType === 3) {
      const frag = document.createDocumentFragment();
      n.textContent.split(/([ \t\n\r]+)/).forEach(part => { // keep no-break spaces inside words
        if (!part) return;
        if (/^[ \t\n\r]+$/.test(part)) { frag.append(' '); return; }
        const w = document.createElement('span'); w.className = 'w'; w.setAttribute('aria-hidden', 'true');
        const i = document.createElement('span'); i.className = 'w__i'; i.textContent = part;
        w.append(i); frag.append(w);
      });
      n.replaceWith(frag);
    } else if (n.nodeType === 1) walk(n);
  });
  walk(title);
  const words = title.querySelectorAll('.w__i');

  const header = document.querySelector('[data-header]');
  const eyebrow = section.querySelector('[data-hero="eyebrow"]');
  const text = section.querySelector('[data-hero="text"]');
  const cta = section.querySelector('[data-hero="cta"]');
  const media = frame.querySelectorAll('.hero-split__poster, .hero-split__video');
  const overlay = section.querySelector('[data-film-overlay]');
  const desktop = matchMedia('(min-width: 64em)');

  gsap.set([eyebrow, title, text, cta], { opacity: 1 });
  document.documentElement.classList.remove('js-anim-pending');

  const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
  tl.from(header, { opacity: 0, duration: 0.8, ease: 'power2.out', clearProps: 'opacity' }, 0)
    .from(eyebrow, { y: 10, opacity: 0, duration: 0.8 }, 0.1)
    .from(words, { yPercent: 110, duration: 1.1, stagger: 0.035 }, 0.2)
    .from([text, cta], { y: 14, opacity: 0, duration: 0.9, stagger: 0.08, ease: 'power2.out' }, 0.75)
    .from(media, { scale: 1.12, duration: 1.8, ease: 'power2.out' }, 0.25)
    .from(overlay, { opacity: 0, duration: 0.6, ease: 'power1.out' }, 1.3);
  // the frame opens from its bottom edge (desktop: clip var; mobile: plain clip-path)
  if (desktop.matches) tl.fromTo(frame, { '--reveal': 1 }, { '--reveal': 0, duration: 1.3, ease: 'expo.inOut' }, 0.15);
  else tl.fromTo(frame, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.3, ease: 'expo.inOut', clearProps: 'clipPath' }, 0.15);

  /* ---------- 3. Enter the Experience (desktop only) ------------------- */
  const copy = section.querySelector('[data-hero-copy]');
  const mm = gsap.matchMedia();
  mm.add('(min-width: 64em)', () => {
    // The header is always sticky: the hero is pinned right BELOW it, so the
    // film opens to every edge of the screen under the header, never over it.
    const headerH = () => (header ? header.offsetHeight : 0);
    const st = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: { trigger: section, start: () => 'top ' + headerH(), end: () => '+=' + Math.round(innerHeight * 0.7), pin: true, scrub: 0.6, anticipatePin: 1, invalidateOnRefresh: true },
    });
    st.to(copy, { xPercent: -14, opacity: 0, duration: 0.45, ease: 'power1.in' }, 0)
      .fromTo(frame, { '--open': 0 }, { '--open': 1, duration: 1, ease: 'power2.inOut' }, 0.05)
      .to(media, { scale: 1.03, duration: 1 }, 0.05);
    return () => { gsap.set([copy, ...media], { clearProps: 'transform,opacity' }); frame.style.removeProperty('--open'); };
  });
})();
