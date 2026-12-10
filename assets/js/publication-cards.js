/* Native details/summary with progressive animation; no React dependency. */
(() => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  document.querySelectorAll('.pub-list .pub-disclosure').forEach(details => {
    const summary = details.querySelector('summary');
    const panel = details.querySelector('.pub-reveal');
    if (!summary || !panel || typeof panel.animate !== 'function') return;
    let animation = null;
    let desired = details.open;
    const reset = () => { panel.style.removeProperty('height'); panel.style.removeProperty('overflow'); panel.style.removeProperty('opacity'); };
    summary.addEventListener('click', event => {
      if (reduced.matches) {
        if (animation) { animation.cancel(); animation = null; }
        reset();
        // Complete any pending close before allowing the native toggle.
        details.open = desired;
        desired = !details.open;
        return;
      }
      event.preventDefault();
      const from = details.open ? panel.getBoundingClientRect().height : 0;
      const opacity = details.open ? Number(getComputedStyle(panel).opacity) : 0;
      if (animation) { animation.cancel(); animation = null; }
      reset();
      desired = !desired;
      if (desired) details.open = true;
      const to = desired ? panel.getBoundingClientRect().height : 0;
      panel.style.overflow = 'hidden';
      const current = panel.animate([
        { height: `${from}px`, opacity },
        { height: `${to}px`, opacity: desired ? 1 : 0 }
      ], { duration: 300, easing: 'cubic-bezier(.22, 1, .36, 1)', fill: 'both' });
      animation = current;
      current.onfinish = () => {
        if (animation !== current) return;
        if (!desired) details.open = false;
        current.cancel(); animation = null; reset();
      };
    });
    details.addEventListener('toggle', () => { if (!animation) desired = details.open; });
  });
})();
