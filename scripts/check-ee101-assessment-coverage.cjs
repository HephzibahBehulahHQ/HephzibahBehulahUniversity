'use strict';
// node scripts/check-ee101-assessment-coverage.cjs
// Offline source-level test. Reads only the catalogue and two lesson scripts.
// No browser, accounts, API, persistent storage, files written or real records.
// Native browser validation and rendering remain the remit of check-course.cjs
// and check-assignment.cjs. This cannot certify enrolment, marking or privacy.
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const vm = require('node:vm');

function check(ok, message) {
  if (!ok) throw new Error(message);
}

// Answer TEXT independently checked against the four worked cases.
// This avoids deriving expected scores from the app's own option indices.
const expected = [
  ['2 mA', 'The voltage across the single resistor', 'Equal current'],
  ['8 V', '24 mW', '6 V'],
  ['1 mA', '4.5 mA', 'The total falls to 3 mA'],
  ['0.04 V', '4.03 V', 'The displayed readings agree']
];
const submit = { preventDefault() {} };
const read = file => readFileSync(join(__dirname, '..', file), 'utf8');

function fixture(script) {
  let active;
  const downloads = [];
  let confirmations = 0;
  const document = {
    addEventListener() {},
    querySelector(selector) {
      check(active && selector === active.selector, 'Unexpected form ' + selector);
      return active;
    },
    createElement(tag) {
      check(tag === 'a', 'Unexpected element ' + tag);
      return { click() { downloads.push({ name: this.download, text: this.href }); } };
    }
  };
  const globals = {
    document, window: {},
    Blob: class { constructor(parts) { this.text = parts.join(''); } },
    URL: { createObjectURL(blob) { return blob.text; }, revokeObjectURL() {} },
    setTimeout(fn) { fn(); },
    confirm() { confirmations++; return false; }
  };
  vm.runInNewContext(read('proposal/' + script), globals, { filename: script, timeout: 3000 });
  return { app: globals.window, downloads, confirmations: () => confirmations, use(form) { active = form; } };
}

