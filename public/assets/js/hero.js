/* ==========================================================================
   Soma Retreat Lab · hero.js — v3 Stage 01
   1. Brand film: muted autoplay (unless reduced motion), pause/play control,
      poster fallback when autoplay is blocked, pauses when off-screen.
   2. Hero entrance (GSAP, ~2s, overlapping).
   3. "The Expanding Frame": the cinematic frame opens from container width
      to full bleed during the first scroll (no pin, no layout shift).
   Loaded before main.js. Everything is optional: without JS or GSAP the hero
   is fully visible and the film shows its poster.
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
  let userPaused = reduce; // reduced motion: start paused, user may play
  const setState = playing => {
    toggle.setAttribute('aria-pressed', String(playing));
    label.textContent = playing ? 'Παύση' : 'Αναπαραγωγή';
    toggle.setAttribute('aria-label', playing ? 'Παύση βίντεο' : 'Αναπαραγωγή βίντεο');
  };
  const play = () => video.play().then(() => setState(true)).catch(() => setState(false)); // autoplay blocked → poster stays
  if (video && toggle) {
    setState(false);
    toggle.addEventListener('click', () => {
      if (video.paused) { userPaused = false; play(); } else { userPaused = true; video.pause(); setState(false); }
    });
    video.addEventListener('pause', () => setState(false));
    video.addEventListener('playing', () => setState(true));
    // only spend bandwidth / CPU while the frame is visible
    new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !userPaused) play();
      else if (!e.isIntersecting && !video.paused) video.pause();
    }, { threshold: 0.15 }).observe(video);
  }

  /* ---------- 2 + 3. Motion (GSAP) ------------------------------------- */
  const { gsap, ScrollTrigger } = window;
  if (!gsap || !ScrollTrigger || reduce) { document.documentElement.classList.remove('js-anim-pending'); return; }
  gsap.registerPlugin(ScrollTrigger);

  const header = document.querySelector('[data-header]');
  const eyebrow = section.querySelector('[data-hero="eyebrow"]');
  const lines = section.querySelectorAll('[data-hero="line"]');
  const aside = section.querySelector('[data-hero="aside"]');
  const media = frame.querySelectorAll('.hero-film__poster, .hero-film__video');
  const caption = section.querySelector('[data-film-overlay]');

  gsap.set([eyebrow, aside, ...lines], { opacity: 1 });
  document.documentElement.classList.remove('js-anim-pending');

  const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
  // clearProps hands the transform back to CSS so hide-on-scroll keeps working
  tl.from(header, { yPercent: -100, duration: 1, ease: 'power3.out', clearProps: 'transform' }, 0)
    .from(eyebrow, { y: 12, opacity: 0, duration: 0.8 }, 0.1)
    .from(lines[0], { yPercent: 108, duration: 1.15 }, 0.18)
    .from(lines[1], { yPercent: 108, duration: 1.15 }, 0.36)
    .from(aside, { y: 18, opacity: 0, duration: 0.9, ease: 'power2.out' }, 0.75)
    // the frame opens from its bottom edge, the picture settles inside it
    .fromTo(frame, { '--reveal': 1 }, { '--reveal': 0, duration: 1.4, ease: 'expo.inOut' }, 0.45)
    .from(media, { scale: 1.12, duration: 1.8, ease: 'power2.out' }, 0.5)
    .from(caption, { opacity: 0, duration: 0.6, ease: 'power1.out' }, 1.4);

  // The Expanding Frame: side insets → 0 while the copy drifts up (scrubbed, no pin)
  const copy = section.querySelector('.hero-v3__grid');
  // starts at scroll 0 and completes when the frame's top reaches the header
  const distance = () => Math.max(200, frame.getBoundingClientRect().top + scrollY - (header ? header.offsetHeight : 0));
  gsap.timeline({
    scrollTrigger: { trigger: section, start: 'top top', end: () => '+=' + distance(), scrub: 0.6, invalidateOnRefresh: true },
  })
    .fromTo(frame, { '--open': 0 }, { '--open': 1, ease: 'none' }, 0)
    .to(copy, { yPercent: -18, opacity: 0.35, ease: 'none' }, 0)
    .to(media, { scale: 1.04, ease: 'none' }, 0);
})();
