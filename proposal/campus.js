const units={
  'TR202-M1':window.TR202M1,
  'TR202-M2':window.TR202M2,
  'TR202-M3':window.TR202M3,
  'TR202-M4':window.TR202M4,
  'AI204-M1':window.AI204M1,
  'AI204-M2':window.AI204M2,
  'AI204-M3':window.AI204M3,
  'AI204-M4':window.AI204M4,
  'EE205-M1':window.EE205M1,
  'EE205-M2':window.EE205M2,
  'EE205-M3':window.EE205M3,
  'EE205-M4':window.EE205M4,
  'TR205-M1':window.TR205M1,
  'TR205-M2':window.TR205M2,
  'TR205-M3':window.TR205M3,
  'TR205-M4':window.TR205M4,
  'EV205-M1':window.EV205M1,
  'EV205-M2':window.EV205M2,
  'EV205-M3':window.EV205M3,
  'EV205-M4':window.EV205M4,
  'AI203-M1':window.AI203M1,
  'AI203-M2':window.AI203M2,
  'AI203-M3':window.AI203M3,
  'AI203-M4':window.AI203M4,
  'EE204-M1':window.EE204M1,
  'EE204-M2':window.EE204M2,
  'EE204-M3':window.EE204M3,
  'EE204-M4':window.EE204M4,
  'TR204-M1':window.TR204M1,
  'TR204-M2':window.TR204M2,
  'TR204-M3':window.TR204M3,
  'TR204-M4':window.TR204M4,
  'EV204-M1':window.EV204M1,
  'EV204-M2':window.EV204M2,
  'EV204-M3':window.EV204M3,
  'EV204-M4':window.EV204M4,
  'AI202-M1':window.AI202M1,
  'AI202-M2':window.AI202M2,
  'AI202-M3':window.AI202M3,
  'AI202-M4':window.AI202M4,
  'EE203-M1':window.EE203M1,
  'EE203-M2':window.EE203M2,
  'EE203-M3':window.EE203M3,
  'EE203-M4':window.EE203M4,
  'TR203-M1':window.TR203M1,
  'TR203-M2':window.TR203M2,
  'TR203-M3':window.TR203M3,
  'TR203-M4':window.TR203M4,
  'EV203-M1':window.EV203M1,
  'EV203-M2':window.EV203M2,
  'EV203-M3':window.EV203M3,
  'EV203-M4':window.EV203M4,
  'EE202-M1':window.EE202M1,
  'EE202-M2':window.EE202M2,
  'EE202-M3':window.EE202M3,
  'EE202-M4':window.EE202M4,
  'EV202-M1':window.EV202M1,
  'EV202-M2':window.EV202M2,
  'EV202-M3':window.EV202M3,
  'EV202-M4':window.EV202M4,
  'TR201-M1':window.TR201M1,
  'TR201-M2':window.TR201M2,
  'TR201-M3':window.TR201M3,
  'TR201-M4':window.TR201M4,
  'AI104-M1':window.AI104M1,
  'AI104-M2':window.AI104M2,
  'AI104-M3':window.AI104M3,
  'AI104-M4':window.AI104M4,
  'EE104-M1':window.EE104M1,
  'EE104-M2':window.EE104M2,
  'EE104-M3':window.EE104M3,
  'EE104-M4':window.EE104M4,
  'TR104-M1':window.TR104M1,
  'TR104-M2':window.TR104M2,
  'TR104-M3':window.TR104M3,
  'TR104-M4':window.TR104M4,
  'PO205-M1':window.PO205M1,
  'PO205-M2':window.PO205M2,
  'PO205-M3':window.PO205M3,
  'PO205-M4':window.PO205M4,
  'EE105-M1':window.EE105M1,
  'EE105-M2':window.EE105M2,
  'EE105-M3':window.EE105M3,
  'EE105-M4':window.EE105M4,
  'TR105-M1':window.TR105M1,
  'TR105-M2':window.TR105M2,
  'TR105-M3':window.TR105M3,
  'TR105-M4':window.TR105M4,
  'EV201-M1':window.EV201M1,
  'EV201-M2':window.EV201M2,
  'EV201-M3':window.EV201M3,
  'EV201-M4':window.EV201M4,
  'AI102-M1':window.AI102M1,
  'AI102-M2':window.AI102M2,
  'AI102-M3':window.AI102M3,
  'AI102-M4':window.AI102M4,
  'EV102-M1':window.EVQuestions,
  'EV102-M2':window.EVTraditions,
  'EV102-M3':window.EVEthics,
  'EV102-M4':window.EVDisagreement,
  'EE102-M1':window.EE102M1,
  'EE102-M2':window.EE102M2,
  'EE102-M3':window.EE102M3,
  'EE102-M4':window.EE102M4,
  'EV103-M1':window.EVCommunities,
  'EV103-M2':window.EVCouncils,
  'EV103-M3':window.EVReform,
  'EV103-M4':window.EVHistories,
  'PO103-M1':window.PolicyProblemStudy,
  'PO103-M2':window.StakeholderStudy,
  'PO103-M3':window.PolicyOptionsStudy,
  'PO103-M4':window.ImplementationStudy,
  'EE103-M1':window.EE103M1,
  'EE103-M2':window.EE103M2,
  'EE103-M3':window.EE103M3,
  'EE103-M4':window.EE103M4,
  'EV105-M1':window.EVWorship,
  'EV105-M2':window.EVRights,
  'EV105-M3':window.EVAccess,
  'EV105-M4':window.EVConsent,
  'PO203-M1':window.PublicValueStudy,
  'PO203-M2':window.EvaluationDesignStudy,
  'PO203-M3':window.DistributionStudy,
  'PO203-M4':window.PolicyAuditStudy,
  'AI201-M1':window.AIContracts,
  'AI201-M2':window.AIValidation,
  'AI201-M3':window.AIVersions,
  'AI201-M4':window.AIIntegration,
  'PO104-M1':window.StatesStudy,
  'PO104-M2':window.DiplomacyStudy,
  'PO104-M3':window.InterdependenceStudy,
  'PO104-M4':window.CooperationStudy,
  'PO204-M1':window.HumanSecurityStudy,
  'PO204-M2':window.DevelopmentStudy,
  'PO204-M3':window.NegotiationStudy,
  'PO204-M4':window.ReformStudy,
  'PO105-M1':window.LegalSourcesStudy,
  'PO105-M2':window.RightsStudy,
  'PO105-M3':window.TransparencyStudy,
  'PO105-M4':window.PublicClaimsStudy,
  'PO202-M1':window.PluralismStudy,
  'PO202-M2':window.RepresentationStudy,
  'PO202-M3':window.LeadershipStudy,
  'PO202-M4':window.DeliberationStudy,
  'AI101-M1':window.PythonValues,
  'AI101-M2':window.PythonLoops,
  'AI101-M3':window.PythonFunctions,
  'AI101-M4':window.PythonFiles,
  'TR101-M1':window.TRScarcity,
  'TR101-M2':window.TRSupply,
  'TR101-M3':window.TRInflation,
  'TR101-M4':window.TRIndicators,
  'TR103-M1':window.TRUsers,
  'TR103-M2':window.TRValue,
  'TR103-M3':window.TRCosts,
  'TR103-M4':window.TRAssumptions,
  'PO201-M1':window.ElectoralStudy,
  'PO201-M2':window.PowersStudy,
  'PO201-M3':window.ChecksStudy,
  'PO201-M4':window.ComparativeStudy,
  'PO102-M1':window.LibertyStudy,
  'PO102-M2':window.LegitimacyStudy,
  'PO102-M3':window.JusticeStudy,
  'PO102-M4':window.ArgumentsStudy,
  'EV101-M4':window.EVFourth,
  'EE201-M1':window.RMSStudy,
  'PO101-M1':window.CitizenshipStudy,
  'EV104-M2':window.NeedsStudy,
  'EE201-M2':window.PhaseStudy,
  'PO101-M2':window.BranchesStudy,
  'EV104-M3':window.SafeguardingStudy,
  'EE201-M3':window.FilterStudy,
  'PO101-M3':window.PublicServicesStudy,
  'EV104-M4':window.ReferralStudy,
  'EE201-M4':window.SamplingStudy,
  'PO101-M4':window.AccountabilityStudy,
  'AI103-M1':window.AIIntro,
  'AI103-M2':window.AISecond,
  'AI103-M3':window.AIThird,
  'AI103-M4':window.AIEvaluation,
  'EV101-M1':window.EVFirst,
  'EV101-M2':window.EVSecond,
  'EV101-M3':window.NeighbourStudy,
  'EV104-M1':window.ListeningStudy,
  'TR102-M1':window.BudgetStudy,
  'TR102-M2':window.DiversityStudy,
  'TR102-M3':window.TradingFees,
  'TR102-M4':window.TradingFourth
};
function studyPath(course){
  const ready=course.modules.filter(m=>units[m.id]);
  if(!ready.length)return '';
  return '<section class="study-path"><h2>Self-paced study</h2><p>'+ready.length+' of '+course.modules.length+' modules have lessons, practice and a self-check. Download your work before leaving each activity. Self-checks carry no credit.</p><div>'+ready.map(m=>'<div class="path-unit"><small>'+m.id+'</small>'+units[m.id].start+'</div>').join('')+'</div></section>';
}
function unitAfter(course,m,l){
  const unit=units[m.id];
  if(!unit)return '';
  const i=m.lessons.indexOf(l)+1,next=course.modules[course.modules.indexOf(m)+1];
  let out=unit.after(i);
  if(m.id==='TR201-M4'&&i===4)out+='<section class="read"><h2>Optional document workshop</h2><p>Keep your text download as the original. Open AdigunFreeDocEditor and choose “Try the real document editor”. Copy only your fictional market brief into a blank document. Bold the assumption most likely to change the decision. Revise it, download the DOCX and reopen it. Compare the recommendation with your original. You can complete the same comparison in plain text.</p><a class="ee-link" href="https://adigunfreedoceditor.hephzibahbehulah.com/" target="_blank" rel="noopener noreferrer">Open AdigunFreeDocEditor ↗</a></section>';
  if(i===m.lessons.length&&next&&units[next.id])out+='<p><a class="ee-link" href="#/lesson/'+course.id+'/'+next.lessons[0].id+'">Next module · '+esc(next.title)+' →</a></p>';
  if(i===m.lessons.length&&!next&&course.modules.every(n=>units[n.id])){
    if(course.id==='EV101'){
      out+='<section class="read"><h2>Assemble your course portfolio</h2><p>Choose one passage. Record its reference, genre and historical context. Cite your sources. List two details you can observe directly in the text, then compare two interpretations with verse references for each.</p><p>Explain which reading fits the passage better and why. Name one limit of your evidence. Revisit your first interpretation and explain one revision. Keep the four module exercises with your passage study. This independent exercise is ungraded.</p></section>';
      return out;
    }
    const briefs={
      TR202:'Keep the original fictional records and your filtering decisions. Compare the two cost assumptions, trace drawdown and explain which conclusions change under stress.',
      AI204:'Present your museum assistant evaluation with source IDs, cost and timing, critical errors, queue trace and rollback responsibility. Distinguish the versions evaluated.',
      EE205:'Provide the editable fictional scene, frame comparisons and design rationale. Keep illustration findings separate from engineering claims about real aircraft.',
      EV205:'Pair a source-aware word study with a media plan. Identify the edition, position, permitted use, uncertainties and limits of the sample.',
      TR205:'Attach the editable systems diagram, boundary choices and option comparison. Trace how delays and missing evidence affect your recommendation.',
      AI203:'Attach the frozen prediction experiment, held-out report and model card. Compare loss assumptions, layout differences and sensitivity to the monitoring trigger. Identify the limits of the sample.',
      EE204:'Combine your hourly balances, storage assumptions and demand changes in a virtual planning report. Account for unmet demand and compare the two scenarios.',
      EV204:'Document the community need, staffing constraint, supervision and review process. Explain what missing outcomes might change. Use fictional roles only.',
      TR204:'Present a dispatch scenario, route choices and two matched interface trials. Explain command refusals and propose a revision supported by the traces.',
      EV203:'Build a critical timeline. Pair each entry with evidence and commentary on authorship, audience and the limits of interpretation.',
      AI202:'Submit a reproducible archive report with two SQLite queries. Explain the sampling frame, interval assumptions, adjusted comparison and sensitivity to a trial threshold. Document what the observations cannot establish.',
      EE203:'Assemble the state diagram, two contrasting traces, uncertainty analysis and verification cases. Identify the limits of an animation model.',
      TR203:'Build a delivery plan with a process map, dependency schedule, quality checks, risk owners and a retrospective. Trace revisions to evidence.',
      EE202:'Compile a drawing register, component schedule, revised panel layout and verification notes. Trace each revision to a requirement and state what remains unverified outside the virtual exercise.',
      TR201:'Build an economic evidence brief. Define your market and assumptions, quantify the effect of an externality or policy change and compare your conclusion under a second scenario. Separate the model result from observed evidence.',
      EV202:'Prepare a comparative case analysis. Explain the context of each passage, contrast two readings and show how each affects a decision. Acknowledge one unresolved objection and revise your recommendation.',
      AI104:'Combine your East Library claim audit, revised instruction, four evaluation decisions and review plan. Cite the applicable record for each claim. Report coverage and grounded precision with denominators. Test a new exception and explain what must remain a human decision.',
      EE104:'Reconstruct the campus energy balance from interval readings. Reconcile imports and exports, compare two demand profiles and show how uncertain readings affect your recommendation. Include units and assumptions.',
      TR104:'Present the rules of your game, the outcomes of a playtest and the reasoning behind one revision. Compare predicted and observed results, identify who might be excluded and design a second test.',
      PO205:'Build a civic evidence dossier. Document the import correction, reconstruct branch and overall rates, trace repeated claims to their source and write an accessible public correction with limits.',
      AI102:'Collect the R1 source rows, cleaning log, exported SQL and ordered results. Reconcile all six tickets and explain the effects of the missing time and unmapped desk. Compare the mean and median under two scenarios and recommend one follow-up check.',
      EE102:'Prepare an editable drawing for a fictional installation, a component schedule and an inspection rationale. Match each symbol to a unique reference. Reconcile load assumptions with the schedule, distinguish simulated protection results from field evidence and record any unresolved inspection exception. Include your revision history. Keep this exercise on screen.',
      AI201:'Submit a runnable offline application, input contract, version history and test evidence. Compare expected and actual outputs for valid, invalid and boundary inputs. Trace an integration failure to the interface and explain the limits of your tests.',
      PO105:'Prepare a reproducible public-evidence dossier. Record the version and date of each source, distinguish a right from a finding, identify who holds the records and show how revised totals affect your claim. Include the limits of your evidence. Keep this a research exercise without giving legal advice.',
      PO204:'Write a diplomatic case study and negotiation reflection. Compare rotation terms, document the two voting stages and identify participation barriers. Revise your offer after an objection. Explain how you would measure whether regional proposals receive consideration.',
      PO104:'Write a source-based diplomatic case study and negotiation reflection. Distinguish the roles of the parties and institutions. Use a trade indicator, explain its limitations and compare two peaceful options. Identify one change you would make to your negotiating position in light of the evidence.',
      EE103:'Submit an editable PLC project for a simulated display, its input and output map, transition table and timing assumptions. Map Show and Visible to commands and separate feedback. Trace a fault, its retention, recovery and restart. Include the simulated results and unresolved cases. Keep this exercise offline.',
      EV105:'Compare two sources on Amen in worship. Build a fictional media plan with a rights register, accessible transcript, recording choices, withdrawal procedure and review responsibilities. Explain what you would leave unpublished and why.',
      PO203:'Prepare a policy options appraisal. Compare public value and distributional effects with a baseline, report uncertainty and test one assumption. Specify an evaluation design, implementation plan, audit trigger and revision decision.',
      EV103:'Produce a critical timeline of Christian communities, councils and reform movements. Date the evidence separately from the events and assess conflicting catalogue dates and limits of interpretation in a contextual source commentary.',
      EV102:'State a theological position and cite its sources. Compare two traditions without treating either as a single voice. Apply two ethical frameworks to the same fictional case, address a strong counterargument and explain how your reasoning changed.',
      PO103:'Frame a policy problem and present an options appraisal. Compare stakeholder priorities, likely outcomes, costs and uncertainty against the current approach. Identify the data that would change your recommendation and provide an implementation plan with responsibilities and review dates.',
      PO202:'Draw a balanced argument map for one public decision. Cite primary evidence, compare two voting orders and identify who may be underrepresented. Explain how you would handle a conflict of interest. Record the strongest objection, your answer and an unresolved point of dissent.',
      AI101:"Build a runnable Python application that reads invented records, validates them and computes a result. Document your assumptions and run instructions. Include a normal case, a boundary case and a malformed input. Record expected and actual output, then explain one revision.",
      TR101:"Prepare a market brief on a defined good and period. Cite dated sources for two indicators. Distinguish shifts in demand from movement along a curve, compare real and nominal changes, and name an alternative explanation and a limitation of your evidence.",
      TR103:"Write a business case and an auditable delivery plan. Trace a user problem to evidence, propose a measurable benefit and show how costs change with volume. Give your riskiest assumption a test, decision threshold, responsible role and review date.",
      PO201:"Write a neutral comparative institutions brief. Cite two primary sources with article numbers, compare the same power in both systems and distinguish a legal requirement from an observed outcome. Test your conclusion against one counterexample and identify missing evidence.",
      PO102:"Build a balanced argument map. Cite the source of each factual premise, separate values from evidence and give the strongest counterargument a fair hearing. Identify a hidden assumption, revise your conclusion and explain what would change your mind.",
      EE201:'Use a simulated sinusoidal source. Report RMS voltage, impedance, phase and power with units. Compare filter gain at two frequencies. Choose a sample rate and show how a second frequency could produce the same samples. State the assumptions and one measurement limit.',
      EV104:'Propose a supervised community service using only fictional details. Summarise what the visitor said, distinguish evidence of need from assumptions, and list available support. Explain safeguarding responsibilities, the limits of your role and how you would confirm a referral. Revise your plan after feedback. Never include a real disclosure or personal details.',
      PO101:'Write a neutral comparison of two public institutions. Cite a primary source for each. Identify who has authority to decide, whose participation is protected and how residents can challenge a decision. Compare service access with delivery and state one limit of the evidence.'
    };
    if(briefs[course.id])return out+'<section class="read"><h2>Assemble your course portfolio</h2><p>'+briefs[course.id]+'</p><p>Keep one worked example from each module with your sources and revisions. This independent exercise is ungraded.</p></section>';
    if(!['AI103','TR102'].includes(course.id))return out+'<section class="read"><h2>Assemble your course portfolio</h2><p>'+esc(course.portfolio)+'</p><p>This independent exercise is ungraded.</p></section>';
    const focus=course.id==='AI103'?'Define the decision time. Compare your rule with a baseline on unseen days. Identify a field that could leak the answer.':'Reconcile your ledger. Compare shared and independent risks. Explain how the timing of a payment affects cash and identify the evidence you would keep for a dispute.';
    out+='<section class="read"><h2>Assemble your course portfolio</h2><p>Keep one example from each module in a private folder. '+focus+'</p><p>Write a short summary naming your sources, method, numerical results and one limitation. Recheck a result after changing one assumption. Use fictional records only. This independent exercise is ungraded.</p></section>';
  }
  return out;
}
// The catalogue defines every parent and the order of every lesson.
const facultyPlaylists = {
  "elektroniker": "PLD_6dskYLKwI",
  "trading": "PLQI_nXKGgF40",
  "ai": "PLTZsxPtNpuyw",
  "evangelist": "PLJ9hLccyuX10",
  "politics": "PLQ4bnZDw_U6w"
};
const videoIds = {
  "AI102-M2-L1": "8b2k6vNHJ9c",
  "EE102-M1-L2": "KjXmyaPSzV4",
  "EE103-M2-L2": "jCODaTLIQBQ",
  "PO205-M2-L1": "kInvWa7saYg",
  "TR102-M1-L1": "pQPJUeeVo3U",
  "EV104-M2-L1": "zGt8gcJ1cDE",
  "PO105-M4-L1": "6tweUxKxBSc",
  "TR103-M4-L1": "-aOtxa1oukI",
  "AI103-M3-L1": "PMOBFWk5Lgk",
  "AI104-M3-L1": "PuhomYgzNNQ",
  "EV201-M1-L1": "cAoi_LOalDE",
  "TR104-M2-L1": "oelq1uXtqlo",
  "EE101-M1-L2": "RYVCPa2Wd1E",
  "EE101-M1-L1": "iqPi6QzjJNc",
  "EE101-M2-L1": "-bDupEVb2YE",
  "EE101-M3-L1": "pyHzyXwxcwY",
  "EE101-M4-L2": "Ykqe205TCK0",
  "EE101-M4-L1": "qKt9MPqC8zc",
  "TR102-M3-L1": "YPXaEjYZw4Q",
  "AI103-M4-L1": "k1e8-N1s51k",
  "EV101-M3-L1": "3koYXuQ5_f4",
  "PO101-M2-L1": "_1TEUf4z5tY",
  "EV104-M1-L1": "yHa4u9hYN3k"
};
// The divider lesson has its own player. Both layouts keep their original watch link.
function enableTranscriptNavigation(root) {
  const film=root.querySelector('video[controls]');
  if(!film)return;
  const labels=[...root.querySelectorAll('details.ee-details p > b:first-child, .read > p > strong:first-child')];
  const cues=labels.filter(label=>/^\d{1,2}:[0-5]\d(?:\s|$)/.test(label.textContent));
  if(!cues.length)return;
  const intro=document.createElement('p');
  intro.textContent='Choose a time to pause the film at that scene. Press play to continue.';
  cues[0].parentElement.before(intro);
  const buttons=cues.map(label=>{
    const time=label.textContent.match(/^\d{1,2}:[0-5]\d/)[0];
    const [minutes,seconds]=time.split(':').map(Number);
    const button=document.createElement('button');
    button.type='button';
    button.className='ee-link transcript-seek';
    button.style.cssText='max-width:100%;white-space:normal;text-align:left;overflow-wrap:anywhere;min-height:44px;min-width:48px';
    button.setAttribute('aria-label','Go to '+label.textContent);
    label.replaceWith(button);
    button.append(label);
    button.onclick=()=>{
      film.pause();
      film.currentTime=minutes*60+seconds;
      film.focus({preventScroll:true});
      film.scrollIntoView({block:'center',behavior:'instant'});
    };
    return button;
  });
  const status=document.createElement('p');
  status.setAttribute('role','status');
  intro.after(status);
  function unavailable(){
    status.textContent='The film could not load. You can still read the transcript below.';
    for(const button of buttons)button.disabled=true;
  }
  film.addEventListener('error',unavailable);
  if(film.error)unavailable();
}

