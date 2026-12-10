/* DOM adaptation of the supplied FloatingButtonGroup: two independent spring edges. */
(function () {
  'use strict';
  const nav = document.querySelector('#site-nav.floating-nav');
  if (!nav) return;
  const visible = nav.querySelector('.visible-links');
  const overflow = nav.querySelector('.hidden-links');
  const menu = nav.querySelector('.magnetic-menu-button');
  const blob = nav.querySelector('.floating-nav-highlight');
  const links = Array.from(nav.querySelectorAll('a[href]'));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const fast = { stiffness: 520, damping: 34 };
  const slow = { stiffness: 240, damping: 28 };
  const edge = () => ({ x: 0, v: 0, goal: 0, config: fast });
  const left = edge(), right = edge();
  let placed = false, frame = 0, last = 0, hover = null, focus = null;
  let active = links[0], currentLit = null, scrollFrame = 0, scrollLock = 0;
  const urlOf = a => new URL(a.href, location.href);
  const sectionOf = a => urlOf(a).hash.slice(1);
  const isLocal = a => { const u = urlOf(a); return u.origin === location.origin && u.pathname === location.pathname; };
  const targetOf = a => document.getElementById(sectionOf(a));
  const headingOf = a => { const target = targetOf(a); return target && (target.nextElementSibling || target); };
  const header = () => nav.closest('.masthead') || nav;
  function paint() {
    blob.style.transform = 'translateX(' + left.x.toFixed(2) + 'px)';
    blob.style.width = Math.max(0, right.x - left.x).toFixed(2) + 'px';
  }
  function jump(l, r) {
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    left.x = left.goal = l; right.x = right.goal = r; left.v = right.v = 0;
    paint();
  }
  function tick(now) {
    let dt = Math.min(Math.max((now - last) / 1000, .001), .05);
    last = now;
    // Small integration steps keep the stiffer spring stable on slower displays.
    while (dt > 0) {
      const h = Math.min(dt, 1 / 120); dt -= h;
      for (const e of [left, right]) {
        e.v += (e.config.stiffness * (e.goal - e.x) - e.config.damping * e.v) * h;
        e.x += e.v * h;
      }
    }
    let moving = false;
    for (const e of [left, right]) {
      if (Math.abs(e.goal - e.x) > .05 || Math.abs(e.v) > .5) moving = true;
      else { e.x = e.goal; e.v = 0; }
    }
    paint();
    frame = moving ? requestAnimationFrame(tick) : 0;
  }
  function wake() { if (!frame) { last = performance.now(); frame = requestAnimationFrame(tick); } }
  function isVisible(a) { return a && visible.contains(a) && a.getClientRects().length; }
  function updateHighlight(immediate) {
    const lit = [hover, focus, active].find(isVisible);
    if (!lit) {
      blob.classList.remove('is-visible'); placed = false; currentLit = null;
      if (frame) cancelAnimationFrame(frame); frame = 0; return;
    }
    const b = lit.getBoundingClientRect(), n = nav.getBoundingClientRect();
    const l = b.left - n.left - nav.clientLeft, r = l + b.width;
    blob.style.top = (b.top - n.top - nav.clientTop) + 'px';
    blob.style.height = b.height + 'px';
    blob.classList.add('is-visible');
    if (!placed || immediate || reduce.matches) { jump(l, r); placed = true; }
    else if (currentLit !== lit || Math.abs(left.goal - l) > .1 || Math.abs(right.goal - r) > .1) {
      const forward = l > left.goal;
      left.config = forward ? slow : fast; right.config = forward ? fast : slow;
      left.goal = l; right.goal = r; wake();
    }
    currentLit = lit;
  }
  function choose(a, press) {
    active = a;
    links.forEach(link => { if (link === a) link.setAttribute('aria-current', 'location'); else link.removeAttribute('aria-current'); });
    updateHighlight(false);
    if (press && isVisible(a) && !reduce.matches && blob.animate) blob.animate({ scale: [1, .94, 1.02, 1] }, { duration: 420, easing: 'cubic-bezier(.22,1,.36,1)' });
  }
  for (const a of links) {
    a.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse' && isVisible(a)) { hover = a; updateHighlight(false); } });
    a.addEventListener('focus', () => { focus = a.matches(':focus-visible') ? a : null; updateHighlight(false); });
    a.addEventListener('blur', () => { if (focus === a) focus = null; updateHighlight(false); });
  }
  visible.addEventListener('pointerleave', () => { hover = null; updateHighlight(false); });
  nav.addEventListener('pointerleave', () => { hover = null; updateHighlight(false); });
  window.addEventListener('blur', () => { hover = null; updateHighlight(false); });
  function scrollToLink(a) {
    const heading = headingOf(a);
    const y = heading ? window.scrollY + heading.getBoundingClientRect().top - header().getBoundingClientRect().height - 12 : 0;
    window.scrollTo({ top: Math.max(0, y), behavior: reduce.matches ? 'instant' : 'smooth' });
  }
  // Capture same-page links before the theme's global jQuery smoothScroll handler.
  nav.addEventListener('click', e => {
    const a = e.target.closest('a');
    if (!a || !links.includes(a) || !isLocal(a) || e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    if (sectionOf(a) !== 'top' && !targetOf(a)) return;
    e.preventDefault(); e.stopPropagation();
    const wasOverflow = overflow.contains(a);
    hover = null; choose(a, true);
    if (wasOverflow && !overflow.classList.contains('hidden')) { menu.click(); menu.focus(); }
    if (location.hash !== urlOf(a).hash) history.pushState(null, '', urlOf(a).hash);
    scrollLock = performance.now() + 1000;
    scrollToLink(a);
  }, true);
  function syncFromScroll() {
    scrollFrame = 0;
    if (performance.now() < scrollLock || !isLocal(links[0])) return;
    const line = header().getBoundingClientRect().bottom + 30;
    let next = links[0];
    if (window.scrollY > 8) {
      for (const a of links) { const h = headingOf(a); if (h && h.getBoundingClientRect().top <= line) next = a; }
      if (window.scrollY + innerHeight >= document.documentElement.scrollHeight - 3) next = links.filter(a => targetOf(a)).pop() || next;
    }
    if (next !== active) choose(next, false);
  }
  function queueScroll() { if (!scrollFrame) scrollFrame = requestAnimationFrame(syncFromScroll); }
  window.addEventListener('scroll', queueScroll, { passive: true });
  window.addEventListener('wheel', () => { scrollLock = 0; }, { passive: true });
  window.addEventListener('touchstart', () => { scrollLock = 0; }, { passive: true });
  function syncHash() {
    const a = links.find(link => isLocal(link) && urlOf(link).hash === location.hash);
    scrollLock = 0;
    if (a) { choose(a, false); scrollLock = performance.now() + 600; }
    else queueScroll();
  }
  window.addEventListener('hashchange', syncHash);
  window.addEventListener('popstate', syncHash);
  function layout() { if (!isVisible(hover)) hover = null; if (!isVisible(focus)) focus = null; updateHighlight(true); }
  new MutationObserver(layout).observe(visible, { childList: true });
  if (typeof ResizeObserver === 'function') new ResizeObserver(layout).observe(visible);
  window.addEventListener('resize', layout);
  if (document.fonts) document.fonts.ready.then(layout);
  if (reduce.addEventListener) reduce.addEventListener('change', layout);
  choose(links.find(a => isLocal(a) && urlOf(a).hash === location.hash) || links[0], false);
  layout();
  if (!location.hash) queueScroll();
})();
