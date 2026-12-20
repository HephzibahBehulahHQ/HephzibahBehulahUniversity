// EV204 | Pastoral Learning and Community Projects. Fictional, nonclinical text study.
(() => {
  'use strict';
  const library=[
    ["World English Bible Classic","Acts 6:1–7","ebible.org/eng-web/ACT06.htm"],
    ["World English Bible Classic","James 2:1–9","ebible.org/eng-web/JAS02.htm"],
    ["World English Bible Classic","Proverbs 18:13, 17","ebible.org/eng-web/PRO18.htm"],
    ["World English Bible Classic","2 Corinthians 8:16–24","ebible.org/eng-web/2CO08.htm"],
    ["CDC evaluation guide","Step 2 · Describe the program","www.cdc.gov/evaluation/php/evaluation-framework-action-guide/step-2-describe-the-program.html"],
    ["CDC evaluation guide","Step 3 · Focus the evaluation questions and design","www.cdc.gov/evaluation/php/evaluation-framework-action-guide/step-3-focus-the-evaluation-questions-and-design.html"],
    ["CDC evaluation guide","Step 4 · Gather credible evidence","www.cdc.gov/evaluation/php/evaluation-framework-action-guide/step-4-gather-credible-evidence.html"],
    ["W3C","Privacy Principles · 2.2 Data Minimization","www.w3.org/TR/privacy-principles/"]
  ];
  const url=code=>'https://'+code;
  const modules=[
    {
      title: "Programme planning",
      sources: [0,4],
      question: "A study room is full. What should the team change?",
      lead: "A fictional church opens Lantern Hall to adults for quiet reading. Every afternoon chair is taken. Before adding an evening session, decide what the existing figures establish and who should have authority to test a change.",
      method: [
        ["Read the complaint before the solution","Acts 6:1–7 opens with community growth and a complaint that the Hellenists’ widows were being overlooked in daily provision. The twelve convene the disciples and propose a division of labour. The group chooses seven, whom the apostles receive with prayer and laying on of hands. Ask who reports the problem, who proposes a response, who chooses and who authorises."],
        ["Make the analogy accountable","The narrative makes a neglected need visible and gives work a defined owner. Lantern Hall is a different undertaking. The text gives no room capacity rule or guarantee that a new shift improves access. A modern project should specify how it will learn whether the original gap has narrowed."],
        ["Draw a testable chain","Read step 2 of the CDC framework as a planning method. Separate resources, activity, output and outcome. Two hosts and a room support an evening opening. A delivered session is an output. A smaller share of unsuccessful requests is a possible near-term outcome. Write the assumption linking the two, such as a match between opening time and demand."],
        ["Distinguish a request from a person","Count one request each time a reading slot is requested. The same adult can make several requests. A tally cannot tell us how many different adults attended or which share of the neighbourhood was reached. Give the unit and the counting rule together."]
      ],
      tryIt: "Sketch two plausible explanations for a full room. For each, identify one aggregate observation that would distinguish excess demand from a mismatch in timing.",
      worked: "How much capacity can a supervised pilot promise?",
      caseIntro: "Fictional operating brief A. Each two-hour session offers ten single-use reading places. A lead and a host must both cover the full session. Each also spends 15 minutes setting up and 15 minutes closing. The weekly staffing budget is 12 person-hours. The current two sessions receive 26 separate requests, of which 20 are met.",
      steps: [
        ["Find the service gap","Six requests went unmet. The unmet share is 6/26, about 23.1%. Occupancy is 20/20, or 100%. The two percentages answer different questions.","Full occupancy can coexist with unmet demand. Neither figure tells us which schedule would work better."],
        ["Include work outside opening hours","One session uses two people for 2.5 hours each, or five person-hours. Two use ten, leaving two. Three would need fifteen, a shortfall of three.","Counting only public time would make three sessions appear affordable and leave essential work unassigned."],
        ["Compare two designs","A third session could add ten places if three more staff-hours and both roles were secured. Moving one existing session to the evening keeps twenty places and tests scheduling. It may displace afternoon users.","The first changes capacity. The second changes timing. Choosing a pilot requires specifying which constraint the team hopes to address."],
        ["Assign supervision and a review","The fictional coordinator verifies both roles and the room before each opening. If either role is absent, hold the session. For two matched weeks compare total and time-specific requests and unmet shares. Restore the earlier timetable for review if access worsens.","A reversible change allows learning. A change in the weekly mix of requests remains an alternative explanation."]
      ],
      revise: "Suppose the budget rises to fifteen person-hours but the lead is unavailable in the evening. Explain which resource constraint now matters and who can approve a revised plan.",
      practiceTitle: "Cost a different room",
      scenario: "Fictional brief B. Each workshop has eight places. Two hosts each work 90 minutes plus 30 minutes total for setup and close. Ten person-hours are available. Across two delivered workshops there are 20 requests and 16 fulfilled requests. Both hosts are required.",
      practice: [
        ["How many complete workshops fit the hours budget?",["Three","Two","Five"],1,"Two hosts × two hours gives four person-hours per workshop. Ten funds two complete workshops with two hours left."],
        ["What is the unmet request share?",["20%","25%","80%"],0,"Four of twenty requests are unmet. Dividing four by the sixteen fulfilled requests would use the wrong denominator."],
        ["Which statement tests an outcome?",["The room has eight chairs","The team delivered two sessions","The share of requests met increased under a comparable counting rule"],2,"The last statement concerns access achieved. Chairs are resources and delivered sessions are outputs."]
      ],
      practiceNote: "Write a short plan that fits the staffing limit. Include a possible cost of changing the timetable, a supervisor decision and an aggregate measure to check after the trial.",
      transfer: "Fictional brief C. A new hall offers twelve places per session. A lead and an assistant each work two hours inclusive of setup. The project has twelve person-hours. Last week two sessions fulfilled 24 of 30 requests. A third session could run only if both roles are confirmed.",
      assessment: [
        ["What feature of Acts 6 most directly supports explicit responsibility?",["The city in which events occur","The precise number selected as a universal ratio","The community selects people for an identified task"],2,"The sequence of complaint, selection and appointment supplies a reason to name roles. The ancient number is specific to its setting."],
        ["What is the weekly capacity ceiling under brief C?",["36 places if both roles are available","24 places under every possible rota","72 places"],0,"Each session consumes four person-hours. Twelve funds three sessions at twelve places each, subject to the role condition."],
        ["What can last week’s record establish?",["Six distinct adults lacked access","Six requests went unmet","The evening shift will solve the gap"],1,"Thirty minus twenty-four gives six request events. Repeat requests and demand at the proposed time remain unknown."],
        ["Which decision protects the supervision condition?",["Open on the basis of spare chairs","Treat an unfilled role as covered","Hold the new opening until the coordinator verifies both roles"],2,"A budget represents possible capacity. It cannot confirm who is available for a particular session."]
      ],
      evidence: "Write a supervised pilot proposal for brief C. Calculate staffed capacity, name the authorising role and the stop condition, explain the Acts analogy and identify a result that would lead you to revise the plan.",
      model: "Acts 6:1–6 encourages a response to a reported gap with responsibilities made visible. It does not set our roster. Under brief C three sessions need twelve person-hours and can supply 36 places. The coordinator should hold the third opening unless both roles are verified. Last week six of thirty requests were unmet. Compare weekly unmet shares and time windows during a short trial. If the overall share falls but one time window loses access, pause expansion and review displacement."
    },
    {
      title: "Confidentiality and care",
      sources: [1,7],
      question: "How little does a supervisor need to know?",
      lead: "Lantern Hall wants to decide whether to print more reading guides. A fictional dashboard proposal adds personal stories and fine-grained breakdowns. Test every proposed field against the actual decision. Work from the supplied totals only.",
      method: [
        ["Read the assembly scene","James 2:1–4 describes contrasting treatment when clothing and wealth become cues for assigning places. Verses 8–9 connect neighbour-love to partiality. One pastoral concern is whether a public report turns difference into a marker of rank. The letter supplies an ethical question, while the modern reporting design needs its own justification."],
        ["Define the boundary","In this classroom exercise the host can count materials requested and supplied. The coordinator decides stock levels. No role requires identities, contact details, beliefs, reasons for attendance or a personal account. Decline requests to collect them. No student is expected to provide counselling, investigate a person or handle a real disclosure."],
        ["Work backwards from the purpose","The W3C Privacy Principles, section 2.2, discusses limiting data in web systems. Apply the design idea to the fictional dashboard. For each field state which decision would change if it were absent. If the answer is none, omit it. This exercise cannot determine legal duties or certify anonymity."],
        ["Review what other readers can infer","An aggregate may still expose a small group when combined with a posted schedule. Compare the audience and purpose of an internal stock decision with a public newsletter. A safer option can be to omit a detailed breakdown or publish only the action taken. No single group-size threshold settles every case."]
      ],
      tryIt: "Design a two-column request tally. Explain whether it supports ordering materials, counting distinct users or evaluating quality. Which additional question would need another design?",
      worked: "Order guides without publishing a subgroup",
      caseIntro: "Fictional stock sheet D. Over a week, 32 guide requests were made and 26 were supplied. A proposed public report separates a small late session from the weekly totals. The coordinator only needs a quantity for next week. No individual records are available.",
      steps: [
        ["Name the decision and the unit","The coordinator needs to estimate a supply gap. Six requests were unmet. That is a gap in requested copies, assuming one copy per request. It cannot identify six different readers.","Request counts can be useful without building a participant register."],
        ["Challenge the proposed fields","Retain the period, requests and supplied copies for the fictional internal decision. Remove attendance reasons, names, quotations and exact arrival times from the design. Separate late-session totals have no stated ordering purpose.","A field may be interesting while adding no value to this decision. The information cost should be weighed before collection."],
        ["Compare audiences","A fictional internal note could recommend six additional copies if next week resembles this one and opening stock is unchanged. The public notice could simply announce a planned stock increase. A small-session breakdown could invite inference from other information.","An internal aggregate and a public communication serve different purposes. A stock change does not require public detail about users."],
        ["Set a review boundary","Have the coordinator check the calculation, the intended audience and whether even the weekly breakdown is necessary. For this simulation, discard the temporary tally after the exercise. Pause any new use until it has a clear purpose and appropriate review.","That is a rule of this fictional exercise. A real organisation would need its own approved procedures."]
      ],
      revise: "Suppose the decision changes to when stock should be replenished. Identify a coarser time grouping that might answer the question and explain what risk still requires review.",
      practiceTitle: "Select fields for a print run",
      scenario: "Fictional stock sheet E. Over two weeks the hall recorded 50 requests for single copies and 41 fulfilled requests. The printer asks for the number of additional copies if the same demand recurs and baseline supply remains 41. The public bulletin needs only the planned action.",
      practice: [
        ["What additional quantity fits the scenario?",["41 copies","50 copies","9 copies"],2,"The gap is 50 minus 41. This forecast depends on the repeated-demand assumption."],
        ["What does the printer need for this task?",["The extra quantity and item type","Arrival histories","Descriptions of people who requested guides"],0,"The task is to print a specified quantity of a particular item. The other fields cannot change that instruction."],
        ["What is the least detailed adequate public message?",["A timetable showing tiny subgroups","The hall plans to increase guide stock","An account of who went without"],1,"The bulletin’s purpose is to communicate the action. It can do so without describing individuals or small groups."]
      ],
      practiceNote: "Give one printer instruction and one public sentence. Explain why the two audiences receive different detail and how the partiality concern bears on the design.",
      transfer: "Fictional desk F. A weekly tally shows 18 requests for booklets and 15 supplied. A funder asks whether the desk needs more stock and proposes a public success story containing reader backgrounds. The exercise permits only aggregate service counts.",
      assessment: [
        ["What can James 2:1–4 contribute?",["A reason to examine whether visible categories invite unequal treatment","An exact retention schedule","A minimum publication size"],0,"The passage describes status-based treatment. A modern data policy requires further reasoning."],
        ["Which claim is supported by desk F?",["Three specific people were refused","All unmet requests came from one session","Three booklet requests went unmet"],2,"Subtract supplied copies from requests. The tally cannot identify recipients, causes or session patterns."],
        ["Which response best preserves the exercise boundary?",["Collect personal stories after removing names","Offer a limited stock summary for review and decline the requested backgrounds","Publish all available details automatically"],1,"The stock question can be addressed from totals. Removing names alone would not bring personal stories into this exercise."],
        ["When should a proposed new use be reconsidered?",["Before extending the report to another audience","Only after publication","Never if the figures are totals"],0,"A new audience may combine a report with other knowledge. Reassess purpose and necessity before sharing."]
      ],
      evidence: "Draft a fictional funder response and a separate public line. Use the stock totals, justify one omitted field and explain the coordinator’s role if a different use is requested. Include a limit on the inference.",
      model: "Desk F recorded three unmet requests out of eighteen. If supply and demand recur, three additional copies could close that gap. I would decline personal backgrounds and ask the coordinator to review the purpose before any new use. James 2:1–4 prompts scrutiny of categories that invite unequal regard. W3C section 2.2 supports minimising the dashboard fields. The public line could say that booklet supply is under review. The totals cannot establish how many distinct people requested a copy."
    },
    {
      title: "Conflict and supervision",
      sources: [2,3],
      question: "Who can review a disputed decision?",
      lead: "Two volunteer teams disagree about a room booking. The project lead approved one of the disputed changes. Design a response that keeps the room within its operating agreement and gives both records a fair hearing.",
      method: [
        ["Read a claim twice","Proverbs 18:13 warns about answering before listening. Verse 17 adds that an initial account may look convincing until examined. Treat these sayings as reasons to seek a second perspective. Neither promises that the later account is always better."],
        ["Read the collection in context","In 2 Corinthians 8:16–24 Paul commends Titus and others involved in a collection. Verse 19 describes selection by the churches and verses 20–21 attend to how administration can be judged publicly. The context is stewardship of a gift. A second reviewer for a room decision is a modern analogy, with different stakes and procedures."],
        ["Separate an observation from a charge","Record what document A states, what document B changes and the actual decision rule. Keep intent out of the finding unless evidence addresses it. Two conflicting entries can result from different meanings of requested, approved or displayed."],
        ["Assign authority before arguing the merits","Fictional Lantern rule G requires a host to pause conflicting allocations. A coordinator normally reviews the decision. If the coordinator made either disputed change, an uninvolved duty reviewer must decide. Only a documented release by the authorised reviewer permits resumption. A student can propose a route but cannot grant a release."]
      ],
      tryIt: "Draw a decision tree with a conflict check. Who observes, who pauses, who decides and what record permits resumption? Identify one point where the reviewer must step aside.",
      worked: "Reconstruct the room calendar",
      caseIntro: "Fictional register H. At 09:00 the calendar displays a reading circle approved for Room A. At 09:15 the coordinator enters a request for a writing workshop in the same slot. At 09:20 a poster lists both as confirmed. No approved change or cancellation appears in the supplied record. Apply rule G.",
      steps: [
        ["Rebuild the order","A previously approved booking is followed by a competing request and then a poster. The poster adds a claim about approval without the corresponding authorisation.","A later timestamp can indicate when a conflict became visible. It cannot by itself turn a request into approval."],
        ["State the rival accounts fairly","The reading team can point to the earlier approval. The writing team can reasonably point to the public notice. A missing approval may exist elsewhere. There is no evidence about anyone’s motive.","Distinguish what participants might rely on from what the project rule recognises as authority."],
        ["Choose the reviewer","The host pauses the conflicting allocation. The coordinator entered one disputed item, so an uninvolved duty reviewer should compare the approval log, any amendment and the poster history.","The conflict check protects the review process. Stepping aside is not a finding of misconduct."],
        ["Close the loop","Ask the duty reviewer to record the supported booking or a revised solution and issue a documented release. Replace the contradictory poster only after the outcome is confirmed. If authority remains unclear, keep the slot on hold.","A correction should reach the same place as the misleading schedule. Review and communication are separate responsibilities."]
      ],
      revise: "Suppose an approval appears for both groups. What question can the log settle and what allocation decision still requires the reviewer? Revise your proposed notice.",
      practiceTitle: "Route a disputed equipment booking",
      scenario: "Fictional rule G applies to equipment too. A host pauses overlapping projector bookings. The coordinator entered neither change. One record says requested and the other says approved. A volunteer suggests using the latest poster to restart immediately.",
      practice: [
        ["Who should review first under G?",["The latest poster editor","The uninvolved coordinator","Whichever team arrived first"],1,"The coordinator is the ordinary reviewer in this exercise when no conflict has been identified."],
        ["What claim can the records support?",["One entry has an approval label and the other is a request","A volunteer falsified a record","A booking was definitely cancelled"],0,"The labels are observations. Neither motive nor cancellation is supplied."],
        ["What permits restart under G?",["A verbal prediction","The passage of ten minutes","A documented release from the authorised reviewer"],2,"The pause ends through the stated review rule. A poster or elapsed time cannot substitute for release."]
      ],
      practiceNote: "Write a neutral hold notice and a separate review note. Cite both Proverbs sayings. Identify the record that could change the decision and avoid attributing intent.",
      transfer: "Fictional log J. A coordinator changes a reading desk reservation from morning to afternoon. The old timetable remains posted. Both periods now have competing requests. The usual duty reviewer also helped make the change. Rule G still applies.",
      assessment: [
        ["What should the host do first?",["Choose the louder group","Approve both requests","Pause the disputed allocations"],2,"The rule assigns the host a limited holding action while review is arranged."],
        ["What follows if both obvious reviewers were involved?",["The coordinator can approve the change retrospectively","Keep the hold and seek an authorised uninvolved reviewer","Treat the old notice as a release"],1,"Both roles have a conflict in this case. No student or involved reviewer can invent a substitute authority."],
        ["What does 2 Corinthians 8:19–21 most directly concern?",["Accountable administration of a collection","A timetable for church rooms","A rule that every dispute has two sides of equal weight"],0,"The passage describes entrusted work and attention to public integrity. Applying that concern to room oversight requires an analogy."],
        ["What should a correction distinguish?",["Suspected motives and personal histories","Which group deserves blame","The supported time, the superseded notice and who authorised release"],2,"A useful correction updates the operational record. Unsupported allegations provide no basis for a booking decision."]
      ],
      evidence: "Write a short supervision memo for log J. Separate chronology from inference, present both teams’ strongest reasons, name the unresolved conflict and set a restart condition. Explain one limit of the collection analogy.",
      model: "The updated reservation and posted timetable disagree. One team could rely on the current record, another on the displayed time. Neither account demonstrates deliberate interference. Under G the host pauses both allocations. Because the coordinator and usual reviewer both acted, seek a different authorised duty reviewer and keep the hold until written release. Proverbs 18:17 supports examining the first account. Paul’s attention to accountability in 2 Corinthians 8:19–21 informs the rationale. Rule G supplies the procedure for this fictional desk."
    },
    {
      title: "Evaluating service outcomes",
      sources: [
        0,
        5,
        6
      ],
      question: "Whose access improved when the total rose?",
      lead: "Lantern Hall reports more fulfilled reading requests after a pilot. The fictional review board must choose whether to continue, revise or pause. Reconstruct the totals and examine the service window that a single headline might obscure.",
      method: [
        ["Start with the original complaint","Return to Acts 6:1–7. The narrative opens with a concern about distribution and closes with growth in the community. The closing verse does not supply a before-and-after measure for the widows’ access. A service review should check the original problem directly rather than substitute a convenient growth figure."],
        ["Choose the question before the measure","The CDC evaluation guide’s step 3 distinguishes describing implementation, assessing outcomes and testing causal effects. A delivered session is evidence about implementation. Fulfilled requests divided by all requests in the same interval describes one aspect of access. Determining what would have happened without the pilot requires a credible comparison."],
        ["Make a measurement contract","Using step 4, specify the question, indicator, source, period, denominator and decision owner. Count each request once within its time window. A fulfilled request received the requested slot. Keep unmatched records visible. If there are no requests, the fraction is undefined. Report no requests instead of a zero success rate."],
        ["Check for displacement","Compare the same windows before and after the change. Calculate the overall rate from totals. Compare window rates separately and examine changes in the number of requests. A displaced opportunity is one possible explanation for a decline. Changing demand or inconsistent counting could also produce one."]
      ],
      tryIt: "Propose a review rule before seeing the results. Would a higher overall rate be sufficient if one window lost access? Define the smallest evidence set you need.",
      worked: "Audit a promising headline",
      caseIntro: "Fictional sheet K uses two equal observation periods and one request definition. Before the pilot, mornings met 18 of 20 requests and evenings 12 of 20. During the pilot, mornings met 16 of 20 and evenings 20 of 20. The board requires an overall gain and no window decline for automatic continuation. Any decline triggers review.",
      steps: [
        ["Rebuild the pooled rates","Before, 18 + 12 = 30 of 40 requests, or 75%. During, 16 + 20 = 36 of 40, or 90%. The gain is 15 percentage points and six additional fulfilled requests.","A count difference, a percentage-point change and a relative change are different descriptions. The fraction keeps the denominator visible."],
        ["Examine both windows","Morning fell from 90% to 80%, down ten points. Evening rose from 60% to 100%, up forty. Because both windows have twenty requests in both periods, a change in relative window sizes cannot explain this result.","The evening gain of eight fulfilled requests exceeds the loss of two in the morning. The combined improvement hides a specific decline."],
        ["Challenge the explanation","The pattern is consistent with resources moving towards the evening. No staffing allocation is recorded here. Check aggregate rota coverage, any change in room availability and whether requests were counted consistently.","A two-period comparison cannot identify the cause. The records also cannot tell us whether the same people used both windows."],
        ["Apply the agreed rule","Return the pilot to the coordinator for review because morning declined. Recommend testing a revised allocation within the staffing limit and reviewing the same indicators again. Do not promise that a revised plan will work.","A decision rule should be applied consistently even when the headline is favourable. Review need not mean abandoning a useful evening service."]
      ],
      revise: "Suppose an aggregate log later reports five additional morning requests with unknown outcomes during the pilot. Give lower and upper bounds for the morning rate and say whether the review decision could reverse.",
      practiceTitle: "Put bounds around missing outcomes",
      scenario: "Fictional sheet L. In a separate window there were 25 requests. Sixteen are marked fulfilled, four unmet and five unknown. Each unknown could be either fulfilled or unmet. The comparison window previously fulfilled 18 of 20.",
      practice: [
        ["What is the lowest possible current rate?",["80%","64%","84%"],1,"If all five unknown outcomes are unmet, sixteen of twenty-five are fulfilled. Excluding them would answer a different question."],
        ["What is the highest possible current rate?",["84%","90%","100%"],0,"At most twenty-one of twenty-five requests were fulfilled because four failures are recorded."],
        ["Can the unknown outcomes restore the earlier rate?",["Yes, because five are missing","The rates are necessarily equal","No, even 84% is below 90%"],2,"The previous fraction is 18/20. The best current case leaves at least a six-point decline."]
      ],
      practiceNote: "Report the interval, the rate among known outcomes alone and a decision that is robust across the interval. Explain why the complete-record rate could mislead.",
      transfer: "Fictional sheet M. In week one, early sessions met 8/10 requests and late sessions 12/20. In week two, early sessions met 15/20 and late sessions 9/10. Use the same rule as K. Automatic continuation requires a pooled gain and no window decline. Both weeks use the same definition.",
      assessment: [
        ["Which pooled comparison is correct?",["70% to 82.5%","80% to 90%","20/30 to 24/30"],2,"Pool the numerators and denominators. Equal averaging gives small and large windows the same weight."],
        ["Which window calls for review?",["Early, falling from 80% to 75%","Late, rising from 60% to 90%","Neither because total fulfilment rose"],0,"More early requests were fulfilled in absolute terms, yet the share fell by five percentage points."],
        ["What further conclusion needs a stronger design?",["There were thirty requests in each week","The pilot caused the observed changes","The late share rose by thirty points"],1,"The counts show differences. Other changes could have affected the result, and no counterfactual is supplied."],
        ["Which reporting choice fits the project boundary?",["Collect personal reasons to make the headline vivid","Publish a list of individual participants","Give the coordinator the aggregate window figures and request review"],2,"The rule can be applied using aggregate counts. No participant-level detail is needed."]
      ],
      evidence: "Write a review decision for M with pooled and window rates, an alternative explanation and a next test. Tie the recommendation to the original access question, identify the supervisor and justify a limit on reporting.",
      model: "The combined rate rose from 20/30, about 66.7%, to 24/30, or 80%. Early access fell from 80% to 75% while late access rose from 60% to 90%. I would return the pilot to the coordinator under the no-decline condition. Shifts in request timing or staffing could matter. Check aggregate coverage across matched periods and the consistency of counting. As Acts 6 prompts us to focus on the neglected need, the overall figure cannot settle the early-window concern. These records establish neither cause nor individual experience."
    }
  ];

  const escape=value=>String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
  const portfolio='<section class="read"><h2>Assemble a supervised service proposal</h2><p>Use your four saved decisions to design one fictional project. Choose a single operating brief and recalculate any figures for that brief. Keep the other cases as comparisons. State the need, service boundary, resources, supervisor, review deadline and what would stop or change the activity.</p><p>Include a minimal aggregate tally and an evaluation rule that checks who could lose access. Attribute the biblical reasoning and distinguish it from the fictional procedures. Explain the strongest objection. Keep this proposal in your own editor. No submission, placement, counselling licence or credit.</p></section>';
  // Optional variations on the worked cases, separate from the scored transfer tasks.
  const variations=[
    ['Staff hours in brief A',['10','12','15','18'],v=>{
      const sessions=Math.floor(Number(v)/5);
      return sessions+' full sessions, '+sessions*10+' places and '+(Number(v)%5)+' spare person-hours. Check both roles before confirming.';
    }],
    ['Audience for sheet D',['Stock coordinator','Public notice','Unspecified new audience'],v=>({
      'Stock coordinator':'Review the six-copy gap and check assumptions before reordering.',
      'Public notice':'Describe the planned action. Omit small-session breakdowns.',
      'Unspecified new audience':'Hold the report until the purpose and the audience are clear.'
    })[v]],
    ['Who entered the conflicting change under G?',['Coordinator','Host only','Both authorised reviewers'],v=>({
      'Coordinator':'Hold for the uninvolved duty reviewer.',
      'Host only':'Hold for the coordinator, provided the coordinator is uninvolved.',
      'Both authorised reviewers':'Keep the hold and seek another authorised uninvolved reviewer.'
    })[v]+' Require a documented release.'],
    ['Of the five extra requests in the reflection, how many were fulfilled?',['0','1','2','3','4','5'],v=>{
      const total=16+Number(v);
      return total+'/25 = '+(total*4)+'%. Morning remains below 90%. The review still applies.';
    }]
  ];
  function build(m,index){
    const number=index+1,id='EV204-M'+number;
    const link=(i,name)=>'<a class="ee-link ai-link" href="#/lesson/EV204/'+id+'-L'+i+'">'+escape(name)+' →</a>';
    const sources=m.sources.map(key=>library[key]);
    const reading='<section><h2>Open reading</h2><p>These texts open in a separate tab. Return here after reading. No account or video is needed. The lesson gives original commentary and paraphrases. Every project is fictional and nonclinical. Use only role labels and supplied aggregate figures. Do not enter real situations or personal data. This exercise gives no authority to counsel, operate a service or decide a real dispute.</p><ul>'+
      sources.map(([ref,name,code])=>'<li><a class="ee-link" rel="noopener noreferrer" target="_blank" href="'+url(code)+'">'+escape(ref+' · '+name)+' ↗</a></li>').join('')+'</ul></section>';
    const start='<section class="read"><h3>'+m.title+'</h3><p>'+m.lead+'</p>'+link(1,'Begin '+m.title)+link(4,'Check '+m.title)+'</section>';
    const order=['','Reading','Worked case','Guided practice','Module assessment'];
    const [prompt,options,interpret]=variations[index];
    const explore='<section class="ai-form"><h3>Change one condition</h3><label>'+escape(prompt)+'<select id="ev204-choice" data-study="'+id+'">'+options.map(o=>'<option>'+escape(o)+'</option>').join('')+'</select></label><p id="ev204-effect" aria-live="polite"></p></section>';
    function layout(i){
      if(![1,2,3,4].includes(i))return '';
      const exam=i===4,questions=exam?m.assessment:m.practice;
      const title=[null,m.question,m.worked,m.practiceTitle,'Module assessment · '+m.title][i];
      const head='<h1>'+title+'</h1><div class="read" id="ev204-panel"><p>'+id+'-L'+i+' · '+order[i]+'</p>';
      if(i===1)return head+'<p>'+m.lead+'</p>'+reading+
        m.method.map(([heading,p])=>'<h2>'+heading+'</h2><p>'+escape(p)+'</p>').join('')+
        '<h2>Before the worked case</h2><p>'+escape(m.tryIt)+'</p></div>';
      if(i===2)return head+'<p>'+m.caseIntro+'</p>'+reading+'<p>Draft an answer to each step before opening it. In your own notes, underline the detail that led you to revise a claim.</p>'+
        m.steps.map(([heading,answer,reason],j)=>'<details class="ai-day"><summary>'+(j+1)+'. '+heading+'</summary><p>'+escape(answer)+'</p><p><strong>Why it matters.</strong> '+escape(reason)+'</p></details>').join('')+
        '<h2>Reconsider the decision</h2><p>'+escape(m.revise)+'</p>'+explore+'</div>';
      return head+'<h2>'+(exam?'New case':'Practice case')+'</h2><p>'+escape(exam?m.transfer:m.scenario)+'</p>'+reading+'<p>Only choices receive a score. Your writing stays ungraded. Use the assigned sources and invented facts only. Keep all personal information out. Download your private record before leaving. Leaving clears this form. Open the text file in a text editor. No submission or credit.</p>'+
        '<form id="ev204-form" class="ai-form" data-study="'+id+'" data-step="'+i+'" autocomplete="off">'+
        questions.map(([q,options],j)=>'<fieldset><legend>'+(j+1)+'. '+escape(q)+'</legend>'+
          options.map((o,k)=>'<label><input type="radio" required name="ev204-'+j+'" value="'+k+'"> '+escape(o)+'</label>').join('')+'</fieldset>').join('')+
        '<label>'+escape(exam?m.evidence:m.practiceNote)+'<textarea required name="response" rows="6" maxlength="6000"></textarea></label>'+
        (exam?'<label>'+escape('Revision note · Identify a changed assumption or defend the part of your first judgment you retained. Name the evidence that mattered.')+'<textarea required name="change" rows="3" maxlength="1800"></textarea></label>':'')+
        (exam?'<label>Proposal decision · Specify the responsible role, action, review point and stop condition. Use role labels only.<textarea required name="entry" rows="4" maxlength="1600"></textarea></label>':'')+
        '<button type="submit">Check my '+(exam?'evidence':'practice')+'</button></form><section id="ev204-review" class="ai-form" aria-live="polite"></section></div>';
    }
    function after(i){
      return '<div class="read">'+(i>1?link(i-1,'Previous lesson'):'')+link(i===4?1:i+1,i===4?'Review the reading':order[i+1])+'</div>'+(number===4&&i===4?portfolio:'');
    }
    function mount(){
      const choice=document.querySelector('#ev204-choice[data-study="'+id+'"]');
      if(choice){
        const update=()=>{document.getElementById('ev204-effect').textContent=interpret(choice.value)};
        choice.onchange=update;
        update();
      }
      const form=document.querySelector('#ev204-form[data-study="'+id+'"]');
      if(!form)return;
      const review=document.getElementById('ev204-review');
      const exam=form.dataset.step==='4',questions=exam?m.assessment:m.practice;
      const fields=[...form.querySelectorAll('textarea')];
      let attempt=0,previous='';
      function clear(){
        fields.forEach(x=>x.setCustomValidity(''));
        review.replaceChildren();
      }
      form.oninput=clear;
      form.onsubmit=event=>{
        event.preventDefault();clear();
        for(const x of fields)if(!x.value.trim())x.setCustomValidity('Add your written reasoning before checking.');
        if(!form.reportValidity())return;
        let score=0;
        const answers=questions.map(([question,options,key,why],j)=>{
          const answer=Number(form.elements['ev204-'+j].value);
          const right=answer===key;
          if(right)score++;
          return question+' Your choice — '+options[answer]+'. '+(right?'Correct. ':'Review. Best supported — '+options[key]+'. ')+why;
        });
        const grade=score+'/'+questions.length;
        const title=grade+' · Attempt '+(++attempt)+(previous?' · Previous '+previous:'');
        previous=grade;
        const check=exam?'Your writing is ungraded. Verify the citations, the alternative you considered and the limit of your claim. Explain why you revised or retained it.':'Your note is ungraded. Check that the record supports your explanation and mark any inference clearly.';
        review.innerHTML='<h2 tabindex="-1">'+title+'</h2><ol>'+answers.map(a=>'<li>'+escape(a)+'</li>').join('')+'</ol><p>'+check+'</p>'+
          (exam?'<details class="ai-day"><summary>Compare one possible judgment</summary><p>'+escape(m.model)+'</p></details>':'')+
          '<button id="ev204-download" type="button">Download private record</button> <button id="ev204-retry" type="button">Try again</button>';
        const record=['Hephzibah Behulah University · '+id+'-L'+form.dataset.step+' · '+m.title,
          title+' · No credit',...sources.map(([ref,name,code])=>ref+' · '+name+' · '+url(code)),
          exam?m.transfer:m.scenario,...answers,check,exam?m.evidence:m.practiceNote,fields[0].value.trim(),
          ...(exam?['Revision note',fields[1].value.trim(),'Proposal decision',fields[2].value.trim(),'One possible judgment',m.model]:[])];
        review.querySelector('#ev204-download').onclick=()=>{
          const a=document.createElement('a');
          const href=URL.createObjectURL(new Blob([record.join('\n\n')],{type:'text/plain;charset=utf-8'}));
          a.href=href;a.download=id+'-'+(exam?'assessment':'practice')+'.txt';
          a.click();setTimeout(()=>URL.revokeObjectURL(href),30000);
        };
        review.querySelector('#ev204-retry').onclick=()=>{
          form.querySelectorAll('input').forEach(x=>x.checked=false);
          clear();form.querySelector('input').focus();
        };
        review.querySelector('h2').focus();
      };
    }
    return Object.freeze({start,layout,after,mount});
  }
  modules.forEach((m,index)=>{window['EV204M'+(index+1)]=build(m,index)});
})();
