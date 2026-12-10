/* Native DOM adaptation of the supplied MagneticButton animation. */
(function () {
  'use strict';
  const el = document.querySelector('#site-nav .magnetic-menu-button');
  const menu = document.getElementById('site-nav-overflow');
  if (!el || !menu) return;

  const strength = 0.25;
  const range = 48;
  const AXES = ['x', 'y'];
  const FOLLOW = 14;
  const STIFFNESS = 220;
  const DAMPING = 16;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  const at = { x: 0, y: 0 };
  const speed = { x: 0, y: 0 };
  const target = { x: 0, y: 0 };
  let pulled = false;
  let frame = 0;
  let last = 0;

  function reset() {
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    pulled = false;
    for (const axis of AXES) {
      at[axis] = speed[axis] = target[axis] = 0;
      el.style.removeProperty('--ul-mag-' + axis);
    }
  }
  function tick(now) {
    const dt = Math.min(Math.max((now - last) / 1000, 0.001), 1 / 30);
    last = now;
    let moving = false;
    for (const axis of AXES) {
      const goal = pulled ? target[axis] : 0;
      if (pulled) {
        const next = at[axis] + (goal - at[axis]) * (1 - Math.exp(-FOLLOW * dt));
        speed[axis] = (next - at[axis]) / dt;
        at[axis] = next;
      } else {
        speed[axis] += (-STIFFNESS * at[axis] - DAMPING * speed[axis]) * dt;
        at[axis] += speed[axis] * dt;
      }
      if (Math.abs(goal - at[axis]) > 0.05 || Math.abs(speed[axis]) > 2) moving = true;
      else { at[axis] = goal; speed[axis] = 0; }
      el.style.setProperty('--ul-mag-' + axis, at[axis].toFixed(2) + 'px');
    }
    frame = moving ? requestAnimationFrame(tick) : 0;
  }
  function wake() {
    if (frame) return;
    last = performance.now();
    frame = requestAnimationFrame(tick);
  }
  function release() {
    if (!pulled) return;
    pulled = false;
    wake();
  }
  function onMove(event) {
    if (reduce.matches || el.disabled || !el.offsetWidth || !el.offsetHeight) return reset();
    if (event.pointerType !== 'mouse') return reset();
    const rect = el.getBoundingClientRect();
    const k = rect.width / el.offsetWidth || 1;
    const dx = (event.clientX - rect.left - rect.width / 2) / k + at.x;
    const dy = (event.clientY - rect.top - rect.height / 2) / k + at.y;
    if (Math.abs(dx) > el.offsetWidth / 2 + range || Math.abs(dy) > el.offsetHeight / 2 + range) return release();
    pulled = true;
    target.x = dx * strength;
    target.y = dy * strength;
    wake();
  }
  window.addEventListener('pointermove', onMove, { passive: true });
  window.addEventListener('blur', release);
  document.documentElement.addEventListener('pointerleave', release);
  if (reduce.addEventListener) reduce.addEventListener('change', reset);
  else if (reduce.addListener) reduce.addListener(reset);

  // Greedy Navigation remains responsible for moving links and toggling the menu.
  // Reflect its actual state for keyboard users and the two-line icon.
  function syncMenu() {
    const hidden = el.classList.contains('hidden');
    const open = !hidden && !menu.classList.contains('hidden');
    el.setAttribute('aria-expanded', String(open));
    el.classList.toggle('close', open);
    if (hidden) reset();
  }
  const observer = new MutationObserver(syncMenu);
  observer.observe(el, { attributes: true, attributeFilter: ['class'] });
  observer.observe(menu, { attributes: true, attributeFilter: ['class'] });
  // The original resize handler restores only one hidden link per event.
  // Let it finish restoring any additional links after a large resize.
  function settleNavigation() {
    if (typeof window.updateNav !== 'function') return;
    let remaining = menu.children.length;
    for (let i = 0; i < remaining + 1; i++) {
      const before = menu.children.length;
      if (!before) break;
      window.updateNav();
      if (menu.children.length >= before) break;
    }
  }
  window.addEventListener('resize', settleNavigation);
  settleNavigation();
  syncMenu();
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && el.getAttribute('aria-expanded') === 'true') {
      el.click();
      el.focus();
    }
  });
})();
