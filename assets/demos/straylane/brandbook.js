const chapters = [...document.querySelectorAll('[data-title]')];
const contents = document.querySelector('#contents-chapters');
const dialog = document.querySelector('#index-dialog');
const indexToggle = document.querySelector('.mast-index');
const number = document.querySelector('#current-number');
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
const mast = document.querySelector('.mast');
const dialogLinks = contents.cloneNode(true);
dialogLinks.removeAttribute('id');
document.querySelector('#dialog-chapters').append(dialogLinks);

let activeChapter = -1;
let pendingFrame = false;

function updateChapter() {
  pendingFrame = false;
  const trackingLine = mast.offsetHeight + Math.min(innerHeight * .33, 250);
  let next = 0;
  chapters.forEach((chapter, index) => {
    if (chapter.getBoundingClientRect().top <= trackingLine) next = index;
  });
  if (scrollY > 0 && scrollY + innerHeight >= document.documentElement.scrollHeight - 2) next = chapters.length - 1;
  if (next === activeChapter) return;
  activeChapter = next;
  const step = String(next + 1).padStart(2, '0');
  number.textContent = step;
  mast.style.setProperty('--progress', (next + 1) / chapters.length);
  document.querySelector('.mast-current').setAttribute(
    'aria-label', 'Contents, chapter ' + step + ': ' + chapters[next].dataset.title
  );
  for (const list of [contents, dialogLinks]) {
    list.querySelector('[aria-current]')?.removeAttribute('aria-current');
    list.querySelector('a[href="#' + chapters[next].id + '"]')?.setAttribute('aria-current', 'location');
  }
}

function scheduleChapterUpdate() {
  if (pendingFrame) return;
  pendingFrame = true;
  requestAnimationFrame(updateChapter);
}

window.addEventListener('scroll', scheduleChapterUpdate, { passive: true });
window.addEventListener('resize', scheduleChapterUpdate);
window.addEventListener('pageshow', scheduleChapterUpdate);
updateChapter();

if (typeof dialog.showModal === 'function') {
  indexToggle.setAttribute('aria-haspopup', 'dialog');
  indexToggle.setAttribute('aria-expanded', 'false');
  indexToggle.addEventListener('click', event => {
    event.preventDefault();
    dialog.showModal();
    indexToggle.setAttribute('aria-expanded', 'true');
  });
  document.querySelector('#close-index').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    const jump = event.target.closest('a[href^="#"]');
    if (jump) {
      const chapter = document.getElementById(jump.hash.slice(1));
      revealChapter(chapter);
      dialog.close();
      requestAnimationFrame(() => chapter?.querySelector('h1, h2')?.focus({ preventScroll: true }));
    } else if (event.target === dialog) {
      dialog.close();
    }
  });
  dialog.addEventListener('close', () => {
    indexToggle.setAttribute('aria-expanded', 'false');
  });
}

function revealChapter(chapter) {
  if (!chapter?.classList.contains('pending')) return;
  chapter.classList.add('entered');
  chapter.classList.remove('pending');
}

const jumpTarget = location.hash.length > 1 ? location.hash.slice(1) : 'cover';
document.documentElement.classList.add('motion');
chapters.forEach(chapter => { chapter.querySelector('h1, h2').tabIndex = -1; });
if ('IntersectionObserver' in window && !reduceMotion.matches) {
  const reveal = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      revealChapter(entry.target);
      reveal.unobserve(entry.target);
    }
  }, { threshold: 0.01, rootMargin: '0px 0px -30px 0px' });

  for (const chapter of chapters.slice(1)) {
    const targets = chapter.querySelectorAll('h2, .lede, .images-three, .construction-board, .logo-grid, .graphic-grid, .end-mark');
    if (chapter.id === jumpTarget || chapter.getBoundingClientRect().top < innerHeight) continue;
    chapter.classList.add('pending');
    targets.forEach((target, index) => {
      target.dataset.reveal = '';
      target.style.setProperty('--delay', Math.min(index * 85, 255) + 'ms');
    });
    reveal.observe(chapter);
  }
}
window.addEventListener('hashchange', () => {
  revealChapter(document.getElementById(location.hash.slice(1)));
  scheduleChapterUpdate();
});

