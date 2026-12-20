'use strict';

// Exercise the classroom handlers with a synthetic DOM and no files or network supplied by learners.
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const source = readFileSync(join(__dirname, '..', 'proposal', 'foundations.js'), 'utf8');

function assert(ok, message) {
  if (!ok) throw new Error(message);
}

function lab(moduleNumber) {
  const elements = new Map();
  function element() {
    return {
      children: [],
      isConnected: true,
      click() {},
      setAttribute() {},
      append(child) { this.children.push(child); },
      set textContent(value) { this.children = []; this.text = value; },
      get textContent() { return this.text; }
    };
  }
  function get(id) {
    if (!elements.has(id)) elements.set(id, element());
    return elements.get(id);
  }
  const window = {};
  const document = { getElementById: get, createElement: element };
  let exported;
  class MemoryFile {
    constructor(parts) { this.content = parts.join(''); this.size = this.content.length; }
    async text() { return this.content; }
  }
  const url = { createObjectURL(blob) { exported = blob; return 'memory'; } };
  new Function('window', 'document', 'Blob', 'URL', 'setTimeout', source)(
    window, document, MemoryFile, url, () => {}
  );
  window.ElectricalFoundations.mount(moduleNumber, 3);
  function submit(inputs, prediction) {
    inputs.forEach((value, i) => {
      get('exp-' + i).value = String(value);
      get('exp-' + i).valueAsNumber = value;
    });
    get('guess').valueAsNumber = prediction;
    get('exp-form').onsubmit({ preventDefault() {} });
    return get('exp-result').textContent;
  }
  return { get, submit, download() { get('exp-save').onclick(); return exported; } };
}

async function checkMeter() {
  const { get, submit, download } = lab(4);
  // Compute an independent decimal oracle directly from the specification.
  const decimal = value => Number(value.toFixed(5));
  for (let count = 0; count <= 2400; count++) {
    const v = count / 100;
    const limit = 0.005 * v + 0.02;
    const low = decimal(v - limit), high = decimal(v + limit);
    const comparison = low <= 10 / 3 && high >= 10 / 3 ? 'inside' : 'outside';
    const result = submit([v], low);
    for (const phrase of ['Lower bound in V = ' + low + ' ·', 'Limit ±' + decimal(limit) + ' V',
      'Upper bound ' + high + ' V', 'Reference 10/3 V ' + comparison, 'Absolute prediction error 0 V']) {
      assert(result.includes(phrase), v + ' V expected ' + phrase + ', got ' + result);
    }
    const diagram = get('exp-diagram').innerHTML;
    assert(diagram.includes('>' + low + ' V<') && diagram.includes('>' + high + ' V<'), 'Diagram at ' + v);
  }

  assert(submit([10.11], 10.0394).includes('Absolute prediction error 0.00005 V'), 'A near miss is meaningful');
  submit([10.11], 10.03945);
  get('exp-add').onclick();
  const trial = get('exp-trials').children[0].textContent;
  assert(trial.includes('Calculated 10.03945 V') && trial.includes('Upper bound 10.18055 V'), trial);
  const record = download();
  const saved = JSON.parse(await record.text());
  assert(saved.trials[0].result.value === 10.03945, 'Exported lower bound');
  const reopened = lab(4);
  await reopened.get('exp-file').onchange({ target: { files: [record] } });
  assert(reopened.get('exp-trials').children[0].textContent === trial, 'Recalculated trial after reopening');

  for (const invalid of [-0.01, 3.321, 24.01, NaN]) {
    assert(submit([invalid], 0) === 'Check your inputs.' && get('exp-add').disabled, 'Invalid input ' + invalid);
  }
  assert(lab(1).submit([6, 2], 3).includes(' = 3 ·'), 'M1 current');
  assert(lab(3).submit([6, 1, 2, 1], 9).includes(' = 9 ·'), 'M3 current');
  return 'EE101 meter passed 2,401 readings, diagram endpoints, trial export and reopen, near miss, invalid inputs and M1/M3 checks.';
}

module.exports = checkMeter;
if (require.main === module) checkMeter().then(console.log, error => { console.error(error); process.exitCode = 1; });
