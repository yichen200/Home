/* Progressive interactions; no dependencies, no replacement of existing navigation. */
(() => {
  'use strict';
  const main = document.getElementById('main');
  if (!main) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const topButton = document.createElement('button');
  topButton.id = 'academic-back-top';
  topButton.type = 'button';
  topButton.hidden = true;
  topButton.setAttribute('aria-label', 'Back to top');
  topButton.title = 'Back to top';
  topButton.innerHTML = '<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5m-6 6 6-6 6 6"/></svg>';
  document.body.append(topButton);
  let scrollFrame = 0;
  function updateTop() {
    scrollFrame = 0;
    const hide = window.scrollY < 600;
    if (hide && document.activeElement === topButton) {
      const brand = document.querySelector('.academic-nav-brand, #site-nav .visible-links a');
      if (brand) brand.focus({preventScroll:true});
      else topButton.blur();
    }
    topButton.hidden = hide;
  }
  function scheduleTop() { if (!scrollFrame) scrollFrame = requestAnimationFrame(updateTop); }
  window.addEventListener('scroll', scheduleTop, {passive:true});
  window.addEventListener('pageshow', scheduleTop);
  topButton.addEventListener('click', () => window.scrollTo({top:0, behavior:reduced.matches?'instant':'smooth'}));
  updateTop();
  if (typeof HTMLDialogElement === 'undefined' || typeof HTMLDialogElement.prototype.showModal !== 'function') return;
  const viewer = document.createElement('dialog');
  viewer.id = 'academic-image-viewer';
  viewer.setAttribute('aria-labelledby', 'academic-viewer-title');
  viewer.innerHTML = '<div class="academic-viewer-toolbar"><h2 class="academic-viewer-title" id="academic-viewer-title">Image preview</h2><button type="button" class="academic-viewer-close" aria-label="Close image preview">×</button></div><img class="academic-viewer-image" alt=""><a class="academic-viewer-original" target="_blank" rel="noopener noreferrer">Open original image ↗</a>';
  document.body.append(viewer);
  const title = viewer.querySelector('.academic-viewer-title');
  const image = viewer.querySelector('.academic-viewer-image');
  const closeButton = viewer.querySelector('.academic-viewer-close');
  const original = viewer.querySelector('.academic-viewer-original');
  let opener = null;
  function openImage(trigger, url, label) {
    if (!url || viewer.open) return;
    opener = trigger;
    title.textContent = label || 'Image preview';
    image.alt = label || 'Enlarged image';
    image.src = url;
    original.href = url;
    viewer.showModal();
    closeButton.focus();
  }
  closeButton.addEventListener('click', () => viewer.close());
  viewer.addEventListener('click', e => {
    if (e.target !== viewer) return;
    const r = viewer.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) viewer.close();
  });
  viewer.addEventListener('close', () => {
    image.removeAttribute('src');
    if (opener && opener.isConnected) opener.focus({preventScroll:true});
    opener = null;
  });
  const photoLinks = '.sidebar-news-photo, .research-demo-open';
  const projectImages = '.research-card .research-media img';
  main.querySelectorAll(projectImages).forEach(img => {
    if (img.closest('a,button')) return;
    img.setAttribute('data-academic-zoom', '');
    img.setAttribute('role', 'button');
    img.setAttribute('tabindex', '0');
    img.setAttribute('aria-label', 'Enlarge image: ' + (img.alt || 'Research project'));
    img.setAttribute('aria-haspopup', 'dialog');
  });
  main.querySelectorAll(photoLinks).forEach(a => a.setAttribute('aria-haspopup', 'dialog'));
  main.addEventListener('click', e => {
    if (e.defaultPrevented || e.button !== 0 || e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return;
    const link = e.target.closest(photoLinks);
    if (link) {
      const img = link.querySelector('img') || link.closest('.research-demo')?.querySelector('img');
      if (img && img.hidden) return;
      e.preventDefault();
      openImage(link, link.href, img?.alt || link.textContent.trim());
      return;
    }
    const img = e.target.closest('[data-academic-zoom]');
    if (img && !img.hidden) openImage(img, img.currentSrc || img.src, img.alt);
  });
  main.addEventListener('keydown', e => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const img = e.target.closest('[data-academic-zoom]');
    if (!img || img.hidden) return;
    e.preventDefault();
    openImage(img, img.currentSrc || img.src, img.alt);
  });
})();
