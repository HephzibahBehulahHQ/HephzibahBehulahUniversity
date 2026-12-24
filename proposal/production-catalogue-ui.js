(function () {
  const faculties = window.HBU_PRODUCTION;
  const departments = faculties.flatMap(f => f.departments.map(d => ({f,d})));
  const courses = departments.flatMap(({f,d}) => d.courses.map(c => ({f,d,c})));
  const subjects = courses.flatMap(({f,d,c}) => c.subjects.map(s => ({f,d,c,s})));
  const videos = subjects.flatMap(({f,d,c,s}) => s.videos.map(v => ({f,d,c,s,v})));
  const maps = {
    'plan-department': new Map(departments.map(x => [x.d.id,x])),
    'plan-course': new Map(courses.map(x => [x.c.id,x])),
    'subject': new Map(subjects.map(x => [x.s.id,x])),
    'video-plan': new Map(videos.map(x => [x.v.id,x]))
  };
  const escape = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const link = (type,id,label) => '<a href="#/' + type + '/' + encodeURIComponent(id) + '">' + escape(label) + '</a>';
  const list = rows => '<div class="box">' + rows.map(([type,id,label,detail]) =>
    '<div class="module"><span>' + link(type,id,label) + '<br><small class="muted">' + escape(detail) + '</small></span><span>→</span></div>').join('') + '</div>';
  const heading = (title,description) => '<div class="pagehead"><div><div class="eyebrow">UNIVERSITY CATALOGUE</div><h1>' + escape(title) + '</h1><p>' + escape(description) + '</p></div></div>';
  const trail = parts => '<div class="crumbs"><a href="#/">Campus</a> / <a href="#/catalogue">Catalogue</a>' + parts.map(([type,id,label]) => ' / ' + link(type,id,label)).join('') + '</div>';
  const departmentRows = id => {
    const f = faculties.find(f => f.id === id);
    return f ? list(f.departments.map(d => ['plan-department',d.id,d.name,'2 courses · 8 subjects'])) : '';
  };
  let query = '', faculty = '';
  function catalogue() {
    return trail([]) + heading('Explore the University catalogue','5 faculties · 50 departments · 100 courses · 400 subjects · 5,000 proposed videos') +
      '<p><a class="ee-link" href="#/study-catalogue">Explore existing self-study courses →</a></p>' +
      '<div class="filters"><input id="query" type="search" aria-label="Search catalogue" placeholder="Search courses or departments">' +
      '<select id="plan-faculty" aria-label="Filter by faculty"><option value="">All faculties</option>' +
      faculties.map(f => '<option value="' + f.id + '">' + escape(f.name) + '</option>').join('') +
      '</select><button id="plan-reset" type="button">Clear filters</button></div>' +
      '<p id="plan-count" role="status" class="muted"></p><div id="plan-results" class="grid"></div>';
  }
  function bind() {
    const input = document.getElementById('query'), select = document.getElementById('plan-faculty');
    if (!input || !select) return;
    input.value = query; select.value = faculty;
    function update() {
      query = input.value; faculty = select.value;
      const terms = query.toLowerCase().trim().split(/\s+/);
      const matches = courses.filter(({f,d,c}) => (!faculty || faculty === f.id) &&
        terms.every(term => [f.name,d.name,c.id,c.title,...c.subjects.map(s => s.title)].join(' ').toLowerCase().includes(term)));
      document.getElementById('plan-count').textContent = matches.length + ' courses';
      document.getElementById('plan-results').innerHTML = matches.length ? matches.map(({f,d,c}) =>
        '<a class="card" href="#/plan-course/' + c.id + '"><small>' + escape(f.name) + ' / ' + escape(d.name) + '</small><h2>' +
        escape(c.title) + '</h2><p>' + c.id + ' · 4 subjects · 50 proposed videos</p><p class="path">Explore course →</p></a>').join('') :
        '<p class="empty">No courses match. Clear the filters to try again.</p>';
    }
    input.oninput = update; select.onchange = update;
    document.getElementById('plan-reset').onclick = () => { input.value = ''; select.value = ''; update(); input.focus(); };
    update();
  }
  function render(type,id,hasStudy) {
    if (type === 'catalogue') return catalogue();
    const x = maps[type]?.get(id);
    if (!x) return null;
    const {f,d,c,s,v} = x;
    const path = [['faculty',f.id,f.name],['plan-department',d.id,d.name]];
    if (type === 'plan-department') return trail(path.slice(0,1)) + heading(d.name,'2 courses · 8 subjects · 100 proposed videos') +
      list(d.courses.map(c => ['plan-course',c.id,c.id + ' · ' + c.title,'4 subjects · 50 proposed videos']));
    path.push(['plan-course',c.id,c.id + ' · ' + c.title]);
    if (type === 'plan-course') return trail(path.slice(0,2)) + heading(c.title,c.id + ' · 4 subjects · 50 proposed videos') +
      (hasStudy(c.id) ? '<p><a class="ee-link" href="#/course/' + c.id + '">Open existing self-study course →</a></p>' : '') +
      list(c.subjects.map(s => ['subject',s.id,s.title,s.videos.length + ' proposed videos']));
    path.push(['subject',s.id,s.title]);
    if (type === 'subject') return trail(path.slice(0,3)) + heading(s.title,s.videos.length + ' proposed videos') +
      list(s.videos.map(v => ['video-plan',v.id,v.id + ' · ' + v.title,v.minutes + ' minutes planned']));
    return trail(path) + heading(v.title,v.id + ' · ' + v.minutes + ' minutes planned · Proposed video') +
      '<section class="box"><h2>Production brief</h2><p>' + escape(v.brief) + '</p>' +
      '<p class="muted">This is a proposed video. A published recording will appear after production and review.</p></section>' +
      '<p>' + link('subject',s.id,'← All videos in this subject') + '</p>';
  }
  window.HBUPlan = {render,bind,departmentRows,faculty: id => faculties.find(f => f.id === id)};
})();
