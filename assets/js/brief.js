(() => {
  'use strict';
  const root = document.querySelector('[data-project-brief]');
  if (!root) return;
  const form = root.querySelector('#brief-form');
  const radios = [...form.querySelectorAll('[name="service"]')];
  const groups = [...form.querySelectorAll('[data-brief-group]')];
  const general = root.querySelector('[data-fields]');
  const hint = root.querySelector('[data-select-hint]');
  const result = root.querySelector('[data-brief-result]');
  const heading = root.querySelector('#brief-result-title');
  const output = root.querySelector('[data-brief-output]');
  const email = root.querySelector('[data-brief-email]');
  const status = root.querySelector('[data-brief-status]');
  let active;
  function invalidate() {
    result.hidden = true;
    output.value = '';
    email.removeAttribute('href');
    status.textContent = '';
  }
  function select(radio) {
    active = groups.find(group => group.dataset.briefGroup === radio.value);
    if (!active) return;
    for (const group of groups) {
      group.hidden = group.disabled = group !== active;
    }
    general.hidden = false;
    hint.hidden = true;
    invalidate();
  }
  const query = new URLSearchParams(location.search).get('service');
  const preset = radios.find(radio => radio.value === query || radio.checked);
  if (preset) {
    preset.checked = true;
    select(preset);
  }
  form.addEventListener('input', event => {
    event.target.setCustomValidity?.('');
    if (event.target.name === 'service') select(event.target);
    else if (!result.hidden) invalidate();
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!active || !form.reportValidity()) return;
    const first = active.querySelector('textarea[required]');
    if (!first.value.trim()) {
      first.setCustomValidity(root.dataset.answerError);
      first.reportValidity();
      return;
    }
    const lead = active.querySelector('legend').textContent.trim();
    const answers = [...form.querySelectorAll('textarea:not(:disabled), #project, #timing, #budget')]
      .map(field => [field.closest('label').firstElementChild.textContent.trim().replace(/\s*\*$/, ''), field.value.trim()])
      .filter(([,value]) => value);
    output.value = [lead, ...answers.map(([question,value]) => question + '\n' + value)].join('\n\n');
    const subject = root.querySelector('#brief-title').textContent.trim() + ': ' + lead;
    const address = 'mailto:' + root.dataset.email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(output.value);
    if (address.length > 1900) email.removeAttribute('href');
    else email.setAttribute('href', address);
    result.hidden = false;
    heading.focus();
  });
  root.querySelector('[data-brief-copy]').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(output.value);
      status.textContent = root.dataset.copyOk;
    } catch {
      output.focus();
      output.select();
      status.textContent = root.dataset.copyFail;
    }
  });
})();
