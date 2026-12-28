(() => {
  'use strict';

  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const timing = 'cubic-bezier(.2,.72,.21,1)';
  const exhibit = document.querySelector('[data-exhibition]');

  if (exhibit) {
    const controls = exhibit.querySelector('.exhibit-controls');
    const buttons = [...controls.querySelectorAll('button')];
    const frames = buttons.map(button => document.getElementById(button.getAttribute('aria-controls')));
    let active = 0;
    let pending = 0;

    async function show(index) {
      pending = index;
      if (index === active) return;
      const incoming = frames[index];
      const photo = incoming.querySelector('img');
      photo.loading = 'eager';
      await photo.decode().catch(() => {});
      if (pending !== index || active === index) return;
      frames[active].hidden = true;
      buttons[active].setAttribute('aria-pressed','false');
      incoming.hidden = false;
      buttons[index].setAttribute('aria-pressed','true');
      active = index;
      if (reduce.matches) return;
      incoming.querySelector('.exhibit-photo').animate([
        {clipPath:'inset(0 0 0 100%)'},
        {clipPath:'inset(0 0 0 0)'}
      ],{duration:670,easing:timing});
      incoming.querySelector('figcaption').animate([
        {opacity:0,transform:'translateY(5px)'},
        {opacity:1,transform:'translateY(0)'}
      ],{duration:420,easing:timing});
    }

    controls.hidden = false;
    if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
      for (const frame of frames) {
        const surface = frame.querySelector('.exhibit-photo');
        surface.addEventListener('pointermove', event => {
          if (reduce.matches) return;
          const bounds = surface.getBoundingClientRect();
          const x = (.5 - (event.clientX - bounds.left) / bounds.width) * 22;
          const y = (.5 - (event.clientY - bounds.top) / bounds.height) * 16;
          surface.style.setProperty('--camera-x',x.toFixed(1)+'px');
          surface.style.setProperty('--camera-y',y.toFixed(1)+'px');
        },{passive:true});
        surface.addEventListener('pointerleave', () => {
          surface.style.removeProperty('--camera-x');
          surface.style.removeProperty('--camera-y');
        });
      }
    }
    buttons.forEach((button,index) => {
      button.addEventListener('click', () => { void show(index); });
      button.addEventListener('keydown', event => {
        if (!['ArrowLeft','ArrowRight','Home','End'].includes(event.key)) return;
        event.preventDefault();
        const step = event.key === 'ArrowLeft' ? -1 : 1;
        let target = (index + step + buttons.length) % buttons.length;
        if (event.key === 'Home') target = 0;
        if (event.key === 'End') target = buttons.length - 1;
        buttons[target].focus();
        void show(target);
      });
    });
  }

  if (!reduce.matches && 'IntersectionObserver' in window) {
    const media = document.querySelectorAll('[data-reveal-media], .journal-thumb, .service-row .media, .article-detail');
    const headings = document.querySelectorAll('.section-title h2, .home-services h2, .philosophy h2, .invitation h2, .case-copy h2');
    const reveal = new IntersectionObserver(entries => {
      for (const {target,isIntersecting} of entries) {
        if (!isIntersecting) continue;
        reveal.unobserve(target);
        if (reduce.matches) continue;
        const image = target.classList.contains('media');
        const frames = image
          ? [{clipPath:'inset(0 0 10% 0)',opacity:.58},{clipPath:'inset(0 0 0 0)',opacity:1}]
          : [{opacity:.24,transform:'translateY(22px)'},{opacity:1,transform:'translateY(0)'}];
        target.animate(frames,{duration:image?700:620,easing:timing});
      }
    },{threshold:.16});
    [...media,...headings].forEach(element => reveal.observe(element));
  }

  const caseSection = document.querySelector('[data-case-image]');
  function projectImage(projectPath) {
    const candidates = [...document.querySelectorAll('[data-project-image]')];
    return candidates.find(element => {
      if (element.dataset.projectImage !== projectPath || element.closest('[hidden]')) return false;
      const rect = element.getBoundingClientRect();
      return rect.bottom > 0 && rect.top < innerHeight;
    });
  }
  function carryImage(transition, element) {
    if (!element) return;
    element.style.viewTransitionName = 'aether-project';
    const release = () => element.style.removeProperty('view-transition-name');
    transition.finished.then(release,release);
  }
  window.addEventListener('pageswap', event => {
    const transition = event.viewTransition;
    if (!transition) return;
    if (reduce.matches) { transition.skipTransition(); return; }
    const next = event.activation?.entry?.url;
    if (!next) return;
    const element = projectImage(new URL(next).pathname);
    const cover = caseSection?.querySelector('.zoomable');
    carryImage(transition,element || (cover?.getBoundingClientRect().bottom > 0 ? cover : null));
  });
  window.addEventListener('pagereveal', event => {
    const transition = event.viewTransition;
    if (!transition) return;
    if (reduce.matches) { transition.skipTransition(); return; }
    if (caseSection) {
      carryImage(transition,caseSection.querySelector('.zoomable'));
      return;
    }
    const previous = window.navigation?.activation?.from?.url;
    if (previous) carryImage(transition,projectImage(new URL(previous).pathname));
  });
})();