document.addEventListener('keydown', event => {
  if (dialog.open || !event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
  if (event.target.closest?.('input, textarea, select, [contenteditable]')) return;
  const direction = event.key === 'ArrowDown' ? 1 : event.key === 'ArrowUp' ? -1 : 0;
  const target = direction && chapters[activeChapter + direction];
  if (target) {
    event.preventDefault();
    location.hash = target.id;
  }
});

const board = document.querySelector('.construction-board');
const stageButtons = [...document.querySelectorAll('[data-stage]')];
const stageCaption = document.querySelector('#stage-caption');
const descriptions = {
  guides: 'Guides set the height, slant and sweep of the two letters.',
  outline: 'The outline separates the rising L from the returning stroke of the S.',
  final: 'The solid mark preserves the pressure and taper of the stroke.'
};
let stageTimers = [];
let constructionObserver;

function showStage(stage) {
  board.dataset.state = stage;
  stageButtons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.stage === stage)));
  stageCaption.textContent = descriptions[stage];
}

function stopReplay() {
  stageTimers.forEach(clearTimeout);
  stageTimers = [];
}

function replayConstruction() {
  constructionObserver?.disconnect();
  stopReplay();
  if (reduceMotion.matches) {
    const stages = Object.keys(descriptions);
    showStage(stages[(stages.indexOf(board.dataset.state) + 1) % stages.length]);
    return;
  }
  showStage('guides');
  stageTimers = [setTimeout(() => showStage('outline'), 780), setTimeout(() => showStage('final'), 1550)];
}

for (const button of stageButtons) {
  button.addEventListener('click', () => {
    constructionObserver?.disconnect();
    stopReplay();
    showStage(button.dataset.stage);
  });
}
document.querySelector('#replay-mark').addEventListener('click', replayConstruction);

if ('IntersectionObserver' in window && !reduceMotion.matches) {
  constructionObserver = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    constructionObserver.disconnect();
    replayConstruction();
  }, { threshold: .3 });
  constructionObserver.observe(board);
}

const copyStatus = document.querySelector('#copy-status');
for (const swatch of document.querySelectorAll('[data-color]')) {
  swatch.addEventListener('click', async () => {
    const hex = swatch.dataset.color;
    try {
      await navigator.clipboard.writeText(hex);
      copyStatus.textContent = hex + ' copied.';
    } catch {
      copyStatus.textContent = 'HEX code: ' + hex;
    }
  });
}

document.querySelector('#type-sample').addEventListener('input', event => {
  const sample = event.target.value.trim() || 'Aa';
  document.querySelectorAll('[data-specimen]').forEach(specimen => {
    specimen.textContent = sample;
    specimen.classList.toggle('sample-long', sample.length > 5);
  });
});

const demo = {
  shop: ['Shop', 'Streetwear', 'for movement.'],
  community: ['Community', 'Made for', 'the streets.'],
  events: ['Events', 'Meet at', 'the skate spot.'],
  about: ['About', 'Culture', 'on wheels.']
};
const demoButtons = [...document.querySelectorAll('[data-demo]')];
const demoScene = document.querySelector('.device-scene');
const demoTitle = document.querySelector('[data-demo-title]');
for (const button of demoButtons) {
  button.addEventListener('click', () => {
    const page = button.dataset.demo;
    if (page === demoScene.dataset.scene) return;
    const [label, firstLine, secondLine] = demo[page];
    demoScene.dataset.scene = page;
    document.querySelector('[data-demo-label]').textContent = label;
    demoTitle.replaceChildren(firstLine, document.createElement('br'), secondLine);
    demoButtons.forEach(item => item.setAttribute('aria-pressed', String(page === item.dataset.demo)));
    document.querySelector('#demo-status').textContent = label + ' shown in the desktop preview.';
    demoScene.classList.remove('is-switching');
    requestAnimationFrame(() => requestAnimationFrame(() => demoScene.classList.add('is-switching')));
  });
}
