'use strict';

// Simulate the classroom controls and files. No simulator, account or network required.
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const source = readFileSync(join(__dirname, '..', 'proposal', 'ee101.js'), 'utf8');
function check(ok, label) {
  if (!ok) throw new Error('Divider return — ' + label);
}
function classroom() {
  let exported, focused;
  const nodes = new Map();
  function node(id) {
    return {
      isConnected: true, children: [], value: '', style: {}, textContent: '',
      get valueAsNumber() { return this.value === '' ? NaN : Number(this.value); },
      checkValidity() { return Number.isFinite(this.valueAsNumber); },
      click() { if (!this.disabled) this.onclick?.(); },
      focus() { focused = id; },
      replaceChildren(...items) { this.children = items; },
      append(...items) { this.children.push(...items); },
      setAttribute() {},
      querySelector: () => node(),
      querySelectorAll: () => [node(), node()]
    };
  }
  const get = id => nodes.get(id);
  const window = { stories: [{ key: 'divider', scenes: [] }], confirm: () => true };
  const document = { getElementById: get, createElement: node };
  class MemoryFile {
    constructor(parts) { this.body = parts.join(''); this.size = this.body.length; }
    async text() { return this.body; }
  }
  const url = { createObjectURL(file) { exported = file; return 'memory'; } };
  new Function('window', 'document', 'Blob', 'URL', 'setTimeout', 'crypto', source)(
    window, document, MemoryFile, url, () => {}, { randomUUID: () => 'classroom' }
  );
  function visit(index) {
    nodes.forEach(item => { item.isConnected = false; });
    nodes.clear();
    const html = window.EE101.layout(index);
    for (const [, id, attrs] of html.matchAll(/ id="([^"]+)"([^>]*)>/g)) {
      const field = node(id);
      field.hidden = attrs.includes('hidden');
      field.disabled = attrs.includes('disabled');
      nodes.set(id, field);
    }
    window.EE101.mount(index);
  }
  function calculate(value) {
    get('prediction').value = String(value);
    get('bench-form').oninput();
    get('bench-form').onsubmit({ preventDefault() {} });
  }
  function download(id) {
    exported = null;
    get(id).click();
    return JSON.parse(exported.body);
  }
  function open(data, id = 'native-file') {
    return get(id).onchange({ target: { files: [new MemoryFile([JSON.stringify(data)])] } });
  }
  visit(2);
  return { get, calculate, download, open, visit, focus: () => focused };
}

async function verifyDividerReturn() {
  const { get, calculate, download, open, visit, focus } = classroom();
  const record = () => download('ee-download');
  calculate(3.33);
  const project = download('native-save');
  project.components.find(c => c.reference === 'R2').value = '4000 Ω';
  await open(project);
  check(Number(get('r2').value) === 2000 && get('prediction').value === '3.33', 'pending baseline lost');
  check(!get('import-choice').hidden && focus() === 'keep-and-load', 'decision is reachable');
  check(record().readings.length === 0, 'no automatic capture');
  get('cancel-load').click();
  check(get('import-choice').hidden && !get('capture').disabled && focus() === 'native-file', 'cancel');
  await open({ ...project, nets: [] });
  check(get('native-status').textContent.includes('Inputs unchanged') && !get('capture').disabled, 'invalid wiring');
  await open(project);
  get('keep-and-load').click();
  check(get('prediction').value === '' && get('native-save').disabled && get('capture').disabled, 'fresh calculation required');
  check(Number(get('r2').value) === 4000 && focus() === 'prediction', 'changed resistance');
  calculate(4);
  get('capture').click();
  const evidence = record();
  const [first, second] = evidence.readings;
  check(evidence.readings.length === 2 && first.prediction === 3.33 && first.values[2] === 2000 &&
    Math.abs(first.result.volts - 10 / 3) < 1e-12 && second.result.volts === 4, 'both results in order');
  await open(project);
  check(get('import-choice').hidden && record().readings.length === 2, 'already recorded path');
  visit(3);
  get('ee-clear').click();
  await open(evidence, 'ee-file');
  const checks = get('checklist').children;
  check(checks.length === 5 && checks[0].textContent === 'Included · 5 V with 1 kΩ and 2 kΩ' &&
    checks[1].textContent === 'Included · 5 V with 1 kΩ and 4 kΩ', 'reopened evidence');

  visit(2);
  calculate(3);
  await open(project);
  get('skip-and-load').click();
  check(record().readings.length === 2 && Number(get('r2').value) === 4000, 'explicit discard');
  await open({ ...evidence, readings: Array(12).fill(first) }, 'ee-file');
  calculate(3.33);
  await open(project);
  get('keep-and-load').click();
  check(record().readings.length === 12 && !get('import-choice').hidden &&
    Number(get('r2').value) === 2000 && !get('capture').disabled, 'full record preserves baseline');
  get('readings').children[0].children[1].click();
  get('keep-and-load').click();
  check(record().readings.length === 12 && Number(get('r2').value) === 4000, 'retry after removing a trial');

  get('ee-clear').click();
  calculate(3.33);
  await open(project);
  get('capture').click();
  check(record().readings.length === 1 && get('import-choice').hidden &&
    Number(get('r2').value) === 2000, 'manual capture closes choice without replacing inputs');
  const pending = open(project);
  get('r2').value = '3500';
  get('bench-form').oninput();
  await pending;
  check(get('r2').value === '3500' && get('import-choice').hidden, 'late file read overwrote edit');
  return 'EE101 divider return passed keep, cancel, discard, full record, invalid wiring, late edit and evidence reopen.';
}

module.exports = verifyDividerReturn;
if (require.main === module) verifyDividerReturn().then(console.log, error => { console.error(error); process.exitCode = 1; });