function addLessonPlaylist(lessonId,faculty) {
  const video=videoIds[lessonId], list=facultyPlaylists[faculty.id];
  if(!video||!list)return;
  const watch=app.querySelector('.lesson a[href="https://www.youtube.com/watch?v='+video+'"]');
  const href='https://www.youtube.com/playlist?list='+list;
  if(!watch||app.querySelector('.lesson a[href="'+href+'"]'))return;
  const link=document.createElement('a');
  link.className='ee-link';
  link.href=href;
  link.target='_blank';
  link.rel='noopener noreferrer';
  link.textContent=faculty.brand+' playlist on YouTube ↗';
  watch.after(' ',link);
}
function folderRow(items,routeName,selected,deepest) {
  return `<div class="folder-row folders-${routeName}">${items.map(item=>{
    const title=item.brand||item.name||item.id;
    const sub=item.departments?(HBUPlan.faculty(item.id)?.departments.length||item.departments.length)+' departments':item.title||'';
    return `<a class="folder ${deepest?'card':''}" href="#/${routeName}/${item.id}"
      ${item.id===selected?'aria-current="true"':''}><i aria-hidden="true"></i>
      <span>${esc(title)}${sub?'<small>'+esc(sub)+'</small>':''}</span></a>`;
  }).join('')}</div>`;
}
function courseMedia(c){
  return c.modules.flatMap((m,mi)=>m.lessons.map((l,li)=>{
    const e=window.stories.find(s=>s.id===l.id);
    if(!e)return '';
    const image=e.key==='divider'?'assets/EE101.png':'assets/'+e.key+'.png?v=6';
    return `<article class="lesson-feature">
      <button data-play="${e.key}" aria-label="Play ${esc(e.title)}"><img alt="" src="${image}"></button>
      <div><b>MODULE 0${mi+1} / LESSON 0${li+1} · 2 MIN 08 SEC</b>
      <h2>${esc(e.title)}</h2><p>${esc(m.title)} · Animation and transcript${c.id==='EE101'?' · Interactive lab':''}</p>
      <button class="watch-now" data-play="${e.key}">▶ Watch lesson</button>
      <a class="ee-link" href="${lessonLink(e)}">Open lesson →</a>
      ${videoIds[l.id]?'<a class="ee-link" target="_blank" rel="noopener" href="https://www.youtube.com/watch?v='+videoIds[l.id]+'">YouTube ↗</a>':''}</div>
    </article>`;
  })).join('');
}
function courseStart(c){
 const films=window.stories.filter(e=>e.id.startsWith(c.id+'-'));
 const seconds=films.reduce((t,e)=>t+e.scenes.length*8,0);
 return `<section class="ee-panel course-start"><div class="eyebrow">EE101 · SELF-PACED STUDY</div>
 <h2>DC Circuits and Evidence</h2>
 <p>Predict a meter reading, build a divider in AdigunSimulator and decide how much confidence to place in a measurement.</p>
 <div class="meta"><span>${c.hours} study hours</span><span>${c.suggestedWeeks.join('–')} weeks suggested</span><span>${films.length} films · ${Math.floor(seconds/60)} min ${seconds%60} sec</span></div>
 <p>16 lessons · 4 module assessments · 1 sensor challenge</p>
 <a class="cta" href="#/lesson/EE101/EE101-M1-L1">Start course →</a>
 <a class="ee-link" href="#/workshop/EE101">Learn AdigunSimulator →</a>
 <a class="ee-link" href="#/lesson/EE101/EE101-M3-L3">Module 3 · Series, parallel and loaded dividers →</a>
 <a class="ee-link" href="#/portfolio/EE101">Build a portfolio on this device →</a>
 <a class="ee-link" href="#/assignment/EE101">Prepare the independent assignment →</a>
 </section>`;
}
function facultyHome(f){
  const description={
    elektroniker:'Trace a circuit, interpret a drawing or test a signal. Explore automation, energy systems and the design of aircraft cabin lighting.',
    trading:'Follow a payment from a household budget to a market decision. Compare risks, test a business idea and explain the evidence behind your choice.',
    ai:'Start with code and data. Learn how to test a prediction, recognise unreliable evidence and design responsible software.',
    evangelist:'Read a passage in context, compare interpretations and explore how listening, history and ethics shape community service.',
    politics:'Follow a public decision from a resident’s question to a vote, a policy and its effects. Compare institutions and check the evidence behind public claims.'
  };
  function programmeCourse(c){
    const ready=c.modules.filter(m=>c.id==='EE101'||units[m.id]).length;
    const videos=films.filter(e=>e.id.startsWith(c.id+'-')).length;
    return `<section class="study-choice">
      <small>${esc(c.level)} · ${c.hours} study hours · ${c.suggestedWeeks.join('–')} weeks suggested</small>
      <h3><a href="#/course/${c.id}">${c.id} · ${esc(c.title)} →</a></h3>
      <p>${ready?ready+' of '+c.modules.length+' modules ready for self-study':'Course outline'}${videos?' · '+videos+(videos===1?' film':' films'):''}</p>
      <p><strong>Entry</strong> · ${c.prerequisites.map(esc).join(', ')}</p>
      <ol>${c.modules.map(m=>'<li><a href="#/module/'+c.id+'/'+m.id+'">'+esc(m.title)+'</a></li>').join('')}</ol>
      <p><strong>Portfolio</strong> · ${esc(c.portfolio)}</p>
    </section>`;
  }
  const courses=f.departments.flatMap(d=>d.courses);
  const films=window.stories.filter(e=>e.brand===f.brand);
  const first=courses.find(c=>c.id==='EE101'||units[c.id+'-M1']);
  const film=films[0];
  return `<section class="tree faculty-home" data-faculty="${f.id}">
    <a class="ee-link" href="#/faculties">← All faculties</a>
    <div class="faculty-intro"><div><div class="tree-label">Faculty of ${esc(f.title)}</div>
      <h1>${f.icon} ${esc(f.brand)}</h1>
      <p>${description[f.id]}</p><p>10 departments · 150 degree programme titles · ${films.length} ${films.length===1?'film':'films'}</p>
      ${first?'<a class="ee-link" href="#/course/'+first.id+'">Study '+first.id+' · '+esc(first.title)+' →</a>':''}
    </div>
    ${film?'<a class="faculty-film" href="#/lesson/'+film.id.split('-')[0]+'/'+film.id+'"><img src="assets/'+(film.key==='divider'?'EE101':film.key)+'.png" alt=""><span>▶ '+esc(film.title)+'</span></a>':''}</div>
    ${film?`<a class="ee-link" href="#/films/${f.id}">Watch ${esc(f.brand)} films and explore scenes →</a>`:""}
    <h2>Departments and degree programmes</h2>
    <p>Explore the 10 departments and 150 degree programme titles in this faculty.</p>
    <div class="grid">${(window.HBU_DEGREE_PROSPECTUS.faculties.find(x=>x.id===f.id)?.departments||[]).map(d=>`<a class="card" href="#/academic-department/${d.id}"><h3>${esc(d.name)}</h3><p>15 degree programmes →</p></a>`).join('')}</div>
    <p><a class="ee-link" href="#/study-catalogue">Browse current self-study courses →</a></p>
    <section class="faculty-access"><h2>Registration and study access</h2><p>Start any available self-study lesson without an account. New member registration and formal course enrolment are closed. Independent study carries no academic credit or certificate.</p>
    <a class="ee-link" href="#/dashboard">My study space →</a> <button data-member>Existing member sign-in</button></section>
    <a class="ee-link faculty-video" target="_blank" rel="noopener" href="https://www.youtube.com/playlist?list=${facultyPlaylists[f.id]}">${esc(f.brand)} on YouTube ↗</a>
  </section>`;
}
function treeView(f,d,c){
  const level=(label,content)=>'<div class="branch"><div class="tree-label">'+label+'</div>'+content+'</div>';
  const modules=c?c.modules.map((m,i)=>`<details class="topic-group" ${m.lessons.some(l=>window.stories.some(e=>e.id===l.id))?'open':''}>
    <summary class="module">0${i+1} · ${esc(m.title)}</summary>
    ${m.lessons.map((l,j)=>`<a class="lesson-row" href="#/lesson/${c.id}/${l.id}"><span>0${j+1} · ${esc(l.title)}</span><small>${studyKind(l.id)} →</small></a>`).join('')}
    <a class="ee-link" href="#/module/${c.id}/${m.id}">Module activities →</a>
    ${c.id==='EE101'?'<a class="ee-link" href="'+ModuleStudy.route(m)+'">Module assessment →</a>':''}
    </details>`).join(''):'';
  const lessons=c?level('04 · Inside '+esc(c.id)+' · Lessons and videos grouped by module',(c.id==='EE101'?courseStart(c):studyPath(c))+courseMedia(c)+modules+(c.id==='EE101'?'<a class="cta" href="#/practice/EE101">Test your skills · Sensor circuit →</a>':'')):'';
  const courses=d?level('03 · Inside '+esc(d.name)+' · Courses',folderRow(d.courses,'course',c?.id,true)+lessons):'';
  const departments=f?level('02 · Inside '+esc(f.brand)+' · Departments',folderRow(f.departments,'department',d?.id,!d)+courses):'';
  return `<section class="tree"><h1>Five faculties. One home for each lesson.</h1>
    <div class="tree-label">01 · Faculties</div>${folderRow(F,'faculty',f?.id,!f)}
    ${departments}
    ${f?'<a class="ee-link faculty-video" target="_blank" rel="noopener" href="https://www.youtube.com/playlist?list='+facultyPlaylists[f.id]+'">'+esc(f.brand)+' on YouTube ↗</a>':''}
    ${c?`<details class="box"><summary>${esc(c.id)} · ${esc(c.title)} · Course information</summary>
      <p>${c.hours} study hours · ${esc(c.level)} · Suggested duration ${c.suggestedWeeks.join('–')} weeks</p>
      <p>Prerequisites · ${c.prerequisites.map(esc).join(', ')}</p>
      <h2>Learning outcomes</h2><ul>${c.outcomes.map(o=>'<li>'+esc(o)+'</li>').join('')}</ul>
      <h2>Portfolio and assessment</h2><p>${esc(c.portfolio)}</p><p>${esc(c.assessment.review)}</p>
      <p>Accuracy 35% · Evidence 25% · Reasoning 25% · Communication 15%</p></details>`:''}
    ${d?`<details class="box"><summary>${esc(d.programme.title)}</summary><p>${esc(d.programme.entry)}</p><p>${esc(d.programme.progression)}</p></details>`:''}
    </section>`;
}

