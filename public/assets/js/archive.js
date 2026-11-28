/* Soma Retreat Lab · Retreat archive (/retreats/) · Stage 05 + 05.1 motion quality pass
   ---------------------------------------------------------------------------
   Why the Stage 05 motion felt abrupt (and what changed):
   1. Reveals were set by gsap.from() when the deferred script ran, i.e. after the first
      paint: content flashed visible, then snapped hidden, then animated. Now the initial
      states are applied before first paint by the inline guard (html.arc-pre, see
      archive-retreat.html + v3.css §20.9) and animated with gsap.to / fromTo.
   2. Archive entries used ScrollTrigger.batch + gsap.from on enter (same flash, every
      time). Now they are hidden once up-front and revealed with gsap.to.
   3. expo.out / expo.inOut curves (very fast start or very sharp middle) read as a
      snap. Now power3.out for type and fades, power2.inOut for the one media wipe.
   4. Several CSS transitions used var(--sl-ease), which only exists inside .soma-link,
      so the whole declaration was invalid and the hover was instant (fixed in v3.css:
      shared token --ease-soma).
   Reduced motion: no spatial motion, but calm opacity fades instead of nothing.
   No JS or no GSAP: everything is visible (the guard removes itself after 2.5s). */
(function () {
  'use strict';
  var page = document.querySelector('[data-archive]');
  if (!page) return;
  var root = document.documentElement;
  var reduce = matchMedia('(prefers-reduced-motion: reduce)');
  var gsap = window.gsap, ST = window.ScrollTrigger;
  var EASE = 'power3.out';
  window.__arcMotion = true;

  /* ---------- 1. Anchor navigation (header offset via scroll-margin / scroll-padding) */
  page.querySelectorAll('.arc-anchor').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var target = document.querySelector(a.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: reduce.matches ? 'auto' : 'smooth', block: 'start' });
      history.replaceState(history.state, '', location.pathname + location.search + a.getAttribute('href'));
      target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
    });
  });

  /* ---------- 2. The Editorial Travel Library: in-place pages + year filter -------- */
  var L = window.somaLibrary;
  var lib = page.querySelector('[data-arc-library]');
  var revealed = false; // after the first in-place change, entries are never re-revealed
  var busy = null;
  var entryTriggers = [];
  function stopEntryReveals() {
    if (revealed) return;
    revealed = true;
    entryTriggers.forEach(function (t) { t.kill(); });
    if (gsap) gsap.set(page.querySelectorAll('[data-past]'), { clearProps: 'opacity,visibility,transform' });
  }
  var swap = function (st, push) {
    if (!L) return;
    if (push) history.pushState({ arc: st }, '', L.url(st.page, st.year));
    var sec = L.sec, title = sec.querySelector('#arc-past-title');
    var top = sec.getBoundingClientRect().top;
    if (top < 0 || top > innerHeight * 0.6) sec.scrollIntoView({ behavior: reduce.matches ? 'auto' : 'smooth', block: 'start' });
    clearTimeout(busy);
    stopEntryReveals();
    lib.classList.add('is-leaving'); // CSS opacity 320ms (200ms with reduced motion)
    busy = setTimeout(function () {
      L.render(st);
      lib.classList.remove('is-leaving');
      if (gsap && !reduce.matches) {
        var shown = [].slice.call(lib.querySelectorAll('[data-past]:not([hidden])'));
        gsap.fromTo(shown, { y: 10 }, { y: 0, duration: 0.4, ease: EASE, stagger: 0.03, clearProps: 'transform' });
      }
      title.focus({ preventScroll: true });
      // The new page can be shorter, which aborts a smooth scroll in progress. Once the layout
      // is final (and ScrollTrigger has re-measured), glide to the section title if needed.
      requestAnimationFrame(function () {
        if (ST) ST.refresh();
        requestAnimationFrame(function () {
          var t2 = sec.getBoundingClientRect().top;
          if (t2 < 40 || t2 > innerHeight * 0.6) {
            var pad = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
            scrollTo({ top: scrollY + t2 - pad - 24, behavior: reduce.matches ? 'auto' : 'smooth' });
          }
        });
      });
    }, reduce.matches ? 200 : 320);
  };
  if (L) {
    L.sec.addEventListener('click', function (e) {
      var a = e.target.closest('.arc-pager a, .arc-years__link');
      if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button) return;
      e.preventDefault();
      var cur = L.state || L.read();
      var st = a.classList.contains('arc-years__link')
        ? { page: 1, year: a.getAttribute('data-filter-year') || '' } // a new year starts at page 1
        : { page: parseInt(a.getAttribute('data-page'), 10) || 1, year: cur.year };
      if (st.page === cur.page && st.year === cur.year) return;
      swap(st, true);
    });
    addEventListener('popstate', function () { swap(L.read(), false); });
    // an out-of-range page (e.g. /retreats/page/7/ served by the Netlify rewrite) is clamped by
    // render(); the address bar then shows the page that is actually on screen
    var asked = L.read();
    history.replaceState({ arc: L.state }, '', asked.page !== L.state.page ? L.url(L.state.page, L.state.year) + location.hash : location.href);
  }

  /* ---------- 3. Load and scroll reveals ----------------------------------------- */
  var release = function () { root.classList.remove('arc-pre'); };
  if (!gsap || !ST) { release(); return; }
  gsap.registerPlugin(ST);
  var q = function (s, c) { return [].slice.call((c || page).querySelectorAll(s)); };
  var intro = page.querySelector('[data-arc-intro]');
  var media = page.querySelector('[data-variant="featured"] [data-ticket-media]');
  var mm = gsap.matchMedia();

  mm.add('(prefers-reduced-motion: no-preference)', function () {
    // the states the CSS guard set before paint are taken over by GSAP, then the guard goes
    if (intro) {
      gsap.set(q('[data-line]', intro), { y: 0, yPercent: 110 }); // y: 0 drops the guard's translateY(110%) read as px
      gsap.set(q('[data-reveal-up]', intro), { autoAlpha: 0, y: 12 });
      gsap.set(q('.arc-intro__anchors', intro), { autoAlpha: 0 });
    }
    if (media) gsap.set(media, { clipPath: 'inset(100% 0% 0% 0%)' });
    release();

    if (intro) {
      var tl = gsap.timeline({ delay: 0.05, defaults: { ease: EASE } });
      var il = q('[data-line]', intro), iu = q('[data-reveal-up]', intro), ia = q('.arc-intro__anchors', intro);
      if (il.length) tl.to(il, { yPercent: 0, duration: 0.9, stagger: 0.09, clearProps: 'transform' });
      if (iu.length) tl.to(iu, { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.07, clearProps: 'transform' }, 0.2);
      if (ia.length) tl.to(ia, { autoAlpha: 1, duration: 0.7 }, 0.45);
    }
    if (media) {
      var img = media.querySelector('img');
      gsap.timeline({ scrollTrigger: { trigger: media, start: 'top 92%', once: true } })
        .to(media, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.05, ease: 'power2.inOut', clearProps: 'clipPath' })
        .fromTo(img, { scale: 1.06 }, { scale: 1, duration: 1.4, ease: EASE, clearProps: 'transform' }, 0);
      var parts = q('[data-variant="featured"] .arc-ticket__body > :not(svg)');
      if (parts.length) {
        gsap.set(parts, { autoAlpha: 0, y: 14 });
        gsap.to(parts, { autoAlpha: 1, y: 0, duration: 0.8, ease: EASE, stagger: 0.07, clearProps: 'transform',
          scrollTrigger: { trigger: parts[0], start: 'top 92%', once: true } });
      }
    }
    // section headings: masked lines + supporting copy, once
    q('.arc-up, .arc-now, .arc-empty, .arc-past, .arc-note').forEach(function (sec) {
      var lines = q('[data-line]', sec), ups = q('[data-reveal-up]', sec);
      if (!lines.length && !ups.length) return;
      if (lines.length) gsap.set(lines, { yPercent: 110 });
      if (ups.length) gsap.set(ups, { autoAlpha: 0, y: 12 });
      var t = gsap.timeline({ defaults: { ease: EASE }, scrollTrigger: { trigger: sec, start: 'top 82%', once: true } });
      if (lines.length) t.to(lines, { yPercent: 0, duration: 0.9, stagger: 0.09, clearProps: 'transform' });
      if (ups.length) t.to(ups, { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.07, clearProps: 'transform' }, 0.18);
    });
    // library entries: hidden once, revealed row by row (never replayed on page changes)
    var entries = q('[data-past]:not([hidden])');
    if (entries.length) {
      gsap.set(entries, { autoAlpha: 0, y: 22 });
      entryTriggers = ST.batch(entries, {
        start: 'top 94%', once: true,
        onEnter: function (els) { gsap.to(els, { autoAlpha: 1, y: 0, duration: 0.9, ease: EASE, stagger: 0.08, clearProps: 'transform' }); },
      });
    }
    // other upcoming retreats (second / index rows)
    var more = q('[data-variant="second"], [data-variant="index"]');
    if (more.length) {
      gsap.set(more, { autoAlpha: 0, y: 16 });
      ST.batch(more, { start: 'top 94%', once: true,
        onEnter: function (els) { gsap.to(els, { autoAlpha: 1, y: 0, duration: 0.85, ease: EASE, stagger: 0.08, clearProps: 'transform' }); } });
    }
  });

  mm.add('(prefers-reduced-motion: reduce)', function () {
    // accessible variant: opacity only, no movement, no clip, no zoom
    var fade = function (els, trigger, d) {
      if (!els.length) return;
      gsap.set(els, { autoAlpha: 0 });
      gsap.to(els, { autoAlpha: 1, duration: d || 0.6, ease: 'power1.out', stagger: 0.05,
        scrollTrigger: trigger ? { trigger: trigger, start: 'top 92%', once: true } : null });
    };
    if (intro) gsap.set(q('[data-line], [data-reveal-up], .arc-intro__anchors', intro), { autoAlpha: 0 });
    release();
    if (intro) fade(q('[data-line], [data-reveal-up], .arc-intro__anchors', intro), null, 0.7);
    if (media) fade([media], media, 0.8);
    q('.arc-up, .arc-now, .arc-empty, .arc-past, .arc-note').forEach(function (sec) {
      fade(q('[data-line], [data-reveal-up]', sec), sec, 0.6);
    });
    var entries = q('[data-past]:not([hidden])');
    if (entries.length) {
      gsap.set(entries, { autoAlpha: 0 });
      entryTriggers = ST.batch(entries, { start: 'top 96%', once: true,
        onEnter: function (els) { gsap.to(els, { autoAlpha: 1, duration: 0.6, ease: 'power1.out', stagger: 0.05 }); } });
    }
  });
})();
