/* Direction-aware sticky sidebar using only the document scroll. */
(() => {
  'use strict';
  const init = () => {
    const sidebar = document.querySelector('#main > .academic-smart-sidebar');
    const main = document.getElementById('main');
    const masthead = document.querySelector('.masthead');
    if (!sidebar || !main || !sidebar.querySelector('.sidebar-news-panel')) return;
    const desktop = window.matchMedia('(min-width: 1200px)');
    const gap = 16;
    let offset = 0, frame = 0;
    function apply(next) {
      next = Math.max(0, next);
      if (Math.abs(next - offset) < 0.001) return;
      offset = next;
      sidebar.style.setProperty('--smart-sidebar-offset', `${offset}px`);
    }
    function update() {
      frame = 0;
      if (!desktop.matches || getComputedStyle(main).display !== 'grid') {
        apply(0);
        return;
      }
      const y = window.scrollY;
      const box = sidebar.getBoundingClientRect();
      const h = box.height;
      if (!h) return;
      const naturalTop = box.top + y - offset;
      const headerBottom = masthead ? Math.max(0, masthead.getBoundingClientRect().bottom) : 0;
      const topEdge = headerBottom + gap;
      const bottomEdge = Math.max(topEdge, window.innerHeight - gap);
      const mainBox = main.getBoundingClientRect();
      const limit = Math.max(0, mainBox.bottom + y - naturalTop - h);
      // The permissible offsets are bounded by both viewport edges. A tall
      // sidebar moves naturally between those edges when scroll direction changes.
      const upper = Math.min(limit, Math.max(0, y + topEdge - naturalTop));
      if (h <= bottomEdge - topEdge) {
        apply(upper);
      } else {
        const lower = Math.min(upper, Math.max(0, y + bottomEdge - naturalTop - h));
        apply(Math.min(upper, Math.max(lower, offset)));
      }
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    window.addEventListener('pageshow', schedule);
    if (desktop.addEventListener) desktop.addEventListener('change', schedule);
    else if (desktop.addListener) desktop.addListener(schedule);
    if (window.ResizeObserver) {
      const observer = new ResizeObserver(schedule);
      [sidebar, main, masthead].filter(Boolean).forEach(el => observer.observe(el));
    }
    if (document.fonts) document.fonts.ready.then(schedule);
    // Recalculate as lazy-loaded images acquire their final dimensions.
    sidebar.addEventListener('load', schedule, true);
    schedule();
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();