function studyKind(id){
  if(window.stories.some(e=>e.id===id))return 'Video & transcript';
  if(id.startsWith('AI103-M4-'))return ['','','Worked case','Prediction lab','Module assessment'][Number(id.slice(-1))];
  if(id.startsWith('TR102-M3-'))return ['','','Worked case','Interactive till','Module assessment'][Number(id.slice(-1))];
  if(units[id.split('-L')[0]])return ['','Lesson notes','Worked case','Guided practice','Module assessment'][Number(id.slice(-1))];
  if(id.startsWith('EE101-M'))return ['','Explanation','Worked case','Interactive lab','Evidence record'][Number(id.slice(-1))];
  return 'Study outline';
}
const C=window.HB_CURRICULUM,F=C.faculties,app=document.querySelector('#app');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const route=s=>'#/'+s;
const all=F.flatMap(f=>f.departments.flatMap(d=>d.courses.map(c=>({f,d,c}))));
const find=id=>all.find(x=>x.c.id===id);
function crumbs(items){return '<div class="crumbs"><a href="#/">Campus</a>'+items.map(([t,h])=>' / '+(h?`<a href="${h}">${esc(t)}</a>`:esc(t))).join('')+'</div>'}
function heading(k,t,p,status=''){return `<div class="pagehead"><div><div class="eyebrow">${esc(k)}</div><h1>${esc(t)}</h1><p>${esc(p)}</p></div>${status?'<span class="status">'+esc(status)+'</span>':''}</div>`}
function degreeCatalogue(){
  const data=window.HBU_DEGREE_PROSPECTUS;
  if(!data)return heading('ACADEMIC DESIGN','Catalogue unavailable','The proposed programme directory could not be loaded.');
  const faculties=data.faculties;
  return crumbs([['Academic catalogue']])+heading('ACADEMIC CATALOGUE','Degree programmes','Browse programme titles by faculty and department.')+
    `<p class="muted">Degree enrolment is not currently available.</p>`+
    `<div class="filters"><input id="degree-query" type="search" aria-label="Search degree programmes" placeholder="Search faculty, department or programme"><select id="degree-faculty" aria-label="Filter by faculty"><option value="">All five faculties</option>${faculties.map(f=>`<option value="${f.id}">${esc(f.name)}</option>`).join('')}</select></div><p id="degree-count" class="muted" role="status"></p><div id="degree-results" class="grid"></div>`;
}
function degreeDepartmentPage(id){
  const data=window.HBU_DEGREE_PROSPECTUS;
  const f=data.faculties.find(x=>x.departments.some(d=>d.id===id));
  const d=f?.departments.find(x=>x.id===id);
  if(!f||!d)return missing();
  return crumbs([['Academic catalogue','#/catalogue'],[f.name,'#/faculty/'+f.id],[d.name]])+heading('DEPARTMENT',d.name,f.name)+`<div class="grid">${d.programmes.map(p=>{const sample=data.sampleCurricula.some(c=>c.programmeId===p.id);return `<article class="card"><h2>${esc(p.title)}</h2>${sample?`<a class="ee-link" href="#/degree-programme/${p.id}">View programme subjects →</a>`:''}</article>`}).join('')}</div>`;
}
function degreeProgrammePage(id){
  const data=window.HBU_DEGREE_PROSPECTUS;
  const f=data.faculties.find(x=>x.departments.some(d=>d.programmes.some(p=>p.id===id)));
  const d=f?.departments.find(x=>x.programmes.some(p=>p.id===id));
  const p=d?.programmes.find(x=>x.id===id);
  const plan=data.sampleCurricula.find(x=>x.programmeId===id);
  if(!f||!d||!p||!plan)return missing();
  const years=plan.years.map(y=>`<section class="box"><h2>Year ${y.year} · ${esc(y.stage)}</h2>${y.semesters.map(term=>`<section><h3>Semester ${term.semester} · ${esc(term.term)}</h3><ol>${term.subjects.map(subject=>`<li><strong>${esc(subject.title)}</strong>${subject.topics?`<p>${esc(subject.topics)}</p>`:''}</li>`).join('')}</ol></section>`).join('')}</section>`).join('');
  return crumbs([['Academic catalogue','#/degree-catalogue'],[p.title]])+heading('DEGREE PROGRAMME',p.title,`${f.name} · ${d.name}`)+`<p class="muted">Three years · six semesters · 18 subjects. Degree enrolment is not currently available.</p><p><strong>Entry prerequisite</strong> · ${esc(plan.entryPrerequisite)}</p>`+years;
}
function bindDegreeCatalogue(){
  const input=document.querySelector('#degree-query'),select=document.querySelector('#degree-faculty'),out=document.querySelector('#degree-results'),count=document.querySelector('#degree-count');
  const rows=window.HBU_DEGREE_PROSPECTUS.faculties.flatMap(f=>f.departments.flatMap(d=>d.programmes.map(p=>({f,d,p}))));
  function update(){const q=input.value.trim().toLowerCase(),fid=select.value;const matches=rows.filter(x=>(!fid||x.f.id===fid)&&(!q||[x.f.name,x.d.name,x.p.id,x.p.title].some(t=>t.toLowerCase().includes(q))));count.textContent=matches.length>120?`Showing the first 120 of ${matches.length} matching programmes. Refine the search to narrow the list.`:`Showing ${matches.length} programme titles`;out.innerHTML=matches.slice(0,120).map(x=>{const sample=window.HBU_DEGREE_PROSPECTUS.sampleCurricula.some(c=>c.programmeId===x.p.id);return `<article class="card"><small><a href="#/academic-department/${x.d.id}">${esc(x.f.name)} · ${esc(x.d.name)} →</a></small><h2>${esc(x.p.title)}</h2>${sample?`<a class="ee-link" href="#/degree-programme/${x.p.id}">View programme subjects →</a>`:''}</article>`}).join('')+(matches.length>120?'<p class="muted">Refine the search to see more entries.</p>':'')||'<p>No proposed programmes match those filters.</p>';}
  input.oninput=update;select.onchange=update;update();
}
function readyModules(c){
  return c.modules.filter(m=>c.id==='EE101'||units[m.id]).length;
}
function hasFilm(c){
  return window.stories.some(e=>e.id.startsWith(c.id+'-'));
}
function courseCard({f,d,c}){
  const count=readyModules(c);
  const study=count===c.modules.length?'Start self-paced course':count?'Start self-paced study':'';
  const media=hasFilm(c);
  return `<a class="card" href="${route('course/'+c.id)}"><small>${f.icon} ${f.brand} / ${c.id}</small><span class="arrow">→</span><h2>${esc(c.title)}</h2><p>${esc(d.name)}</p><div class="meta"><span>${esc(c.level)}</span><span>${c.hours} hours</span><span>${count?count+' of '+c.modules.length+' modules ready':c.modules.length+' modules'}</span>${media?'<span>▶ Video</span>':''}</div><p class="path">${study||(media?'Watch a lesson':'Course outline')} →</p></a>`;
}
const courseView={q:'',faculty:'',level:'',study:false,video:false};
function bindCatalogue(){
  const el=id=>document.getElementById(id);
  const fields={q:'query',faculty:'faculty-filter',level:'level-filter',study:'self-study',video:'with-film'};
  function filter(){
    const terms=courseView.q.trim().normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().split(/\s+/);
    const matches=all.filter(({f,d,c})=>{
      if(courseView.faculty&&courseView.faculty!==f.id||courseView.level&&courseView.level!==c.level)return false;
      if(courseView.study&&!readyModules(c)||courseView.video&&!hasFilm(c))return false;
      const words=[f.brand,f.title,d.name,c.title,c.id,...c.modules.flatMap(m=>[m.title,...m.lessons.map(l=>l.title)])].flatMap(t=>[t,Gate.translate(t)]).join(' ').normalize('NFD').replace(/\p{M}/gu,'').toLowerCase();
      return terms.every(q=>words.includes(q));
    });
    el('results').innerHTML=matches.length?matches.map(courseCard).join(''):'<p class="empty">No courses match these filters. Clear a filter or try a different search.</p>';
    Object.assign(el('results-count').dataset,{total:matches.length,ready:matches.filter(x=>readyModules(x.c)).length});
    Gate.localize();
  }
  function bind(){
    for(const [key,id] of Object.entries(fields)){
      const node=el(id),prop=node.type==='checkbox'?'checked':'value';
      node[prop]=courseView[key];
      node[key==='q'?'oninput':'onchange']=()=>{courseView[key]=node[prop];filter()};
    }
    filter();
  }
  el('reset-courses').onclick=()=>{Object.assign(courseView,{q:'',faculty:'',level:'',study:false,video:false});bind();el('query').focus()};
  bind();
}
function render(){const [type,id,sub]=location.hash.replace(/^#\/?/,'').split('/');let html='';
Gate.leave();
const second=location.pathname==='/hbu';
document.body.classList.toggle('first-gate',!type&&!second);
document.body.classList.toggle('at-gate',!type&&second);
Gate.common();
if(!type)html=second?HBUEntrance.layout():Gate.layout();
else if(type==='campus-life')html=heading('HBU','Bayesian inference · The passing challenge',Gate.tx(44))+'<section class="read" lang="en"><p>An imagined future for our online university. How much evidence does one match provide about each player’s underlying completion probability?</p><video controls playsinline preload="metadata" style="width:100%" poster="assets/cinema/campus-life.png" src="assets/cinema/campus-life.mp4"><track kind="captions" label="English" srclang="en" src="assets/cinema/campus-life.vtt"></video><h2>Transcript</h2>'+"<p><strong>0:00</strong> Imagine a future campus for H B U. Today, our university is online. This is a dream of what might come next.</p><p><strong>0:10</strong> Can one match tell us who passes more reliably? Let's use Bayesian inference.</p><p><strong>0:18</strong> Leo completed eight passes. Ada completed six. But they faced different numbers of attempts.</p><p><strong>0:26</strong> We want each player's underlying success probability, not just their observed record.</p><p><strong>0:34</strong> Model each pass as a Bernoulli trial. Assume independent attempts at a constant probability per player.</p><p><strong>0:42</strong> Ada recorded six successes and two failures. Leo recorded eight successes and four failures.</p><p><strong>0:50</strong> For a completed pass, multiply the likelihood by the player's success probability, p.</p><p><strong>0:58</strong> For a miss, multiply by one minus p. Multiply these factors across attempts.</p><p><strong>1:06</strong> Check the replay. Defenders and passing distance can change the odds. Our model simplifies reality.</p><p><strong>1:14</strong> Choose independent uniform priors for both players. Each is a beta distribution with parameters one and one.</p><p><strong>1:22</strong> Add successes to the first parameter and failures to the second. Ada's posterior is beta seven, three.</p><p><strong>1:30</strong> Leo's posterior is beta nine, five. Notice how much the two probability densities overlap.</p><p><strong>1:38</strong> What's the probability that Ada's true completion rate exceeds Leo's? Compare the entire distributions.</p><p><strong>1:46</strong> At each possible Ada rate, weight her density by the probability that Leo's rate lies below it.</p><p><strong>1:54</strong> Integrate from zero to one. The result is about sixty-three percent. That's modest evidence for Ada.</p><p><strong>2:02</strong> How would your conclusion change if Ada attempted shorter passes? Design a model that accounts for distance and defensive pressure.</p><h2>Bayesian inference lab</h2><p>In this fictional match, Ada completed six passes and missed two. Leo completed eight and missed four. Assume independent players, with independent attempts conditional on each player’s fixed probability p. Start with independent Beta(1, 1) priors.</p><p>For s successes and f failures the likelihood is proportional to p<sup>s</sup>(1 − p)<sup>f</sup>. Multiplication by a Beta(α, β) prior gives a Beta(α + s, β + f) posterior. Derive both densities and compute the probability that Ada’s rate exceeds Leo’s.</p><details><summary>Compare your derivation</summary><p>Ada has a Beta(7, 3) posterior and Leo has Beta(9, 5). Integrate Ada’s density times Leo’s cumulative distribution from zero to one. The result is 811/1292, approximately 0.628. This describes uncertainty about which rate is larger. Ada’s posterior predictive probability of completing her next comparable pass is 7/10, a different quantity.</p></details><h2>Test the assumptions in Python</h2><p>Run this midpoint integration with 1,000 intervals. Then increase the count to 10,000 and check convergence. Change the symmetric prior from Beta(1, 1) to Beta(2, 2). Explain the effect of shrinkage on the comparison.</p><pre style=\"white-space:pre-wrap;overflow-wrap:anywhere\"><code>from math import comb\n\ndef density(x, a, b):\n    scale = (a+b-1)*comb(a+b-2, a-1)\n    return scale*x**(a-1)*(1-x)**(b-1)\n\ndef compare(k, n):\n    cdf = prob = 0.0\n    for i in range(n):\n        x = (i + 0.5)/n\n        da = density(x, 6+k, 2+k)/n\n        dl = density(x, 8+k, 4+k)/n\n        prob += da*(cdf + dl/2)\n        cdf += dl\n    return prob\n\nfor k in (1, 2):\n    print(k, compare(k, 10000))</code></pre><p>Extension · Specify a logistic regression with pass distance, defensive pressure and player identity. Which additional observations would you need before comparing the two players?</p></section>"+'<a class="cta" href="/hbu">'+Gate.tx(25)+' →</a>';
else if(type==='welcome')html=heading('HBU','One Spark. Five Questions.',Gate.tx(44))+'<a class="cta" href="/hbu">'+Gate.tx(25)+' →</a><section class="read" lang="en"><video controls playsinline preload="metadata" style="width:100%" poster="assets/welcome-cover.jpg" src="films/welcome.mp4"><track kind="captions" label="English" srclang="en" src="films/welcome.vtt"></video><h2>Transcript</h2>'+"<p><strong>0:00</strong> Imagine a town where the lights go out, just as the doors open for a community supper.</p><p><strong>0:08</strong> Meet Pip. One little spark, five big questions. Welcome to Hephzibah Behulah University.</p><p><strong>0:16</strong> First, the lights. Two identical lamps share a single path. What happens when Pip opens the switch?</p><p><strong>0:24</strong> Both go dark. Give each lamp its own branch, and one can shine while the other rests.</p><p><strong>0:32</strong> Now the bakery. Blue charges two euros per payment. Green charges two percent. Which costs less on a hundred and eighty euros?</p><p><strong>0:42</strong> Pay once, and Blue wins. Split it in two, and Blue charges four euros. Green still costs three euros sixty.</p><p><strong>0:51</strong> At eight, can Pip predict a sellout? A perfect score looks impressive. But wait. What's on that receipt?</p><p><strong>0:59</strong> Noon sales! Pip just peeked into the future. Use morning orders to predict. Save noon sales for checking.</p><p><strong>1:07</strong> On the road to supper, someone needs help. Remember the story Jesus told about a wounded traveller?</p><p><strong>1:15</strong> Two passed by. The Samaritan stopped, dressed his wounds, and paid for care. Who acted as a neighbour?</p><p><strong>1:23</strong> One more question. Can Pip turn an idea into German federal law with just one vote?</p><p><strong>1:31</strong> No. Look closer. The Bundestag debates, committees examine, and the Bundesrat has a role too.</p><p><strong>1:39</strong> Now the lights are on, the bread is warm, and there's room at the table. Which question stayed with you?</p><p><strong>1:47</strong> Choose a faculty. Open a course. Watch a lesson, pause at the puzzle, and put your idea to the test.</p><p><strong>1:55</strong> In Electrical Foundations, try the circuit in Adigun Simulator. Change a connection. Can you explain what happens?</p><p><strong>2:04</strong> Bring your first question to Hephzibah Behulah University. Follow the campus link below. We'll see you inside.</p>"+'</section><a class="cta" href="#/faculties">'+Gate.tx(35)+' →</a>';
else if(type==='faculties'){html=treeView();}
else if(type==='faculty'){const f=F.find(x=>x.id===id);if(!f)return missing();html=facultyHome(f);}
else if(type==='department'){const x=all.find(x=>x.d.id===id);if(!x)return missing();html=treeView(x.f,x.d);}
else if(['plan-department','plan-course','subject','video-plan'].includes(type)){
  html=HBUPlan.render(type,id,courseId=>!!find(courseId));
  if(!html)return missing();
}
else if(type==='catalogue'||type==='degree-catalogue'){html=degreeCatalogue();}
else if(type==='academic-department'){html=degreeDepartmentPage(id);}
else if(type==='degree-programme'){html=degreeProgrammePage(id);}
else if(type==='study-catalogue'){html=crumbs([['Courses']])+heading('COURSE EXPLORER','Find a course','Choose a course with self-study lessons to begin now, or explore the full catalogue.')+`<div class="filters"><input id="query" type="search" aria-label="Search courses" placeholder="Search by course, module or lesson…"><select id="faculty-filter" aria-label="Filter by faculty"><option value="">All faculties</option>${F.map(f=>`<option value="${f.id}">${f.brand}</option>`).join('')}</select><select id="level-filter" aria-label="Filter by level"><option value="">All levels</option><option>Foundation</option><option>Applied</option></select></div><div class="course-modes"><label><input id="self-study" type="checkbox">Available for self-study</label><label><input id="with-film" type="checkbox">Includes video</label><button id="reset-courses" type="button">Clear filters</button></div><p class="muted" id="results-count" role="status"></p><div id="results" class="grid"></div>`;}
else if(type==='course'){const x=find(id);if(!x)return missing();html=treeView(x.f,x.d,x.c);}
else if(type==='module'){const x=find(id),m=x?.c.modules.find(v=>v.id===sub);if(!m)return missing();html=crumbs([[x.f.brand,route('faculty/'+x.f.id)],[x.c.id,route('course/'+id)],[m.id]])+heading(m.id,m.title,m.outcome)+`<div class="split"><div class="box"><h2>Lessons and activities</h2>${m.lessons.map((l,i)=>`<a class="module" href="${route('lesson/'+id+'/'+l.id)}"><b>0${i+1}</b><span style="flex:1;color:var(--text)">${esc(l.title)}<br><small class="muted">${studyKind(l.id)}</small></span><span>Open →</span></a>`).join('')}</div><aside class="box"><h2>Study activity</h2>${units[m.id]?units[m.id].start:''}<p class="muted">Estimated study time · ${m.hours} hours</p><p class="muted">${esc(m.activity)}</p>${id==='EE101'?ModuleStudy.notes(m,x.c.modules.indexOf(m))+'<a class="cta" href="'+ModuleStudy.route(m)+'">Module assessment →</a>':''}</aside></div>`;}
else if(type==='lesson'){const x=find(id),m=x?.c.modules.find(v=>v.lessons.some(l=>l.id===sub)),l=m?.lessons.find(v=>v.id===sub);if(!l)return missing();const story=window.stories.find(e=>e.id===sub);html=`<button id="skip-outline" class="skip-outline">Skip to lesson</button><section class="study"><aside class="outline"><a href="${route('course/'+id)}">← ${esc(x.c.title)}</a><div class="eyebrow">COURSE OUTLINE</div>${x.c.modules.map(mod=>`<strong>${esc(mod.title)}</strong>${mod.lessons.map(lesson=>`<a href="${route('lesson/'+id+'/'+lesson.id)}">${esc(lesson.title)}</a>`).join('')}`).join('')}</aside><article class="lesson"><div><div class="path"><a href="#/faculty/${x.f.id}">${esc(x.f.brand)}</a> / <a href="#/department/${x.d.id}">${esc(x.d.name)}</a> / <a href="#/course/${id}">${id}</a> / <a href="#/module/${id}/${m.id}">${m.id}</a></div>${id==='EE101'&&m.id==='EE101-M2'?EE101.layout(m.lessons.indexOf(l)):id==='EE101'?ElectricalFoundations.layout(x.c.modules.indexOf(m)+1,m.lessons.indexOf(l)+1)+(sub==='EE101-M3-L3'?window.EE101Parallel.layout():''):units[m.id]&&!story?units[m.id].layout(m.lessons.indexOf(l)+1):story?filmLesson(story):`<h1>${esc(l.title)}</h1><div class="read"><h2>Study outline</h2><p>${esc(m.outcome)}</p><h3>Independent activity</h3><p>${esc(m.activity)}</p><h3>In your notebook</h3><p>${['Define the main terms in your own words. Cite the source you used and give an example.','Choose an example. Show each step and explain how you checked the result.','Change one assumption in your example. Predict what will change, then compare your prediction with the result.','Collect your work and sources. Identify one limitation and describe how you would address it.'][m.lessons.indexOf(l)]}</p><a class="ee-link" href="#/research">Organise your project evidence →</a></div>`}${facultyPractice(sub)}${unitAfter(x.c,m,l)}<a class="cta" href="${route('module/'+id+'/'+m.id)}">Back to module →</a></div></article></section>`;}
else if(type==='workshop'&&id==='EE101')html=ModuleStudy.workshop();
else if(type==='assessment'&&id==='EE101'){
 const c=find(id).c,i=c.modules.findIndex(m=>m.id===sub);
 if(i<0)return missing();
 html=ModuleStudy.assessment(c,i);
}
else if(type==='portfolio'&&id==='EE101')html=EE101Portfolio.layout();
else if(type==='assignment'&&id==='EE101')html=EELoadCase.layout();
else if(type==='practice'&&id==='EE101')html=SensorPractice.layout();
else if(type==='dashboard'){html=crumbs([['My study space']])+heading('MY STUDY SPACE','Continue learning','Open a lesson, run a calculation or pick up your saved work.')+`<div class="grid">
<a class="card" href="#/films"><h2>Watch a lesson</h2><p>Choose an animation or jump to a specific scene.</p></a>
<a class="card" href="#/practice/EE101"><h2>Sensor circuit challenge</h2><p>Connect all four modules and download your feedback.</p></a><a class="card" href="#/lesson/EE101/EE101-M2-L3"><h2>Electrical lab</h2><p>Predict a voltage, compare readings and record evidence.</p></a>
<a class="card" href="#/lesson/EE101/EE101-M2-L4"><h2>Open module 2 work</h2><p>Open your saved voltage divider file. For another module, use Open file in its lab or evidence tab.</p></a></div>
<div id="study-home"></div><div class="box"><h2>Keep your work</h2><p>Download your lab record before closing or refreshing this tab. Active members can track all 16 Electrical Foundations lessons in Member files. Your notes and measurements stay on your device unless you choose to upload a file.</p><button id="dashboard-account">How saving works</button> <button data-member>Member files</button></div>`;}
else if(type==='films'){
  const faculty=F.find(f=>f.id===id);
  if((id&&!faculty)||sub)return missing();
  const trail=faculty?[['Animated lessons','#/films'],[faculty.brand]]:[['Animated lessons']];
  html=crumbs(trail)+heading('THE SCREENING ROOM',faculty?faculty.brand+' films':window.stories.length+' stories across '+F.length+' faculties',
    'Watch a film here or on YouTube. Open its lesson for the transcript and practice, or choose a module to study the full topic.')+gallery(true,faculty);
}
else if(type==='library'){html='<a class="ee-link" href="#/films">Watch animated lessons →</a>'+crumbs([['Library']])+heading('KNOWLEDGE COMMONS','Read. Watch. Investigate.','The University library connects subjects and sources to its primary YouTube video classroom.')+`<div class="grid"><a class="card" href="#/catalogue"><h2>Subject collections</h2><p>Browse the course catalogue by faculty or subject.</p></a><a class="card" href="https://www.youtube.com/@HephzibahBehulahUniversityHQ" target="_blank" rel="noopener"><h2>YouTube learning channel →</h2><p>Explore all five Hephzibah Behulah University faculty playlists.</p></a><a class="card" href="#/lesson/EE101/EE101-M2-L1"><h2>Electrical Foundations</h2><p>Watch the lesson and follow the calculations in the lab.</p></a></div>`;}
else if(type==='research'){html=crumbs([['Research & projects']])+heading('RESEARCH & PROJECTS','Build your portfolio','Use these questions to organise your research and document your work.')+`<div class="grid">${[
['01 · Question','What can you investigate with the time and materials available? Set a clear boundary for the project.'],
['02 · Sources','Record each author, title, date and link. Explain which claims each source supports.'],
['03 · Method','What did you measure or compare? Write the steps so another person could repeat them.'],
['04 · Results','Keep the original files. Use units, label your figures and record any unexpected observations.'],
['05 · Reflection','Where could your method fall short? Describe what you would change next time.'],
['06 · Sharing','Remove personal details and obtain permission before sharing anyone else’s work.']
].map(([t,p])=>`<div class="card"><h2>${t}</h2><p>${p}</p></div>`).join('')}</div>`;}
else if(type==='verify')html=CertificateCheck.layout();
else if(type==='support'){html=crumbs([['Study help']])+heading('STUDY HELP','Using the campus','Choose a topic for instructions.')+`<div class="grid">
<a class="card" href="#/films"><h2>Videos and transcripts</h2><p>Choose Play to watch. Select Open lesson and expand the timed transcript to read at your own pace.</p></a>
<a class="card" href="#/lesson/EE101/EE101-M2-L4"><h2>Restore your readings</h2><p>Choose Open file and select the JSON file you downloaded from the lab. If a file fails to open, your current notes stay in place.</p></a>
<a class="card" href="#/"><h2>Motion and contrast</h2><p>Use the pause button in the header to stop background movement. Use the circle beside it to switch between light and dark themes.</p></a></div>
<div class="box"><h2>Study access</h2><p>You can study without an account. Formal enrolment is closed. Independent study does not earn academic credit or a certificate.</p><a class="ee-link" href="#/verify">Verify a certificate →</a></div>`;}
else return missing();
app.innerHTML=(type==='lesson'||!type)?html:`<section class="container">${html}</section>`;
if(!type){Gate.mount(second);if(second)HBUEntrance.mount()}
document.title=!type?(second?'Campus cinema · Hephzibah Behulah University':'Hephzibah Behulah University'):(app.querySelector('h1')?.innerText.replace(/\s+/g,' ').trim()||'Campus')+' · Hephzibah Behulah University';
if(type==='study-catalogue')bindCatalogue();
if(type==='catalogue'||type==='degree-catalogue')bindDegreeCatalogue();
if(type==='assessment'&&id==='EE101')ModuleStudy.mount(find(id).c.modules.findIndex(m=>m.id===sub));
if(type==='workshop'&&id==='EE101')ModuleStudy.wireWorkshop();
if(type==='lesson'&&id==='EE101'){
 const c=find(id).c,i=c.modules.findIndex(m=>m.lessons.some(l=>l.id===sub));
 app.querySelector('.lesson h1').insertAdjacentHTML('afterend',ModuleStudy.notes(c.modules[i],i));
}
if(type==='practice'&&id==='EE101')SensorPractice.mount();
if(type==='portfolio'&&id==='EE101')EE101Portfolio.mount();
if(type==='assignment'&&id==='EE101')EELoadCase.mount();
if(type==='verify')CertificateCheck.mount();
if(type==='lesson'&&id==='EE101'&&/^EE101-M2-L[1-4]$/.test(sub)) EE101.mount(Number(sub.slice(-1))-1);
if(type==='lesson'&&id==='EE101'&&/^EE101-M[134]-L[1-4]$/.test(sub)) ElectricalFoundations.mount(Number(sub.split('-')[1].slice(1)),Number(sub.slice(-1)));
if(type==='lesson'&&id==='EE101'&&sub==='EE101-M3-L3')window.EE101Parallel.mount();
if(type==='dashboard'||(id==='EE101' && (type==='course'||type==='lesson'))) EEStudyPlan.mount();
if(type==='lesson')units[sub?.split('-L')[0]]?.mount();
if(document.querySelector('#review')) attachReview(window.stories.find(e=>e.id===sub));
Gate.localize();
const target=app.querySelector('.tree .branch:last-of-type .lesson-feature')||[...app.querySelectorAll('.tree .branch')].pop();
if(target && innerWidth<=840)target.scrollIntoView({block:'start'});else window.scrollTo(0,0);
if(type==='lesson'||type==='welcome')enableTranscriptNavigation(app);
if(type==='lesson'){
  addLessonPlaylist(sub,find(id).f);
  const title=app.querySelector('.lesson h1');
  title.tabIndex=-1;
  title.focus({preventScroll:true});
  document.querySelector('#skip-outline').onclick=()=>{title.focus();title.scrollIntoView({block:'center'})};
}
if(target){const active=app.querySelectorAll('.folder[aria-current]');active[active.length-1]?.focus({preventScroll:true});}
}
function missing(){app.innerHTML='<section class="container"><h1>That page was not found.</h1><a href="#/faculties">Return to faculties →</a></section>'}

const modal=document.querySelector('#modal');
function account(){
  document.querySelector('#modal-content').innerHTML='<h2 id="saving-title">Save your lab work</h2><p>In the EE101 lab, choose Download file to keep your notes and readings on your device. Save before refreshing or closing the tab.</p><p>To continue later, open the Evidence tab and select Open file. Choose your saved JSON file. Active members can also open Member files in My study space to save or download a private cloud copy.</p><a class="cta" href="#/lesson/EE101/EE101-M2-L4">Open evidence →</a>';
  modal.querySelector('a').onclick=()=>modal.close();
  modal.showModal();
}
document.querySelector('#account').onclick=account;document.querySelector('#close').onclick=()=>modal.close();document.querySelector('#theme').onclick=()=>Gate.setTheme(document.body.classList.contains('light')?'dark':'light');document.querySelector('#motion').onclick=e=>{const paused=document.body.classList.toggle('paused');e.currentTarget.textContent=paused?'▷':'II';Gate.localize()};document.querySelector('#search').onclick=()=>{location.hash='/catalogue';setTimeout(()=>document.querySelector('#query')?.focus(),0)};document.addEventListener('click',e=>{if(e.target.id==='dashboard-account')account()});document.querySelector('#campus-language').onchange=e=>Gate.selectLanguage(e.target.value);
window.addEventListener('hashchange',render);render();

function facultyPractice(id){
  const cards={
  "EE101-M4-L1": [
    "Can two displays agree?",
    "The fictional meter in the film allows ±(0.5% of the reading + two counts). With 0.01 V per count, 4.00 V gives 0.020 V + 0.020 V = 0.040 V. The interval spans 3.960 V to 4.040 V.",
    "A second reading is 4.10 V under the same conditions. Could both readings come from the same constant voltage within these limits?",
    "No. The second limit is 0.0205 V + 0.020 V = 0.0405 V. Its lower edge is 4.0595 V, above 4.040 V. The intervals do not overlap. Recheck the assumptions before drawing conclusions about the instrument."
  ],
  "PO101-M2-L1": [
    "Can the editor print that headline?",
    "A fictional German federal bill would change a reporting deadline from ten days to seven. A Bundestag committee recommends eight days. An editor writes “Eight-day deadline now in force.”",
    "What can the editor accurately report at this point?",
    "“Committee recommends eight-day deadline.” The Bundestag still has to consider the proposal in plenary. The Bundesrat’s role depends on the type of bill. Countersignature, presidential signature, publication and entry into force also remain."
  ],
  "TR102-M3-L1": [
    "When does splitting a payment cost more?",
    "A bakery has €184. Blue charges €2 per payment. Green charges 2% each time. For one €180 order Blue charges €2 and Green charges €3.60. Split that order into two €90 payments and Blue charges €4 in total. Green still charges €3.60.",
    "Try a €150 order in three equal payments. Which plan leaves more of the €184? What changes if you pay once?",
    "Three €50 payments cost €156 with Blue and €153 with Green. That leaves €28 or €31. Green wins by €3. For one payment Blue costs €152 and Green costs €153. Paying the flat fee just once can change the choice. These offers are fictional."
  ],
  "AI103-M4-L1": [
    "Can the bakery see noon at eight?",
    "At 08:00, predict a sellout by noon if at least 12 of 20 rolls are preordered. With 12 preorders and 19 sales by noon, that rule gives a false alarm. With 10 preorders and 20 sales, it misses a sellout. The noon total is for checking predictions later.",
    "Friday starts with 11 preorders. The last roll sells at 11:47. Could the model use that timestamp at 08:00? If it previously got two of four days right, what is its new score?",
    "The timestamp arrives after the decision. Even knowing that it exists gives away the outcome. Eleven is below 12, so the rule predicts rolls left and misses the sellout. Two correct out of five gives 40%."
  ],
  "EV101-M3-L1": [
    "Who acted as a neighbour?",
    "Read Luke 10:29–37. The opening question asks who counts as the lawyer’s neighbour. In verse 36 Jesus asks which traveller acted as a neighbour to the injured man. Look for actions that explain the shift.",
    "Find one act of mercy on the road and another that continued after the journey. How do they support the answer in verse 37?",
    "The Samaritan bandaged the man’s wounds on the road. At the inn he paid for continued care and offered to cover further costs. Both actions show why the lawyer identifies the one who showed mercy."
  ]
};
  if(!Object.hasOwn(cards,id))return "";
  const [title,example,question,answer]=cards[id].map(esc);
  return `<section class="read faculty-practice"><h2>${title}</h2><p>${example}</p><h3>Try it yourself</h3><p>${question}</p><details><summary>Check your reasoning</summary><p>${answer}</p></details></section>`;
}
