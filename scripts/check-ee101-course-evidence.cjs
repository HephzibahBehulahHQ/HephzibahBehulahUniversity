'use strict';

// Read the teaching sources as text. No browser, accounts or network required.
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const read = file => readFileSync(join(__dirname, '..', file), 'utf8');

function verifyEvidence() {
  const doc = read('docs/EE101-COURSE-EVIDENCE.md');
  const catalogue = JSON.parse(read('curriculum/catalogue.json'));
  const course = catalogue.faculties.flatMap(f => f.departments)
    .flatMap(d => d.courses).find(c => c.id === 'EE101');
  const rows = doc.split(/\r?\n/).filter(line => line.startsWith('| '))
    .map(line => line.slice(1, -1).split('|').map(cell => cell.trim()));
  const check = (ok, label) => {
    if (!ok) throw new Error('EE101 evidence map mismatch — ' + label);
  };
  function row(key, width) {
    const matches = rows.filter(r => r[0] === key);
    check(matches.length === 1 && matches[0].length === width && matches[0].every(Boolean), key);
    return matches[0];
  }

  check(course.modules.length === 4 && doc.includes(course.title), 'catalogue');
  check(rows.filter(r => r[0].startsWith('EE101-M')).length === 16, 'lesson count');
  check(rows.filter(r => r[0].startsWith('#/assessment/')).length === 4, 'quiz count');
  const foundations = read('proposal/foundations.js');
  const divider = read('proposal/ee101.js');
  const titlesFrom = list => Array.from(list, match =>
    Array.from(match[1].matchAll(/'([^']+)'/g), title => title[1]));
  const titles = titlesFrom(foundations.matchAll(/titles:\s*\[([^\]]+)\]/g));
  titles.splice(1, 0, ...titlesFrom(divider.matchAll(/const titles\s*=\s*\[([^\]]+)\]/g)));
  const quizzes = Array.from(read('proposal/module-study.js')
    .matchAll(/questions:\s*\[([\s\S]*?)\n\s*\]\s*\}/g), m => m[1]);
  check(quizzes.length === 4 && titles.length === 4, 'classroom sources');
  course.modules.forEach((unit, i) => {
    check(doc.includes('### ' + unit.id + ' · ' + unit.title), unit.id);
    check(unit.lessons.length === 4 && titles[i].length === 4, unit.id + ' lessons');
    unit.lessons.forEach((lesson, j) => {
      check(row(lesson.id, 4)[1] === titles[i][j], lesson.id + ' title');
    });
    row('#/assessment/EE101/' + unit.id, 4);
    check((quizzes[i].match(/^\s*\['/gm) || []).length === 3, unit.id + ' question count');
  });

  const account = read('proposal/account.js');
  const criteria = titlesFrom(account.matchAll(/const criteria\s*=\s*\[([^\]]+)\]/g))[0];
  check(criteria?.length === 5, 'assignment rubric');
  const examples = criteria.map(name => row(name, 4)[2]);
  const assignment = read('proposal/load-case.js');
  for (const phrase of ['EE101-load-v1', '12 V', '4 kΩ upper', '8 kΩ lower', '8 kΩ load', '5.98 V']) {
    check(assignment.includes(phrase) && doc.includes(phrase), phrase);
  }
  const weights = Object.entries(course.assessment.rubric);
  check(weights.length === 4, 'portfolio dimensions');
  for (const [key, value] of weights) {
    const label = key[0].toUpperCase() + key.slice(1).replace(/[A-Z]/g, c => ' ' + c.toLowerCase());
    check(row(label, 3)[1] === value + '%', label);
  }

  for (const name of ['Baseline', 'Changed']) {
    const [, supply, upper, lower, current, output] = row(name, 6);
    const i = Number(supply) / (Number(upper) + Number(lower));
    check(current === i.toFixed(4) && output === (i * Number(lower)).toFixed(4), name);
  }
  const series = 10 / (2 + 6);
  const parallel = 6 * 3 / (6 + 3);
  const loaded = 10 * parallel / (2 + parallel);
  const display = 4.98;
  const bound = display * 0.005 + 2 * 0.01;
  const interval = '[' + (display - bound).toFixed(4) + ', ' + (display + bound).toFixed(4) + '] V';
  const expected = [series + ' mA', series * 6 + ' V', '= ' + loaded + ' V',
    bound.toFixed(4) + ' V', interval];
  expected.forEach((value, i) => check(examples[i].includes(value), criteria[i] + ' example'));
  check(Math.abs(display - loaded) <= bound, 'discussion case compatibility');
  return 'EE101 map checked: 16 lessons, 4 quizzes, 5 assignment criteria, 4 portfolio weights and selected examples.';
}

module.exports = verifyEvidence;
if (require.main === module) console.log(verifyEvidence());