function openModule(env, course, i) {
  const app = env.app.ModuleStudy;
  const html = app.assessment(course, i);
  const title = course.modules[i].id;
  check(html.includes('no academic credit'), title + ' practice disclosure');
  const sections = [...html.matchAll(/<fieldset\b[^>]*>([\s\S]*?)<\/fieldset>/g)];
  check(sections.length === 3, title + ' question count');
  const fields = sections.map(([, body], j) => {
    const labels = [...body.matchAll(/<label><input ([^>]+)>\s*([^<]+)<\/label>/g)];
    check(labels.length === 3, title + ' choice count');
    const choices = labels.map(([, attrs, label], k) => {
      check(attrs.includes('name="q' + j + '"') && attrs.includes('value="' + k + '"') &&
        attrs.includes('required'), title + ' required group ' + j);
      return { checked: attrs.includes('checked'), label: label.trim() };
    });
    check(choices.filter(x => x.label === expected[i][j]).length === 1,
      title + ' answer missing or ambiguous ' + j);
    return {
      name: 'q' + j, choices,
      prompt: body.match(/<legend>\d+\. ([^<]+)<\/legend>/)[1],
      value: String(choices.findIndex(x => x.checked)),
      feedback: {}
    };
  });
  const textarea = html.match(/<textarea id="simulation-limits"([^>]*)><\/textarea>/);
  check(Boolean(textarea) === (i === 0), title + ' reflection scope');
  let reflection;
  if (textarea) {
    const prompt = html.match(/<label for="simulation-limits">([^<]+)<\/label>/)?.[1];
    const model = html.match(/<summary>Compare with one model response<\/summary><p>([^<]+)<\/p>/)?.[1];
    check(!textarea[1].includes('required') && html.includes('Simulation limits · Optional, ungraded') &&
      prompt?.includes('3 mA') && prompt.includes('physical equipment') &&
      model?.startsWith('No.') && model.includes('temperature'), 'M1 optional limits and worked response');
    reflection = { name: '', value: '', prompt, model };
  }
  const review = { hidden: true };
  const corrections = fields.map((f,j) => {
    check(html.includes('id="correction-row-'+j+'" hidden') &&
      html.includes('for="correction-'+j+'"') && html.includes('aria-describedby="correction-pair-'+j+'"') &&
      !html.match(new RegExp('<textarea [^>]+id="correction-'+j+'"[^>]*>'))[0].includes('required'),
      title + ' optional labelled correction ' + j);
    return { row: {hidden:true}, pair: {}, field: {name:'', value:''} };
  });
  const button = { disabled: true };
  const score = { focus() { this.focused = true; } };
  const form = {
    selector: '#module-check',
    elements: { namedItem(name) { return fields.find(f => f.name === name); } },
    querySelector(s) {
      if (s === '#quiz-review') return review;
      const match = s.match(/^#correction-(?:(pair|row)-)?([0-2])$/);
      if (match) return corrections[match[2]][match[1] || 'field'];
      if (s === '#module-score') return score;
      if (s === '#report-module') return button;
      if (s === '#simulation-limits') return reflection;
      return fields[Number(s.match(/^\[data-result="(\d)"\]$/)[1])].feedback;
    }
  };
  env.use(form);
  app.mount(i);
  return { fields, score, button, form, reflection, review, corrections };
}

function checkAssessments(course) {
  const env = fixture('module-study.js');
  const snapshots = [];
  const explanation = 'The model fixes temperature.\nA simulated 3 mA < 4 mA does not establish safety.';
  let reports = 0;
  for (const [i, mod] of course.modules.entries()) {
    const { fields, score, button, form, reflection, review, corrections } = openModule(env, course, i);
    check(mod.id === 'EE101-M' + (i + 1) && mod.lessons.length === 4, 'Catalogue order');
    check(fields.every(f => f.value === '-1') && !score.textContent && button.disabled,
      mod.id + ' should start independently');
    const history = [];
    const pairs = [];
    const firstWrong = [];
    const histogram = [0, 0, 0, 0];
    for (let trial = 0; trial < 27; trial++) {
      const prefix = mod.id + ' combination ' + trial;
      const selections = fields.map((f, j) => {
        const k = Math.floor(trial / (3 ** j)) % 3;
        if (f.value !== String(k)) {
          f.value = String(k);
          form.onchange({ target: f });
          check(button.disabled && review.hidden && !score.textContent && fields.every(x => !x.feedback.textContent),
            prefix + ' stale score, report or explanation');
        }
        return f.choices[k].label;
      });
      score.focused = false;
      form.onsubmit(submit);
      const points = selections.filter((v, j) => v === expected[i][j]).length;
      histogram[points]++;
      check(score.focused && score.textContent.startsWith(points + ' of 3 correct.') &&
        !button.disabled, prefix + ' score, focus or feedback availability');
      const report = ['EE101 · Module ' + (i + 1) + ' · Independent practice', score.textContent];
      fields.forEach((f, j) => {
        const correct = expected[i][j];
        const lead = (selections[j] === correct ? 'Correct. ' : 'Review this answer. ') + correct + '. ';
        const rendered = f.feedback.textContent;
        check(rendered.startsWith(lead) && rendered.slice(lead.length).trim().length > 0,
          prefix + ' explanation ' + j);
        report.push([f.prompt, 'Your answer · ' + selections[j], 'Correct answer · ' + correct,
          rendered.slice(lead.length)].join('\n'));
      });
      if (reflection) {
        const before = score.textContent;
        reflection.value = trial % 2 ? '' : explanation;
        reflection.oninput();
        form.onchange({ target: reflection });
        check(score.textContent === before && !button.disabled, prefix + ' ungraded edit changed score');
        report.push('Simulation limits · Optional, ungraded', reflection.prompt,
          'Your explanation · ' + (reflection.value || 'No response provided.'),
          'Model response · ' + reflection.model);
      }
      history.push('Attempt '+(trial+1)+' · '+selections.join(' | '));
      report.push('Checked attempts · Questions 1, 2 and 3', ...history);
      corrections.forEach(({row,pair,field},j)=>{
        if (selections[j] !== expected[i][j]) firstWrong[j] ??= 'Attempt '+(trial+1)+' · '+selections[j];
        else if (firstWrong[j]) pairs[j] ??= firstWrong[j]+' → Attempt '+(trial+1)+' · '+expected[i][j];
        check(row.hidden===!pairs[j], prefix+' unexpected correction '+j);
        if (!pairs[j]) return;
        check(pair.textContent===pairs[j],prefix+' first error or retry lost '+j);
        if (trial>12 && !field.value) {
          field.value = mod.id+' · '+j+' <my reasoning>\nRecheck units.';
          field.oninput();
          form.onchange({target:field});
        }
        check(score.textContent===report[1]&&!button.disabled,prefix+' correction changed score');
        report.push('Question '+(j+1)+' correction · Optional, ungraded',pairs[j],
          'My reasoning · '+(field.value||'No response provided.'));
      });
      check(review.hidden===!pairs.some(Boolean),prefix+' review visibility');
      button.onclick();
      const saved = env.downloads.pop();
      check(saved.name === mod.id + '-feedback.txt' && saved.text === report.join('\n\n'),
        prefix + ' report must match all three displayed answers and explanations');
      reports++;
    }
    check(histogram.join() === '8,12,6,1', mod.id + ' score distribution');
    // A choice that was correct initially can still be missed and corrected later.
    fields.forEach((f,j)=>{
      f.value=String(f.choices.findIndex(x=>x.label===expected[i][j]));
      form.onchange({target:f});
    });
    form.onsubmit(submit);
    corrections.forEach(({row,field},j)=>{
      check(!row.hidden,mod.id+' missing eventual correction '+j);
      if (!field.value) {
        field.value=mod.id+' · '+j+' revised';
        field.oninput();
      }
    });
    // End each module on a different response pattern to detect shared state.
    const f = fields[i % 3];
    f.value = String(i % 2);
    form.onchange({ target: f });
    form.onsubmit(submit);
    snapshots.push([fields.map(x => x.value).join(), score.textContent]);
  }
  for (let i = 3; i >= 0; i--) {
    const page = openModule(env, course, i);
    check(page.corrections.every(({field},j)=>field.value.startsWith('EE101-M'+(i+1)+' · '+j+' ')),
      'Corrections lost on revisit '+i);
    if (i === 0) check(page.reflection.value === explanation, 'M1 reflection lost on revisit');
    check(page.fields.map(f => f.value).join() === snapshots[i][0] &&
      page.score.textContent === snapshots[i][1] && !page.button.disabled, 'Revisit module ' + (i + 1));
  }
  const fresh = fixture('module-study.js');
  for (let i = 0; i < 4; i++) {
    const page = openModule(fresh, course, i);
    check(page.review.hidden && page.corrections.every(({field})=>field.value===''), 'Fresh corrections '+i);
    if (i === 0) check(page.reflection.value === '', 'M1 reflection retained after refresh');
    check(page.fields.every(f => f.value === '-1') && page.button.disabled &&
      !page.score.textContent, 'Fresh script should forget module ' + (i + 1));
  }
  return reports;
}

async function checkDraft() {
  const env = fixture('load-case.js');
  const api = env.app.EELoadCase;
  check(api.fields.length === 4 && (api.layout().match(/<li>/g) || []).length === 5,
    'Assignment requires four numerical entries and five rubric rows');
  const controls = {};
  const form = {
    selector: '#load-case', isConnected: true,
    querySelector(key) { return controls[key] ||= { value: '', focus() {} }; }
  };
  env.use(form);
  api.mount();
  const box = i => controls['#load-' + i];
  const note = controls.textarea;
  const input = controls['[type=file]'];
  const file = (record, size = 1024) => ({
    name: 'fictional.json', size, text: async () => JSON.stringify(record)
  });
  const open = async candidate => { input.files = [candidate]; await input.onchange(); };
  const values = () => [...[0, 1, 2, 3].map(i => box(i).value), note.value];
  const reason = '12 V / 12 kΩ = 1 mA. The 8 kΩ leg drops 8 V. Parallel 8 kΩ legs give 4 kΩ, ' +
    'so output is 6 V. 0.005 × 5.98 V + 0.02 V = 0.0499 V. The interval 5.9301 to 6.0299 V ' +
    'contains 6 V but cannot rule out bias.';
  ['1', '8', '6', '0,0499'].forEach((value, i) => { box(i).value = value; });
  note.value = reason;
  form.onsubmit(submit);
  const saved = env.downloads.pop();
  const draft = JSON.parse(saved.text);
  const expectedEvidence = { answers: ['1', '8', '6', '0.0499'], reason };
  check(saved.name === 'EE101-load-v1.json' && draft.activity === 'EE101-load-v1' &&
    JSON.stringify(draft.evidence) === JSON.stringify(expectedEvidence), 'Draft round trip');
  // Local draft import must carry only evidence, never turn a receipt into an attempt.
  const copy = { ...draft, attempt: 2, receipt: 'fictional-local-copy', submittedAt: 'fixture' };
  const restored = await api.open(file(copy));
  check(JSON.stringify(restored) === JSON.stringify(expectedEvidence), 'Receipt metadata leaked into evidence');
  const before = values().join('|');
  const invalid = [
    file({ ...draft, activity: 'other' }),
    file({ ...draft, evidence: { ...expectedEvidence, answers: ['1', '8', '6'] } }),
    file({ ...draft, evidence: { ...expectedEvidence, answers: ['1', '8', '6', '6 V'] } }),
    file({ ...draft, evidence: { ...expectedEvidence, reason: '   ' } }),
    file({ ...draft, evidence: { ...expectedEvidence, reason: 'a'.repeat(1201) } }),
    file(draft, 16385)
  ];
  for (const candidate of invalid) {
    await open(candidate);
    check(controls.output.textContent.includes('valid EE101') && values().join('|') === before,
      'Rejected import must preserve current answers');
  }
  const changed = { ...draft, evidence: { ...expectedEvidence, reason: 'Replacement' } };
  await open(file(changed));
  check(values().join('|') === before && env.confirmations() === 1, 'Cancelled replacement');
  // Delay reading a file, edit during the wait, then resolve the earlier import.
  // No second confirmation should appear once the user edits the form.
  for (let i = 0; i < 4; i++) box(i).value = '';
  note.value = '';
  let finish;
  const delayed = new Promise(resolve => { finish = resolve; });
  const opening = open({ ...file(copy), text: () => delayed });
  box(0).value = '2';
  box(0).oninput();
  finish(JSON.stringify(copy));
  await opening;
  check(env.confirmations() === 1 && box(0).value === '2' && !note.value && controls.output.textContent.startsWith('Edited'),
    'Late import overwrote newer work');
  box(0).value = '';
  await open(file(copy));
  check(values().join('|') === [...expectedEvidence.answers, reason].join('|') &&
    controls.output.textContent.includes('No answers were sent') && !env.downloads.length,
    'Reopening should populate the form without automatic export');
  return invalid.length;
}

async function verifyEE101AssessmentCoverage() {
  const catalogue = JSON.parse(read('curriculum/catalogue.json'));
  const course = catalogue.faculties.flatMap(f => f.departments).flatMap(d => d.courses)
    .find(c => c.id === 'EE101');
  check(course && course.modules.length === 4, 'Expected four EE101 modules');
  const reports = checkAssessments(course);
  const invalid = await checkDraft();
  return 'EE101 offline · ' + reports + ' response combinations and report bodies, ' +
    'attempt history, corrections, ungraded reflection, module isolation and fresh start, draft and receipt reopening, ' + invalid +
    ' rejected files, cancellation and pending import passed';
}

module.exports = verifyEE101AssessmentCoverage;
if (require.main === module) {
  verifyEE101AssessmentCoverage().then(console.log).catch(error => {
    console.error(error);
    process.exitCode = 1;
  });
}
