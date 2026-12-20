// EV202 | Standalone Theology and Contemporary Life study. The host owns routes.
(() => {
  'use strict';
  const library={
  "gen": [
    "Genesis 1:24–31",
    "World English Bible Classic",
    "eng-web/GEN01"
  ],
  "jam": [
    "James 2:1–13",
    "World English Bible Classic",
    "eng-web/JAS02"
  ],
  "garden": [
    "Genesis 2:1–3, 8–17",
    "World English Bible Classic",
    "eng-web/GEN02"
  ],
  "rest": [
    "Deuteronomy 5:12–15",
    "World English Bible Classic",
    "eng-web/DEU05"
  ],
  "tongue": [
    "James 3:1–12",
    "World English Bible Classic",
    "eng-web/JAS03"
  ],
  "prov": [
    "Proverbs 18:13, 17",
    "World English Bible Classic",
    "eng-web/PRO18"
  ],
  "rom": [
    "Romans 14:1–23",
    "World English Bible Classic",
    "eng-web/ROM14"
  ],
  "cor": [
    "1 Corinthians 8:1–13",
    "World English Bible Classic",
    "eng-web/1CO08"
  ]
};
  const url=code=>'https://ebible.org/'+code+'.htm';
  const modules=[
    {
      title: "Human dignity",
      sources: ["gen","jam"],
      question: "Who gets a seat near the microphone?",
      lead: "At fictional Cedar Hall a donor badge opens the front row. A visitor without a badge is asked to stand behind a pillar. Would a change to the seating plan be a matter of hospitality, justice or both?",
      method: [
        ["Read the whole creation scene","Genesis 1:24–31 moves from land creatures to humanity, then blessing, provision and an evaluation of the whole creation. Image language in verses 26–27 is linked to responsibility in verses 26 and 28. Ask who receives the description before asking what it implies. The passage names male and female. It supplies no ladder of human worth based on wealth."],
        ["Make the interpretive step visible","A vocational reading stresses the work humanity is given. A reading concerned with standing stresses who bears the image. They can overlap. Calling equal regard a consequence of shared image-bearing is a theological inference. Test it against a scene where status actually governs treatment."],
        ["Follow the seating instructions","In James 2:1–4 the speaker addresses believers. Rings and clothing prompt different directions to rich and poor visitors. Verses 5–7 expose the tension between dishonouring poor people and honouring those associated with oppression. Verses 8–13 bring neighbour-love, partiality, judgment and mercy into the argument. Avoid assigning the same motive to every affluent guest."],
        ["State a criterion","Ask what difference a rule recognises, what good that difference serves and whether anyone is publicly diminished. A step-free seat for someone who needs it serves participation. Buying precedence at someone else’s expense requires a different defence. The criterion is open to challenge."]
      ],
      tryIt: "Write three lines beginning with the passage describes, I infer, and I propose. Underline the step where a modern fact enters the argument.",
      worked: "Six seats and two competing claims",
      caseIntro: "Cedar Hall has six front seats with a clear view of the interpreter. Four guests request that view. Five sponsors have been promised priority. Other seats have an obstructed view. All participants can be seated somewhere. Decide what to do before the doors open.",
      steps: [
        ["What is scarce?","Nine claims compete for six usable places if the groups are distinct. Ask about overlap. The shortage ranges from zero to three. A sponsor may also need the sightline.","Counting categories as separate people can exaggerate scarcity. Never require someone to explain a private condition publicly."],
        ["Which feature resembles James?","A paid marker authorises preferential directions at the door. Compare James 2:2–4. A sightline request has another rationale because the barrier prevents participation.","The analogy concerns a public allocation shaped by status. A modern interpreter and funding contract are additional facts."],
        ["Can the funding promise be defended?","Sponsors may have funded the interpreter in reliance on the offer. Keep the four requested places available, approach sponsors privately and offer alternative acknowledgement or a second visible section. Check whether a screen actually solves the obstruction.","The proposal takes reliance seriously while challenging the priority rule. It needs a tested alternative and a named organiser to check it."],
        ["What would show improvement?","Have the organiser test the view from each proposed seat. Ask for optional feedback on whether the interpretation was visible, then revise the next invitation.","Counting badges removed would show a rule changed. It cannot establish that people could follow the event."]
      ],
      revise: "If every seat acquired a clear view, which objection would survive? Revisit the badge as a public marker of rank.",
      practiceTitle: "Allocate the workshop places",
      scenario: "A fictional writing circle offers eight desks, three with adjustable height. Three requests for those desks overlap with one of five patron bookings. Everyone else can use any desk. The host proposes seating patrons first.",
      practice: [
        ["How many distinct people are in these two groups?",["Eight","Seven","Five"],1,"Count the shared booking once. Three plus five minus one gives seven, leaving a desk for an additional visitor."],
        ["Which allocation protects the stated need?",["Set aside three adjustable desks for the requests, including the shared booking","Draw all desks uniformly","Reserve every adjustable desk for patrons"],0,"Equal chances at unlike desks can leave a barrier intact. The shared booking needs one suitable desk."],
        ["Which claim requires further evidence?",["A patron also requested adjustment","The desks differ in design","Patrons deliberately sought to exclude visitors"],2,"The overlap and design are given. A priority policy alone cannot establish the intentions of each patron."]
      ],
      practiceNote: "Write the desk rule in two sentences. Use one verse to explain what guides it and name an access question the host still needs to ask.",
      transfer: "A fictional choir wants its three lead donors at the centre of every photograph, moving other singers out of the picture. The director says the donors fund every rehearsal. A side panel can credit them separately.",
      assessment: [
        ["Which verse pair best identifies the role of visible status?",["Genesis 1:29–30","James 2:2–3","James 2:10–11"],1,"The clothing and directions in verses 2–3 show how appearance becomes preferential treatment. The later appeal to law gives a broader rationale."],
        ["Which conclusion makes its interpretive status clear?",["I infer a reason to include every singer from shared image-bearing","Genesis prescribes a group photograph","The creation account sets the order of guests"],0,"This marks the move from Genesis 1:26–27 to a modern recommendation. The arrangement itself remains contestable."],
        ["What is the strongest objection to address?",["A camera has no moral agency","Donors are always responsible for exclusion","A reliable promise of recognition might sustain the choir"],2,"The funding concern could matter. Explore whether the promise could be honoured without erasing contributors."],
        ["What should the choir verify before claiming success?",["Whether donations rose","Whether willing singers remained visible and recognition was delivered","Whether everyone likes the same arrangement"],1,"The first two aims can be checked against the actual image and the promise. Donations alone cannot show inclusion."]
      ],
      evidence: "Give the choir a recommendation. Cite both readings, distinguish text from inference, take the director’s objection seriously and specify a test for success.",
      model: "Genesis 1:26–28 gives humanity a shared vocation. I infer that financial contribution is a poor measure of a singer’s standing. James 2:2–4 makes public exclusion for visible status morally significant. A choir portrait differs from a gathering for worship, yet status is again deciding who counts. Credit the funders on the side panel and check the agreed recognition with them. Ask whether every willing singer can be seen before releasing a picture. The passage cannot establish who consented."
    },
    {
      title: "Work and stewardship",
      sources: ["garden","rest"],
      question: "Who rests when the garden closes?",
      lead: "A fictional community garden celebrates a weekly day of rest. A caretaker still spends that morning moving tools and resetting the beds. Assess the arrangement from the caretaker’s perspective.",
      method: [
        ["Read the rest before the task","Genesis 2:1–3 describes the completion of creation, divine rest and the blessing of the seventh day. In verses 8–17 the narrative turns to the garden, provision, cultivation, keeping and a boundary on eating. Identify the actor in each scene. The rest of the creator and the garden task given to the human are distinct."],
        ["Define stewardship carefully","Stewardship here is a term for exercising entrusted responsibility within limits. Cultivating and keeping in Genesis 2:15 can support this reading. The restriction in verses 16–17 qualifies a picture of unlimited control. The narrative leaves modern staffing decisions open."],
        ["Trace the reason for the command","Read Deuteronomy 5:12–15 as an instruction addressed to Israel. Verse 14 extends cessation of work beyond the person addressed to dependants, servants, animals and the stranger within the gates. Verse 15 asks Israel to remember servitude and deliverance in Egypt. Ask how memory changes the treatment of workers subject to another’s authority."],
        ["Test a modern analogy","A covenant command and a voluntary association have different settings. One proposed bridge is that a leader’s freedom to stop can depend on someone else’s work. A different reading emphasises the specific sacred day. A fair comparison names what each reading would demand and what the analogy leaves unresolved."]
      ],
      tryIt: "Draw two columns for work that stops and work that moves. Add an actor to each row. Which person could be absent from an official opening-hours sign?",
      worked: "Reconstruct the hidden shift",
      caseIntro: "Cedar Garden lists a six-hour Saturday session for each of four volunteers. A caretaker adds two hours of setup and two of clearing on Sunday. The sign counts only Saturday labour. A plan moves clearing to Saturday by asking two volunteers to stay one hour each.",
      steps: [
        ["Audit the baseline","Four times six is 24 Saturday person-hours. The caretaker adds four hours on Sunday. The project requires 28 person-hours under the stated assumptions.","The time the public can enter, the total hours worked and the distribution of those hours answer different questions."],
        ["Evaluate the revision","Saturday rises to 26 person-hours, Sunday falls to two. The total remains 28. Sunday setup remains a duty and two volunteers would have longer days.","Shifting hours changes who bears them. A closed gate alone cannot show everyone can rest."],
        ["Compare the texts","Genesis 2:15 keeps care of the garden in view. Deuteronomy 5:14–15 pushes us to examine whether the least powerful participant actually shares in rest. Together they motivate scrutiny of an arrangement that looks orderly on a sign.","This is a reasoned application. A claim that these verses fix Sunday opening hours would need a further argument."],
        ["Test a second plan","If setup can happen on Saturday, invite all four volunteers to add one hour each and remove Sunday duties. Ask about willingness, tasks that cannot move, and who covers absences. If any condition fails, reduce the session scope or redesign it.","The 28-hour total is feasible on paper. Arithmetic cannot certify consent or show that plant care can wait."]
      ],
      revise: "Suppose one task genuinely cannot move. Explain how your recommendation changes and whether a shared day and an individual rest interval answer the same question.",
      practiceTitle: "Find the missing labour",
      scenario: "A fictional repair club runs a five-hour session with three hosts on Friday. One organiser spends three hours on Saturday inventory. Two hosts offer one additional hour each on Friday to take over inventory. Assume equal productivity and no task overlap.",
      practice: [
        ["What is the initial weekly labour total?",["15 person-hours","21 person-hours","18 person-hours"],2,"The public session uses fifteen person-hours. Add three more for inventory."],
        ["How much Saturday work remains if the offer is accepted?",["One hour","None","Two hours"],0,"Two hours move from a three-hour task. Seventeen person-hours now fall on Friday and one on Saturday."],
        ["What is the best follow-up question?",["How large is the sign?","Can the last hour move without a new hidden duty?","Can the club count only the session?"],1,"Trace what happens to the remaining task and to the people now working longer. An accounting change cannot remove a duty."]
      ],
      practiceNote: "Write a revised schedule with a check on workload. Explain why Deuteronomy’s memory of servitude matters to your interpretation without equating a club volunteer with an ancient servant.",
      transfer: "A fictional venue closes on a shared rest day. Three staff each do two hours of remote preparation that day. A coordinator can move four of the six hours earlier. Two hours must happen on the day unless one event is cancelled.",
      assessment: [
        ["Which observation comes directly from Genesis 2:15–17?",["A rotating shift is mandatory","The garden task appears alongside permission and a limit","Rest is available only after every task ends"],1,"The text connects the human role with provision and restriction. A rota would be a further application."],
        ["Why include Deuteronomy 5:15?",["It supplies the reason of remembered servitude and deliverance","It describes the garden","It gives a modern hours limit"],0,"The reason follows the extension of rest to the wider household. Leaving it out loses the memory shaping the instruction."],
        ["What can the four-hour move establish?",["The weekly burden falls by four hours","The venue has eliminated rest-day duties","Two hours still fall on the shared day"],2,"The other four hours move. No labour disappears under this plan."],
        ["Which claim needs a further premise?",["The venue has remote work","Every modern venue must adopt this exact calendar","Three workers account for six hours"],1,"The extension from an instruction to Israel to every modern workplace requires its own argument. The case already supplies the other facts."]
      ],
      evidence: "Compare rescheduling with cancelling one event. Use both texts, show the hours and state who should be consulted. Distinguish shared rest from total labour reduction.",
      model: "Genesis 2:15–17 invites me to consider responsible care within limits. Deuteronomy 5:14–15 asks whose rest is enabled by the arrangement. Moving four hours still leaves two on the shared day, so I would ask staff and participants about reducing the programme. Cancelling one event could remove that day’s duty at a cost to participants. We lack enough information to calculate the new weekly workload or to impose a specific sacred calendar on this venue."
    },
    {
      title: "Technology and responsibility",
      sources: ["tongue","prov"],
      question: "Who owns a sentence that a tool compressed?",
      lead: "A fictional neighbourhood archive uses automatic summaries. A record of a proposal becomes a public announcement that the proposal passed. Trace the human decisions from draft to correction.",
      method: [
        ["Read the warning to teachers","James 3:1–2 opens with heightened accountability for teachers and includes the speaker among people who stumble. The discussion moves from words to direction and damage. Verses 3–5 compare a bit, a rudder and a small fire. Distinguish steering an outcome from spreading harm."],
        ["Read beyond the fire","Verses 9–12 expose the contradiction of blessing God and cursing people who bear God’s image. A modern editor may infer a duty of care toward people represented by a message. The text addresses human speech. Calling software itself a teacher would require a separate argument."],
        ["Hear the second account","Proverbs 18:13 cautions against answering before hearing. Verse 17 describes the persuasive force of an initial account until it is questioned. These are distinct sayings. Put them in conversation to design a verification step. A later account also needs scrutiny."],
        ["Locate responsibility in the workflow","Record who selected a source, who checked whether the wording preserved its force, who authorised distribution and who can correct the record. Distinguish the generated output from the choice to rely on it. A technical explanation of a mistake does not by itself settle responsibility for publication."]
      ],
      tryIt: "Change might, will and did in a sentence about a booking. What evidence would justify each verb? Mark the strongest claim the available record permits.",
      worked: "When a proposal becomes an announcement",
      caseIntro: "Fictional record A, Monday minutes, item 4 — a reading room extension was proposed and a vote deferred. B, Tuesday draft summary — the extension was approved. C, Tuesday bulletin — a human editor copied B to three noticeboards. No vote record has been located.",
      steps: [
        ["Isolate the change","A reports a proposal and deferral. B turns that into approval. C repeats B. The three boards share the same source, so repeated wording gives no independent confirmation.","Distinguish circulation from corroboration. A changed verb can commit a service to a decision it never documented."],
        ["Find the decision point","The archive could compare every claim of approval against a dated vote entry before distribution. The editor who copied B could hold it for verification.","The rudder image in James 3:4 illustrates small choices directing larger outcomes. It cannot tell us why the tool changed the verb."],
        ["Seek the missing evidence","Check the next meeting record and ask for the relevant decision entry. Proverbs 18:17 invites examination of an apparently settled account. Do not assume the absence of an entry proves a rejection.","A later vote could change the current status without making Tuesday’s documentation sound."],
        ["Draft a repair","Monday’s record shows a proposal with the vote deferred. Our bulletin reported approval without a supporting decision record. We have withdrawn that wording pending verification. Date the correction and replace all three copies.","A specific correction reaches the original audience and names the uncertainty. It avoids alleging deliberate deceit."]
      ],
      revise: "Suppose a Wednesday approval is documented. Write one sentence about Tuesday’s evidence and another about the latest position. Which part of the original correction still stands?",
      practiceTitle: "Check the verb before sharing",
      scenario: "A fictional rehearsal log reads, Room requested for Thursday, confirmation pending. The generated digest says, Thursday room confirmed. Two calendars copy the digest. A later email says only, Request received.",
      practice: [
        ["How many independent confirmations of the booking are present?",["Two","Zero","One"],1,"The calendars inherit the claim. The email confirms receipt of a request, which is a different claim."],
        ["Which wording is supported?",["The room is available","The request was denied","The room was requested and confirmation is pending in the log"],2,"The log supports a request and pending status. An unconfirmed request can lead to either outcome."],
        ["Which action applies Proverbs 18:17 carefully?",["Ask for the booking decision and check the date","Use whichever summary arrived last","Accept the calendars as separate witnesses"],0,"A question should test the claim against evidence that could actually settle it. A timestamp alone cannot resolve the issue."]
      ],
      practiceNote: "Write an update for both calendars. Assign a human reviewer and identify the point where a small decision could redirect distribution. Say where the rudder analogy ends.",
      transfer: "A fictional committee records that it may fund four projects if a grant arrives. A summary announces four awards. A trustee shares it. A later receipt shows the grant arrived, but the file contains no award decisions.",
      assessment: [
        ["Which part of James 3 frames the discussion of speech?",["A command about calendars","A list of publishing tools","A warning to teachers alongside an admission of common failure"],2,"Verses 1–2 connect responsibility with fallibility. The editorial analogy needs both."],
        ["Which claim survives the grant receipt?",["Funding arrived, while individual awards remain unverified","All four awards are final","The summary writer intended harm"],0,"A condition being met does not turn a discretionary decision into a guaranteed one."],
        ["Which evidence would most directly settle the awards?",["A copy of the receipt","A dated award decision identifying the projects","A count of bulletin views"],1,"The decision record answers the disputed claim. The receipt and audience counts answer different questions."],
        ["What is a proportionate correction?",["Silently remove one copy","Name a suspected culprit","Correct each known distribution point and explain what remains uncertain"],2,"Readers need to know what changed. A clear record supports repair without assigning an unverified motive."]
      ],
      evidence: "Produce a short correction and an editorial decision log. Explain one insight and one limit from James, use a proverb to justify a check, and state what would alter your conclusion.",
      model: "The grant arrived. We previously announced four awards. The record allows funding but supplies no award decisions, so we withdraw that announcement. The trustee should correct known copies and the committee secretary should verify the dated decisions. James 3:4–5 helps explain why a small change in wording can redirect a message. It supplies no account of how a tool generated the claim. Proverbs 18:13 motivates hearing the evidence before answering. A decision record would support a new dated update."
    },
    {
      title: "Comparative ethical cases",
      sources: ["rom","cor"],
      question: "When does an invitation become pressure?",
      lead: "Two fictional student societies offer the same optional meal. In one, declining is routine. In the other, a respected leader’s example makes a new member afraid to decline. Does the same written policy settle both cases?",
      method: [
        ["Read the dispute in Rome","Romans 14:1–6 addresses acceptance amid disagreement over food and days. The eater is warned against contempt and the abstainer against judgment. Verses 7–12 locate accountability before the Lord. Verses 13–23 turn attention to stumbling, peace and actions taken with doubt. Identify which claims concern the food and which concern relations between people."],
        ["Read the particular risk in Corinth","First Corinthians 8:1–6 places knowledge beside love in a dispute about food associated with idols. Verses 7–13 ask what happens when someone sees another eating in an idol’s temple and follows that example against conscience. The example of a knowledgeable person can change someone else’s action. The letter’s setting is more specific than an ordinary shared menu."],
        ["Compare mechanisms before outcomes","In Rome, mark reciprocal judgment and pressure around disputed practice. In Corinth, trace observation, imitation and injury to conscience. Both arguments care about how people use freedom. The texts do not require us to reconstruct identical disputes or assign a permanent label to any modern participant."],
        ["Set a boundary","Distinguish dislike, constrained choice and acting against conscience. Ask whether a person can decline without penalty, what evidence supports the concern and which features remain unknown. Serious coercion warrants addressing the pressure itself. A call to mutual acceptance cannot excuse it."]
      ],
      tryIt: "Make a two-column comparison of Romans 14:13–19 and 1 Corinthians 8:7–13. Mark one duty they share and one detail that would be lost if the passages were merged.",
      worked: "Two tables, one printed invitation",
      caseIntro: "Table A offers two dishes without comment and allows guests to decline both. Table B has the same menu, but a leader asks each newcomer to copy the leader’s choice as a sign of belonging. A fictional newcomer says that doing so would violate a conviction.",
      steps: [
        ["Hold the menu constant","The food and printed invitation match. At B an influential person has linked a choice to belonging. This additional fact creates a possible social cost for declining.","A comparison gains force when the changed variable is named. We have no report of an equivalent demand at A."],
        ["Test a shared principle","Use Romans 14:3 and 19 to defend welcome and mutual care at both tables. At A, preserve choice and discourage ridicule. At B, remove the public loyalty test.","The same principle may support different interventions where opportunities to decline differ."],
        ["Test a second lens","First Corinthians 8:10–12 highlights how someone else’s example can lead to conduct against conscience. B adds direct pressure. Neither case establishes a connection to an idol’s temple.","A stronger modern pressure does not make the ancient and modern contexts interchangeable."],
        ["Take the strongest objection","A leader may value a common practice that signals unity. Offer a shared welcome before individual choices, then check whether people can decline without losing a role. Avoid requiring anyone to declare a conviction in public.","This preserves a good the original arrangement aimed at while removing a specific source of pressure."]
      ],
      revise: "If the leader stops asking for imitation but later assigns roles only to those who joined in, what changes? Distinguish the printed invitation, the actual practice and the evidence you would seek.",
      practiceTitle: "Compare two recording invitations",
      scenario: "At fictional Group A, speakers choose whether to appear in an archive and can take the same roles either way. At Group B, an admired speaker invites everyone to copy her decision to be recorded. A new member worries that declining could cost a role. No exclusion has yet been documented.",
      practice: [
        ["What difference is supported?",["B has a public model and a reported fear","B has already excluded a speaker","A guarantees no one ever feels pressure"],0,"The case reports an invitation and concern. Loss of a role remains a possibility to investigate."],
        ["Which detail most closely parallels 1 Corinthians 8:10?",["A camera is present","A prominent example may influence another choice","Both groups have an archive"],1,"The mechanism is imitation of another person. The object of the choice is different."],
        ["Which comparison would test the concern?",["Count cameras","Ask members to disclose convictions publicly","Check whether unrecorded speakers retain equivalent opportunities"],2,"The stated fear concerns roles. Compare actual opportunities and allow private refusal without collecting reasons."]
      ],
      practiceNote: "Give separate advice for A and B. State the strongest case for one common rule, one relevant difference and one reason the ancient analogy is limited.",
      transfer: "At fictional Studio A, volunteers can decline public acknowledgement and keep their assignments. At Studio B, a respected organiser demonstrates a public pledge and states that only signers may lead. A volunteer objects to making a public declaration. The organiser argues that visible commitments help accountability.",
      assessment: [
        ["Which observation comes from Romans 14:1–6?",["Leadership assignments are fixed by a pledge","Food and days appear within an appeal to welcome","Everyone must observe one day in the same way"],1,"The passage describes disagreement and redirects attention to how participants regard one another."],
        ["Which fact makes Studio B more than a case of imitation?",["Leadership depends explicitly on signing","A respected person is present","The declaration is visible"],0,"The explicit consequence adds an institutional condition to the influence of a public example."],
        ["How can accountability be preserved while testing the objection?",["Abolish every duty","Assume objectors are unreliable","Offer an equivalent private commitment and check the same duties"],2,"Separate the legitimate need for accountability from its public form. A private route still needs to satisfy the role’s actual requirements."],
        ["What is the strongest limit on the comparison?",["No ancient passage can inform a modern case","Neither passage settles whether public representation is essential to this role","The passages describe identical situations"],1,"The texts inform a judgment about relationships. Assessing the actual duties requires additional facts about the role."]
      ],
      evidence: "Give a comparative judgment on both studios. Identify the strongest objection, cite both passages in context and propose a test for your policy. State one condition that would make you revise it.",
      model: "Romans 14:3 and 19 frame welcome as a practice of mutual care. I would preserve A’s private choice. In 1 Corinthians 8:10–12 a visible example may move someone against conscience. B adds an explicit leadership condition. I would test an equivalent private commitment and compare fulfilment of the same duties. Public accountability matters, but the need for public performance is unproven. If representing an organisation publicly is itself the role, I would reconsider the requirement and look for another way to share responsibility. The passages do not define a studio’s job description."
    }
  ];

  const escape=value=>String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
  const portfolio='<section class="read"><h2>Assemble your ethical position</h2><p>Bring together your four private case records. State a theological position in your own words, with references and edition. Explain where the texts end and your reasoning begins. Compare two recommendations using a common criterion. Include the strongest objection, one uncertainty and a condition for revising your position.</p><p>Check whether a reader can trace each fact to a fictional record or a passage. Keep a revision note alongside the original. Save the assembled work in your own editor. This activity has no submission or credit.</p></section>';
  function build(m,index){
    const number=index+1,id='EV202-M'+number;
    const link=(i,name)=>'<a class="ee-link ai-link" href="#/lesson/EV202/'+id+'-L'+i+'">'+escape(name)+' →</a>';
    const sources=m.sources.map(key=>library[key]);
    const reading='<section><h2>Open reading</h2><p>These texts open in a separate tab. Return here after reading. No account or video is needed. The lesson gives original commentary and paraphrases. All modern cases are fictional. You can evaluate these arguments without disclosing or endorsing a belief.</p><ul>'+
      sources.map(([ref,name,code])=>'<li><a class="ee-link" rel="noopener noreferrer" target="_blank" href="'+url(code)+'">'+escape(ref+' · '+name)+' ↗</a></li>').join('')+'</ul></section>';
    const start='<section class="read"><h3>'+m.title+'</h3><p>'+m.lead+'</p>'+link(1,'Begin '+m.title)+link(4,'Check '+m.title)+'</section>';
    const order=['','Reading','Worked case','Guided practice','Module assessment'];
    function layout(i){
      if(![1,2,3,4].includes(i))return '';
      const exam=i===4,questions=exam?m.assessment:m.practice;
      const title=[null,m.question,m.worked,m.practiceTitle,'Module assessment · '+m.title][i];
      const head='<h1>'+title+'</h1><div class="read" id="ev202-panel"><p>'+id+'-L'+i+' · '+order[i]+'</p>';
      if(i===1)return head+'<p>'+m.lead+'</p>'+reading+
        m.method.map(([heading,p])=>'<h2>'+heading+'</h2><p>'+escape(p)+'</p>').join('')+
        '<h2>Before the worked case</h2><p>'+escape(m.tryIt)+'</p></div>';
      if(i===2)return head+'<p>'+m.caseIntro+'</p>'+reading+'<p>Draft an answer to each step before opening it. In your own notes, underline the detail that led you to revise a claim.</p>'+
        m.steps.map(([heading,answer,reason],j)=>'<details class="ai-day"><summary>'+(j+1)+'. '+heading+'</summary><p>'+escape(answer)+'</p><p><strong>Why it matters.</strong> '+escape(reason)+'</p></details>').join('')+
        '<h2>Change your reading</h2><p>'+escape(m.revise)+'</p></div>';
      return head+'<h2>'+(exam?'New case':'Practice case')+'</h2><p>'+escape(exam?m.transfer:m.scenario)+'</p>'+reading+'<p>Only choices receive a score. Your writing stays ungraded. Use the fictional record and the assigned passages. Keep personal experiences and identifying information out. Download your private record before leaving. Leaving clears this form. Open the text file in a text editor. No submission or credit.</p>'+
        '<form id="ev202-form" class="ai-form" data-study="'+id+'" data-step="'+i+'" autocomplete="off">'+
        questions.map(([q,options],j)=>'<fieldset><legend>'+(j+1)+'. '+escape(q)+'</legend>'+
          options.map((o,k)=>'<label><input type="radio" required name="ev202-'+j+'" value="'+k+'"> '+escape(o)+'</label>').join('')+'</fieldset>').join('')+
        '<label>'+escape(exam?m.evidence:m.practiceNote)+'<textarea required name="response" rows="6" maxlength="6000"></textarea></label>'+
        (exam?'<label>'+escape('Revision note · Identify a changed assumption or defend the part of your first judgment you retained. Name the evidence that mattered.')+'<textarea required name="change" rows="3" maxlength="1800"></textarea></label>':'')+
        '<button type="submit">Check my '+(exam?'evidence':'practice')+'</button></form><section id="ev202-review" class="ai-form" aria-live="polite"></section></div>';
    }
    function after(i){
      return '<div class="read">'+(i>1?link(i-1,'Previous lesson'):'')+link(i===4?1:i+1,i===4?'Review the reading':order[i+1])+'</div>'+(number===4&&i===4?portfolio:'');
    }
    function mount(){
      const form=document.querySelector('#ev202-form[data-study="'+id+'"]');
      if(!form)return;
      const review=document.getElementById('ev202-review');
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
          const answer=Number(form.elements['ev202-'+j].value);
          const right=answer===key;
          if(right)score++;
          return question+' Your choice — '+options[answer]+'. '+(right?'Correct. ':'Review. Best supported — '+options[key]+'. ')+why;
        });
        const grade=score+'/'+questions.length;
        const title=grade+' · Attempt '+(++attempt)+(previous?' · Previous '+previous:'');
        previous=grade;
        const check=exam?'Your writing is ungraded. Verify the citations, the alternative you considered and the limit of your claim. Explain why you revised or retained it.':'Your note is ungraded. Check that the passage supports your explanation and mark any inference clearly.';
        review.innerHTML='<h2 tabindex="-1">'+title+'</h2><ol>'+answers.map(a=>'<li>'+escape(a)+'</li>').join('')+'</ol><p>'+check+'</p>'+
          (exam?'<details class="ai-day"><summary>Compare one possible judgment</summary><p>'+escape(m.model)+'</p></details>':'')+
          '<button id="ev202-download" type="button">Download private record</button> <button id="ev202-retry" type="button">Try again</button>';
        const record=['Hephzibah Behulah University · '+id+'-L'+form.dataset.step+' · '+m.title,
          title+' · No credit',...sources.map(([ref,name,code])=>ref+' · '+name+' · '+url(code)),
          exam?m.transfer:m.scenario,...answers,check,exam?m.evidence:m.practiceNote,fields[0].value.trim(),
          ...(exam?['Revision note',fields[1].value.trim(),'One possible judgment',m.model]:[])];
        review.querySelector('#ev202-download').onclick=()=>{
          const a=document.createElement('a');
          const href=URL.createObjectURL(new Blob([record.join('\n\n')],{type:'text/plain;charset=utf-8'}));
          a.href=href;a.download=id+'-'+(exam?'assessment':'practice')+'.txt';
          a.click();setTimeout(()=>URL.revokeObjectURL(href),30000);
        };
        review.querySelector('#ev202-retry').onclick=()=>{
          form.querySelectorAll('input').forEach(x=>x.checked=false);
          clear();form.querySelector('input').focus();
        };
        review.querySelector('h2').focus();
      };
    }
    return Object.freeze({start,layout,after,mount});
  }
  modules.forEach((m,index)=>{window['EV202M'+(index+1)]=build(m,index)});
})();
