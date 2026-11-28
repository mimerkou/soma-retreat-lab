/* Soma Retreat Lab · v3 Stage 05 · Retreat archive (/retreats/)
   Soma Motion Language only (DESIGN-SYSTEM §14): masked title lines (expo.out),
   calm fade-up of supporting copy (power2.out), one clip reveal for the featured
   photo (expo.inOut), entries fading in once. No pins, no parallax, no scrub.
   Reduced motion or no GSAP: nothing is hidden, nothing moves (fail-open).
   The Editorial Shift hover/focus is pure CSS (v3.css §20.6). */
(function () {
  'use strict';
  var page = document.querySelector('[data-archive]');
  if (!page) return;
  var reduce = matchMedia('(prefers-reduced-motion: reduce)');

  /* Smooth anchor navigation; the sticky header offset comes from scroll-margin-top. */
  page.querySelectorAll('.arc-anchor').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var target = document.querySelector(a.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: reduce.matches ? 'auto' : 'smooth', block: 'start' });
      history.replaceState(null, '', a.getAttribute('href'));
      // move focus for keyboard and screen-reader users without a second jump
      target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
    });
  });

  var start = function () {
    if (!window.gsap || !window.ScrollTrigger) return;
    var gsap = window.gsap;
    gsap.registerPlugin(window.ScrollTrigger);
    var mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', function () {
      // 1. Introduction: plays on load
      var intro = page.querySelector('[data-arc-intro]');
      if (intro) {
        // every list is checked first: parts can be removed by the date-state script (no empty GSAP targets)
        var tl = gsap.timeline({ delay: 0.1 });
        var il = intro.querySelectorAll('[data-line]'), iu = intro.querySelectorAll('[data-reveal-up]'), ia = intro.querySelectorAll('.arc-intro__anchors');
        if (il.length) tl.from(il, { yPercent: 120, duration: 1.2, ease: 'expo.out', stagger: 0.1 });
        if (iu.length) tl.from(iu, { opacity: 0, y: 14, duration: 0.9, ease: 'power2.out', stagger: 0.08, clearProps: 'transform,opacity' }, 0.25);
        if (ia.length) tl.from(ia, { opacity: 0, duration: 0.8, ease: 'power2.out', clearProps: 'opacity' }, 0.6);
      }
      // 2. Featured photo: one calm clip reveal from the bottom edge
      var media = page.querySelector('[data-variant="featured"] [data-ticket-media]');
      if (media) {
        gsap.timeline({ scrollTrigger: { trigger: media, start: 'top 88%', once: true } })
          .fromTo(media, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.3, ease: 'expo.inOut', clearProps: 'clipPath' })
          .from(media.querySelector('img'), { scale: 1.08, duration: 1.6, ease: 'expo.out', clearProps: 'transform' }, 0.1);
      }
      // 3. Section headings (upcoming label, empty state, archive, closing note)
      page.querySelectorAll('.arc-up, .arc-empty, .arc-past, .arc-note').forEach(function (sec) {
        var lines = sec.querySelectorAll('[data-line]');
        var ups = sec.querySelectorAll(':scope > [data-reveal-up], :scope > * > [data-reveal-up], :scope > * > * > [data-reveal-up]');
        if (!lines.length && !ups.length) return;
        var tl = gsap.timeline({ scrollTrigger: { trigger: sec, start: 'top 80%', once: true } });
        if (lines.length) tl.from(lines, { yPercent: 120, duration: 1.2, ease: 'expo.out', stagger: 0.1 });
        if (ups.length) tl.from(ups, { opacity: 0, y: 14, duration: 0.9, ease: 'power2.out', stagger: 0.08, clearProps: 'transform,opacity' }, 0.25);
      });
      // 4. Archive entries: one after the other, once
      if (page.querySelector('.arc-entry')) window.ScrollTrigger.batch('.arc-entry', {
        start: 'top 90%', once: true,
        onEnter: function (els) { gsap.from(els, { opacity: 0, y: 24, duration: 1, ease: 'power2.out', stagger: 0.1, clearProps: 'transform,opacity' }); },
      });
    });
  };
  start(); // deferred: runs after GSAP (script order), before DOMContentLoaded
})();
