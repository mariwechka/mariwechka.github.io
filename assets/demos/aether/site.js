
(() => {
  'use strict';

  const locale = document.documentElement.lang;
  const langs = ['en','ru','az'];
  const path = location.pathname;
  const siteRoot = document.body.dataset.siteRoot || '/';
  const preferenceKey = 'aether:language';
  const saveLanguage = value => {
    try { localStorage.setItem(preferenceKey, value); } catch {}
  };
  if (path === siteRoot || path === siteRoot + 'index.html') {
    let preference;
    try { preference = localStorage.getItem(preferenceKey); } catch {}
    if (langs.includes(preference) && preference !== 'en') {
      location.replace(siteRoot+preference+'/'+location.search+location.hash);
      return;
    }
  }
  if (document.body.dataset.page !== '404') saveLanguage(locale);

  const languageLinks = [...document.querySelectorAll('[data-language]')];
  const matchLanguageContext = () => {
    for (const anchor of languageLinks) {
      const href = new URL(anchor.href);
      href.search = location.search;
      href.hash = location.hash;
      anchor.href = href.href;
    }
  };
  matchLanguageContext();
  window.addEventListener('hashchange',matchLanguageContext);
  for (const anchor of languageLinks) {
    anchor.addEventListener('click', () => saveLanguage(anchor.dataset.language));
  }

  const menu = document.querySelector('.mobile-menu');
  menu.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || !menu.open) return;
    menu.open = false;
    menu.querySelector('summary').focus();
  });
  document.addEventListener('click', event => {
    if (menu.open && !menu.contains(event.target)) menu.open = false;
  });

  const changeQuery = edit => {
    const address = new URL(location.href);
    edit(address.searchParams);
    history.replaceState(null,'',address);
    matchLanguageContext();
  };

  const catalog = document.querySelector('[data-catalog]');
  if (catalog) {
    const filterButtons = [...catalog.querySelectorAll('[data-filter]')];
    const viewButtons = [...catalog.querySelectorAll('[data-view]')];
    const panels = [...catalog.querySelectorAll('[data-panel]')];
    const list = catalog.querySelector('.catalog-list');
    const wideList = matchMedia('(min-width: 1050px)');
    const preview = list.querySelector('.catalog-preview');
    const previewImage = preview.querySelector('img');
    const previewLabel = preview.querySelector('figcaption');
    const count = catalog.querySelector('[data-result]');
    const params = new URLSearchParams(location.search);
    const valid = (buttons,key,value) => buttons.some(button => button.dataset[key] === value);
    let filter = valid(filterButtons,'filter',params.get('category')) ? params.get('category') : 'all';
    let view = valid(viewButtons,'view',params.get('view')) ? params.get('view') : 'gallery';

    function renderPreview(row) {
      if (view !== 'list' || !wideList.matches || !row) return;
      const {previewImage: source, previewLabel: name} = row.dataset;
      if (previewLabel.textContent === name) return;
      previewImage.src = source;
      previewLabel.textContent = name;
      if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
        previewImage.getAnimations().forEach(animation => animation.cancel());
        previewImage.animate([{opacity:.5},{opacity:1}],{duration:240,easing:'ease-out'});
      }
    }
    list.addEventListener('pointerover', event => renderPreview(event.target.closest('[data-preview-image]')));
    list.addEventListener('focusin', event => renderPreview(event.target.closest('[data-preview-image]')));
    wideList.addEventListener('change', () => renderPreview(list.querySelector('tr[data-tags]:not([hidden])')));

    function renderCatalog() {
      for (const button of filterButtons) button.setAttribute('aria-pressed',button.dataset.filter === filter);
      for (const button of viewButtons) button.setAttribute('aria-pressed',button.dataset.view === view);
      for (const panel of panels) {
        panel.hidden = panel.dataset.panel !== view;
        const items = [...panel.querySelectorAll('[data-tags]')];
        for (const item of items) item.hidden = filter !== 'all' && !item.dataset.tags.split(' ').includes(filter);
        if (!panel.hidden) count.textContent = items.filter(item => !item.hidden).length+' / '+items.length;
      }
      renderPreview(list.querySelector('tr[data-tags]:not([hidden])'));
    }
    catalog.querySelector('.catalog-bar').hidden = false;
    renderCatalog();
    catalog.addEventListener('click', event => {
      const button = event.target.closest('[data-filter],[data-view]');
      if (!button) return;
      filter = button.dataset.filter || filter;
      view = button.dataset.view || view;
      renderCatalog();
      changeQuery(query => {
        if (filter === 'all') query.delete('category');
        else query.set('category',filter);
        if (view === 'gallery') query.delete('view');
        else query.set('view',view);
      });
    });
  }

  const stages = [...document.querySelectorAll('.process-steps details')];
  if (stages.length) {
    const stageState = new URLSearchParams(location.search).get('stages');
    if (stageState !== null) {
      const open = stageState.split(',');
      for (const stage of stages) stage.open = open.includes(stage.id);
    }
    for (const stage of stages) {
      stage.addEventListener('toggle', () => changeQuery(query => {
        const open = stages.filter(item => item.open).map(item => item.id).join(',');
        if (open === 'stage-1') query.delete('stages');
        else query.set('stages',open);
      }));
    }
  }

  const container = document.querySelector('[data-gallery]');
  if (container) {
    const dialog = container.querySelector('dialog');
    const links = [...container.querySelectorAll('[data-zoom]')];
    const photo = dialog.querySelector('img');
    const caption = dialog.querySelector('.lightbox-caption');
    const count = dialog.querySelector('output');
    const close = dialog.querySelector('[data-gallery-action=close]');
    let index = 0;
    let opener;
    let startX;
    function show(indexToShow) {
      index = (indexToShow + links.length) % links.length;
      photo.src = links[index].href;
      photo.alt = links[index].dataset.alt;
      caption.textContent = photo.alt;
      count.textContent = (index+1)+' / '+links.length;
    }
    for (const [position,anchor] of links.entries()) {
      anchor.addEventListener('click', event => {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        if (typeof dialog.showModal !== 'function') return;
        event.preventDefault();
        opener = anchor;
        show(position);
        dialog.showModal();
        close.focus();
      });
    }
    dialog.addEventListener('click', event => {
      const action = event.target.closest('[data-gallery-action]')?.dataset.galleryAction;
      if (action === 'close') dialog.close();
      if (action === 'previous') show(index-1);
      if (action === 'next') show(index+1);
    });
    dialog.addEventListener('keydown', event => {
      if (event.key === 'ArrowLeft') show(index-1);
      if (event.key === 'ArrowRight') show(index+1);
    });
    dialog.addEventListener('touchstart', event => { startX = event.changedTouches[0].clientX; }, {passive:true});
    dialog.addEventListener('touchend', event => {
      if (startX === undefined) return;
      const delta = event.changedTouches[0].clientX - startX;
      if (Math.abs(delta) > 48) show(index + (delta < 0 ? 1 : -1));
      startX = undefined;
    }, {passive:true});
    dialog.addEventListener('close', () => {
      photo.removeAttribute('src');
      opener?.focus({preventScroll:true});
    });
  }

  const form = document.querySelector('[data-enquiry]');
  if (form) {
    const messages = JSON.parse(form.dataset.messages);
    const fields = [...form.querySelectorAll('input, textarea, select')];
    const feedback = form.querySelector('[data-feedback]');
    const fileList = form.querySelector('[data-file-list]');
    const upload = form.elements.upload;
    const type = form.elements.type;
    const preset = new URLSearchParams(location.search).get('type');
    if ([...type.options].some(option => option.value === preset)) type.value = preset;
    form.noValidate = true;
    form.querySelector('[type=submit]').disabled = false;

    function issue(field) {
      const value = field.value.trim();
      if (field.required && !value) return 'required';
      if (field.name === 'email' && field.validity.typeMismatch) return 'errorEmail';
      if (field.name === 'phone' && value && (!/^[+()\d\s.-]+$/.test(value) || value.replace(/\D/g,'').length < 5)) return 'errorPhone';
      if (field.name === 'size' && (field.validity.badInput || field.validity.rangeUnderflow)) return 'errorArea';
      if (field === upload && (upload.files.length > 5 || [...upload.files].some(file => file.size > 10485760 || !/\.(pdf|jpe?g|png|webp)$/i.test(file.name)))) return 'errorUpload';
      return '';
    }
    function mark(field, key) {
      if (key) field.setAttribute('aria-invalid','true');
      else field.removeAttribute('aria-invalid');
      document.getElementById(field.id+'-error').textContent = key ? messages[key] : '';
    }
    form.addEventListener('submit',event => {
      event.preventDefault();
      let firstInvalid;
      for (const field of fields) {
        const key = issue(field);
        mark(field,key);
        if (key && !firstInvalid) firstInvalid = field;
      }
      feedback.classList.toggle('is-error',!!firstInvalid);
      feedback.textContent = firstInvalid ? messages.errorSummary : messages.success;
      (firstInvalid || feedback).focus();
    });
    form.addEventListener('input',event => {
      const field = event.target;
      feedback.textContent = '';
      if (fields.includes(field) && field.hasAttribute('aria-invalid')) mark(field,issue(field));
    });
    upload.addEventListener('change', () => {
      mark(upload,issue(upload));
      const names = [...upload.files].map(file => file.name);
      fileList.textContent = names.length ? messages.picked+' · '+names.join(', ') : '';
    });
    type.addEventListener('change', () => changeQuery(query => {
      if (type.value) query.set('type',type.value);
      else query.delete('type');
    }));
  }

  const clipboard = document.querySelector('[data-copy]');
  if (clipboard && navigator.clipboard) {
    clipboard.hidden = false;
    clipboard.addEventListener('click', async () => {
      const status = document.querySelector('[data-copy-status]');
      try {
        await navigator.clipboard.writeText(clipboard.dataset.copy);
        status.textContent = clipboard.dataset.done;
      } catch {
        status.textContent = clipboard.dataset.error;
      }
    });
  }
})();
