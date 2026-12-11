/* Optional, accessible site guide. No dependencies or analytics. */
(() => {
  'use strict';
  const script = document.currentScript;
  if (!script || !document.getElementById('main') || document.getElementById('yl-guide')) return;
  const desktop = matchMedia('(min-width: 900px) and (hover: hover) and (pointer: fine)');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const storageKey = 'yl-guide-welcome-v1';
  const read = (store,key) => { try { return window[store].getItem(key); } catch (_) { return null; } };
  const write = (store,key,value) => { try { window[store].setItem(key,value); } catch (_) {} };
  const links = [
    ['publications','Publications','Research papers and results','M4 5h7v15H4zM13 5h7v15h-7z'],
    ['research-project','Research Projects','Explore ongoing and completed work','M9 3h6M10 3v7L5 19a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2l-5-9V3M8 15h8'],
    ['phd-demos','Live Demos','See systems in action','M3 5h18v14H3zM10 9l5 3-5 3z'],
    ['internships','Internships','Research and industry experience','M3 7h18v13H3zM8 7V4h8v3M3 12h18'],
    ['news','Recent News','Talks, awards and activities','M4 4h16v16H4zM8 8h3v4H8zM14 8h3M14 12h3M8 16h9']
  ].filter(([id]) => document.getElementById(id));
  if (!links.length) return;
  const guide = document.createElement('div'); guide.id = 'yl-guide';
  const icon = path => `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${path}"/></svg>`;
  guide.innerHTML = `<button type="button" class="yl-guide-launch" aria-label="Explore my website" aria-controls="yl-guide-panel" aria-expanded="false"><img alt="" width="45" height="45"><span>Explore</span></button>
    <section id="yl-guide-panel" class="yl-guide-panel" aria-labelledby="yl-guide-title" hidden><div class="yl-guide-top"><span id="yl-guide-title">What to explore</span><button type="button" class="yl-guide-close" aria-label="Close website guide">×</button></div><img class="yl-guide-hero" alt="Cartoon Yichen welcomes you to explore her work." width="714" height="532"><nav class="yl-guide-options" aria-label="Website guide">${links.map(([id,name,desc,path])=>`<a href="#${id}" target="_self" data-guide-target="${id}">${icon(path)}<span><strong>${name}</strong><small>${desc}</small></span><svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="m4 2 4 4-4 4"/></svg></a>`).join('')}</nav><button type="button" class="yl-guide-later">Maybe later</button></section>
    <section class="yl-guide-hint" aria-label="Research demo suggestion" hidden><button type="button" class="yl-guide-close" aria-label="Dismiss demo suggestion">×</button><p>Want to see my systems in action?</p><button type="button" class="yl-guide-demo">View demos</button></section>`;
  guide.querySelector('.yl-guide-launch img').src = script.dataset.avatar;
  guide.querySelector('.yl-guide-hero').src = script.dataset.hero;
  document.body.append(guide);
  const launch=guide.querySelector('.yl-guide-launch'), panel=guide.querySelector('.yl-guide-panel'), hint=guide.querySelector('.yl-guide-hint');
  let autoBlocked = read('sessionStorage','yl-guide-dismissed') === '1';
  let hinted = read('sessionStorage','yl-guide-demo-seen') === '1';
  let welcomeTimer;
  function closeAll(dismiss=false,restoreFocus=false) {
    if (dismiss) { autoBlocked=true; write('sessionStorage','yl-guide-dismissed','1'); write('localStorage',storageKey,'1'); }
    clearTimeout(welcomeTimer); panel.hidden=true; hint.hidden=true; launch.setAttribute('aria-expanded','false');
    if (restoreFocus) launch.focus({preventScroll:true});
  }
  function openPanel() { clearTimeout(welcomeTimer); hint.hidden=true; panel.hidden=false; launch.setAttribute('aria-expanded','true'); write('localStorage',storageKey,'1'); }
  launch.addEventListener('click',()=>{ if (panel.hidden) openPanel(); else closeAll(true); });
  panel.querySelector('.yl-guide-close').addEventListener('click',()=>closeAll(true,true));
  panel.querySelector('.yl-guide-later').addEventListener('click',()=>closeAll(true,true));
  hint.querySelector('.yl-guide-close').addEventListener('click',()=>closeAll(true,true));
  document.addEventListener('keydown',e=>{ if (e.key==='Escape' && (!panel.hidden || !hint.hidden) && !document.querySelector('dialog[open]')) { closeAll(true,guide.contains(document.activeElement)); } });
  const headerHeight=()=>Math.max(0,document.querySelector('.masthead')?.getBoundingClientRect().bottom || 0);
  function go(id) {
    const anchor=document.getElementById(id); if (!anchor) return;
    closeAll(false); write('localStorage',storageKey,'1');
    const target=anchor.classList.contains('anchor')?(anchor.nextElementSibling || anchor):anchor;
    const move=()=>{
      const y=window.scrollY+target.getBoundingClientRect().top-headerHeight()-12;
      if (location.hash !== '#'+id) history.pushState(null,'','#'+id);
      window.scrollTo({top:Math.max(0,y),behavior:reduced.matches?'instant':'smooth'});
      if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex','-1');
      target.focus({preventScroll:true});
    };
    // Reset the direction-aware sidebar before jumping to its News section.
    if (id==='news' && window.scrollY>0 && anchor.closest('.academic-smart-sidebar')) {
      window.scrollTo({top:0,behavior:'instant'});
      requestAnimationFrame(()=>requestAnimationFrame(move));
    } else move();
  }
  guide.addEventListener('click',e=>{
    const a=e.target.closest('[data-guide-target]');
    if (!a || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || e.button!==0) return;
    e.preventDefault(); e.stopPropagation(); go(a.dataset.guideTarget);
  },true);
  hint.querySelector('.yl-guide-demo').addEventListener('click',()=>go('phd-demos'));
  if (desktop.matches && !autoBlocked && !read('localStorage',storageKey) && !location.hash) welcomeTimer=setTimeout(()=>{
    if (desktop.matches && !autoBlocked && window.scrollY<220 && !document.querySelector('dialog[open]') && document.visibilityState==='visible') openPanel();
  },4000);
  const project=document.getElementById('research-project');
  const demo=document.getElementById('phd-demos');
  let frame=0;
  function checkHint(){
    frame=0;
    if (!desktop.matches || autoBlocked || hinted || !panel.hidden || !hint.hidden || !project || !demo || document.querySelector('dialog[open]') || document.visibilityState!=='visible') return;
    if (project.getBoundingClientRect().top < innerHeight*.55 && demo.getBoundingClientRect().top > innerHeight && window.scrollY>200) {
      hinted=true; write('sessionStorage','yl-guide-demo-seen','1'); hint.hidden=false;
    }
  }
  function schedule(){ if (!frame) frame=requestAnimationFrame(checkHint); }
  window.addEventListener('scroll',schedule,{passive:true});
  desktop.addEventListener?.('change',()=>{ if (!desktop.matches) closeAll(false); });
})();
