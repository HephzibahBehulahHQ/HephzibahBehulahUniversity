// EV201 | independent text study. The campus owns routes and cross-module navigation.
(() => {
  'use strict';
  const web='World English Bible Classic';
  const library={
    ps:['Psalm 1',web,'eng-web/PSA001'],
    jer:['Jeremiah 17:5–10',web,'eng-web/JER17'],
    luke:['Luke 10:25–37',web,'eng-web/LUK10'],
    lev:['Leviticus 19:17–18',web,'eng-web/LEV19'],
    kj:['Psalm 1','King James Version + Apocrypha','eng-kjv/PSA001'],
    counter:['Psalm 73',web,'eng-web/PSA073']
  };
  const url=code=>'https://ebible.org/'+code+'.htm';
  const modules=[
    {
      title:'Genre and rhetoric', sources:['ps'],
      question:'Does the tree promise a timetable?',
      lead:'A reader takes Psalm 1:3 as a guarantee of success by the next harvest. How much of that claim can six verses support?',
      method:[
        ['Read the whole poem','Read Psalm 1 twice. First mark the contrasts in verses 1–2 and 3–4. Then follow the two ways to the conclusion in verses 5–6. Keep your initial expectation in the margin. A difficulty for your reading deserves as much attention as a match.'],
        ['Test a genre claim','Treat wisdom instruction as a working description. A commendation opens the poem, competing patterns of conduct follow and the ending contrasts their outcomes. That combination can guide a reader’s choices. The poetic comparisons explain how the instruction works. Calling the text poetry alone does not settle what it asserts.'],
        ['Describe the rhetorical move','Parallel lines can repeat, vary or reverse a pattern. In verse 1 the actions change across three negative clauses. Verse 2 turns to a positive practice. Ask how the contrast directs attention before proposing an effect on an audience.'],
        ['Set a limit','In a simile, map only the traits that the poem makes relevant. Water, season and leaf appear in verse 3. A specific crop, price or deadline would come from the reader. Test your interpretation against the strong final statement of verse 3 as well as the image.']
      ],
      tryIt:'Sketch a two-column map. Write the action in each of verses 1–2 on the left. On the right describe one possible effect of placing the positive line after the negatives. Which part could another reader dispute?',
      worked:'Do three postures tell a story?',
      caseIntro:'An editor proposes a three-stage decline. The person first walks, then stops, then settles. Test whether the poem requires that chronology.',
      steps:[
        ['List the pattern in verse 1','Walking, standing and sitting appear in that order. The accompanying social settings also change. Each clause describes conduct the opening figure avoids.','The sequence of verbs is observable. A time gap between the actions is not specified.'],
        ['Construct a rival reading','The slowing motion can suggest increasing attachment. Alternatively, the three postures can evoke a range of everyday conduct. The repeated negative structure supports this second reading.','The progression reading explains the order. The range reading explains the parallel form. Neither requires inventing a biography.'],
        ['Look across the line break','Verse 2 describes a practice spanning day and night. That breadth gives the range reading an additional point of contact. The progression reading still explains the change of posture.','My judgment favours breadth because it accounts for both verses. Another reading may weight the order more strongly.'],
        ['Test a second image','In verses 3–4 a planted tree is contrasted with material carried away by wind. Rootedness is an inference from planting and the contrast with movement. The text does not describe a particular storm.','Keep the words of the poem separate from the vocabulary used to explain them.']
      ],
      practiceTitle:'Annotate the contrast',
      practice:[
        ['Which is directly checkable in Psalm 1:1?',['The poet observed one traveller','The posture verbs change in sequence','The third posture occurs a year later'],1,'Only the order is on the page. A chronology requires more evidence.'],
        ['Which observation most directly connects verses 3 and 4?',['The second comparison reverses the image of stability','Both specify the harvest month','The tree grows from the chaff'],0,'The wind moves the chaff. The tree is planted and retains its leaf. Stability names the contrast you infer.'],
        ['Which detail pressures a reading limited to one moment?',['The number of tree branches','The occupation of a speaker','Meditation spans day and night in verse 2'],2,'This paired expression gives a reason to consider a sustained practice.']
      ],
      assessment:[
        ['What best supports reading the poem as instruction?',['Every poem gives instructions','The opening commendation and contrasting outcomes invite a choice','The title supplies a date'],1,'The proposal rests on a pattern across verses 1–6. Genre labels need internal support.'],
        ['How should you handle the broad prosperity statement in verse 3?',['Exclude it as inconvenient','Convert it into a fixed annual payment','Address its scope alongside the seasonal image'],2,'The closing claim is strong, while the image itself includes timing. Neither gives a calendar date.'],
        ['Which objection deserves a reply if you favour the range reading?',['The verbs move towards increasingly settled positions','The text explicitly measures three years','The figure owns the tree'],0,'The order can support a rival account of progressive involvement. A fair comparison explains its appeal.'],
        ['Why read verses 5–6 after the tree and chaff?',['They identify a species','They introduce judgment and two ways','They calculate a harvest'],1,'The ending directs the reader beyond agricultural detail to the outcomes of contrasting conduct.']
      ],
      practiceNote:'Paraphrase verse 4, then write one sentence identifying what its placement after verse 3 contributes.',
      evidence:'Prepare a commentary on Psalm 1:1–6. Defend a genre description using two features from different verses. Compare progression with range and explain which detail most challenges your preference.',
      model:'The negative clauses in verse 1 and the positive pattern in verse 2 guide a choice. The three postures could imply deepening involvement, but their parallel arrangement and the span of verse 2 favour a broad contrast in conduct. Judgment in verse 5 gives the contrast weight. This does not establish a sequence of historical events.',
      revise:'Which conclusion would weaken if verse 2 were absent? Revise the sentence it affects.'
    },
    {
      title:'Intertextual references', sources:['ps','jer','luke','lev'],
      question:'When does a resemblance count as a reference?',
      lead:'Two passages compare a person to a tree near water. A shared image is a reason to investigate. What would let you argue that one author borrowed from the other?',
      method:[
        ['Build two independent descriptions','Read Psalm 1:1–6 and Jeremiah 17:5–10 separately. Record what each passage commends, its image of flourishing and its negative counterpart. Only then align their details. This protects the second passage from being rewritten in the terms of the first.'],
        ['Rank the evidence','A common theme gives a weak link. Several corresponding features in a distinctive order strengthen the case for comparison. An explicit reference or sustained verbal correspondence can justify a narrower claim. Similar English wording can also reflect translation choices.'],
        ['Use a control','Read Luke 10:26–27 and follow the World English Bible Classic note attached to the neighbour command to Leviticus 19:18. Compare the command in both settings. The lawyer answers a question about the law. The note identifies a source for readers of this edition. The note itself is editorial.'],
        ['Keep comparison and transmission distinct','To argue a direction of borrowing, investigate relative dates, wording in the source languages, shared traditions and possible intermediate texts. Reading order in an English Bible cannot establish composition order.']
      ],
      tryIt:'Make three rows for water, fruit and adversity. Place the verse references from each chapter side by side. Leave a blank where a feature has no direct counterpart.',
      worked:'A tree in a dry year',
      caseIntro:'A proposed caption says that Jeremiah copied Psalm 1. Decide how much of that claim survives a comparison of the two texts.',
      steps:[
        ['Start with the overlap','Psalm 1:3 and Jeremiah 17:8 each connect planting near water, a leaf and fruit. Several features support reading the images together.','The combination is stronger evidence of a parallel than the single word tree.'],
        ['Mark the differences','Psalm 1:2 highlights delight in the law. Jeremiah 17:7 highlights trust in Yahweh. Jeremiah explicitly brings heat and a drought into the picture. Psalm 1:3 gives fruit a season.','A common image serves distinguishable emphases. Do not silently add drought to the psalm.'],
        ['Compare the negative images','Jeremiah 17:5–6 pictures dependence on human strength through an image of dry land. Psalm 1:4 uses chaff driven by wind. The contrast appears before the tree in Jeremiah and after it in Psalm 1.','The order changes the reader’s route through the contrast. It cannot settle the direction of dependence.'],
        ['Revise the caption','Both texts use a well-watered tree to picture endurance. They differ in what they foreground and how they describe the alternative. A shared tradition could also account for the resemblance.','This is a defensible literary comparison. A claim of direct copying remains untested.']
      ],
      practiceTitle:'Build a case for a connection',
      practice:[
        ['Which correspondence carries the most weight?',['Trees occur in many places','Both chapters have numbers','The cluster of planting, water, leaf and fruit'],2,'A cluster is more informative than a generic theme. It still leaves several explanations open.'],
        ['What belongs to Jeremiah 17:8 specifically in this comparison?',['A year of drought','Wind carrying chaff','A seat of scoffers'],0,'The drought is explicit in Jeremiah. Psalm 1:3 does not specify those conditions.'],
        ['What does the cross-reference in Luke 10:27 establish directly?',['The lawyer named the chapter number','The edition directs readers to Leviticus 19:18','The translator witnessed the exchange'],1,'A note is evidence for an editorial connection. Check the passages themselves before drawing conclusions.']
      ],
      assessment:[
        ['Which difference in arrangement is verifiable?',['Both end with the drought','Both open with the tree','The dry-land image precedes the tree in Jeremiah while chaff follows it in Psalm 1'],2,'Compare Jeremiah 17:5–8 with Psalm 1:3–4 in context.'],
        ['Which evidence could help test the direction of borrowing?',['Independent dating evidence alongside source-language correspondences','The order of two tabs','The number of pages in an English edition'],0,'Relative chronology constrains possible directions. Verbal and contextual evidence would still be needed.'],
        ['Why is Luke 10:27 a useful comparison case?',['Its reference note is dialogue','The legal setting and parallel command can both be checked','All similar phrases are quotations'],1,'Luke 10:26 frames the reply around the law. Compare the wording in Leviticus itself, separately from the editorial note.'],
        ['Which conclusion is best supported by the tree comparison alone?',['Direct borrowing from the psalm is certain','The two passages make identical claims','Both connect water and fruit, with different emphases'],2,'The repeated image is observable. Distinct contexts constrain any stronger claim.']
      ],
      practiceNote:'Record a feature both passages share and a feature you expected to match but could not locate. Cite both places you checked.',
      evidence:'Write a comparative note on Psalm 1:3–4 and Jeremiah 17:5–8. Align three features, identify one difference in order, and weigh direct dependence against a shared tradition. Explain the different evidential role of the Luke 10:27 note.',
      model:'Planting, water and fruit form a sustained parallel. In Jeremiah 17:5–8 the dry setting comes first. In Psalm 1:3–4 windblown chaff comes second. Shared imagery could come through tradition. The Luke 10:27 note directs comparison explicitly, but the tree passages alone do not identify a source or a direction.',
      revise:'Replace one claim about an author’s intention with a claim about a feature you can show. State what further evidence could change your judgment.'
    },
    {
      title:'Translation comparison', sources:['ps','kj'],
      question:'What changes when editions change?',
      lead:'A student sees different English nouns in Psalm 1:3 and concludes that two translators had different manuscripts. Start with the narrowest claim the evidence supports.',
      method:[
        ['Fix the reference','Open both links and record the edition headings exactly. Compare Psalm 1:1–6 in each edition before extracting a phrase. Keep verse numbers, English wording and editorial notes in separate columns. Record your access date in your own log.'],
        ['Choose a common unit','Align one clause at a time by what it does in the sentence. Verse 3 compares a person to a tree, locates it beside water, describes fruit and leaf, then returns to the person’s activity. Punctuation alone may divide the clauses differently.'],
        ['Separate form from meaning','An older English verb ending can differ without changing the action. A change of noun may invite a different picture. Check whether the image still performs the same task in the argument. Your reaction to a word is evidence of one reading.'],
        ['Treat notes as editorial evidence','The WEB Classic note at verse 2 explains a convention for rendering the divine name. The KJV note at verse 1 offers an alternative English term. Report what the notes say independently from what the running text prints.']
      ],
      tryIt:'In verse 4 compare how each edition names the group contrasted with the tree. Check whether its word also appears in verse 1. Predict how the repetition shapes a continuous reading.',
      worked:'A river or a stream?',
      caseIntro:'Prepare an editorial note for a reader who thinks the tree in the King James Version must receive more water. Compare the English images without estimating an actual flow rate.',
      steps:[
        ['Transcribe a short unit','Psalm 1:3 reads “streams of water” in the World English Bible Classic and “rivers of water” in the linked King James Version + Apocrypha. Check the edition headings above both texts.','These are short quotations. Keep each with its own attribution.'],
        ['Hold the setting constant','Both put the tree beside water and connect it with seasonal fruit and a leaf that does not wither. Neither supplies depth, channel width or a rate of flow.','A reader may picture a wider channel in one version. A mental picture cannot measure the water supply.'],
        ['Check a second difference','In the same verse the WEB uses “its fruit” and the KJV “his fruit”. The former may keep an English reader’s attention on the tree. Both clauses remain inside the comparison.','A possible effect on a reader is different from a claim that the translators intended that effect.'],
        ['State the boundary','Both versions sustain the comparison despite differences in English imagery. To investigate a textual variant, consult the underlying readings and an appropriate textual apparatus.','Two English translations alone cannot establish which underlying manuscript reading was used.']
      ],
      practiceTitle:'Keep text and notes apart',
      practice:[
        ['Which observation is easy to reproduce at Psalm 1:2?',['The WEB uses Yahweh where the KJV displays LORD','The editions name different rivers','Neither edition mentions the law'],0,'Compare the divine name and the WEB editorial note. A rendering convention alone cannot establish a different referent.'],
        ['What is the status of the alternative at the KJV verse 1 note?',['A new verse','An editorial reading offered alongside the main text','An independent manuscript you have inspected'],1,'The note lists an English alternative. Preserve the wording of the primary line when quoting it.'],
        ['Which statement should be labelled as a possible reading effect?',['The tree occurs in verse 3','The WEB mentions streams','Rivers may suggest a wider scene to a particular reader'],2,'This describes an imagined scene. Different readers could picture the same channels.']
      ],
      assessment:[
        ['A table attributes “rivers of water” to the WEB Classic. What should the editor do?',['Reverse the source labels everywhere','Recheck verse 3 and attribute this phrase to the linked KJV','Supply a third version from memory'],1,'Correct the affected row explicitly. The WEB has streams in this clause.'],
        ['What remains stable across the two English forms of verse 4?',['The image of chaff moved by wind','The exact spelling of each verb','The name of a specific location'],0,'Both use wind and chaff. Compare that shared function before inferring a substantive disagreement.'],
        ['Which claim would require additional evidence?',['The WEB has a note at verse 2','The English nouns differ in verse 3','A translator intentionally suppressed a rival manuscript'],2,'Intent and underlying readings require documentary and textual evidence outside these two English pages.'],
        ['What should a reader receive with a quotation?',['A language label alone','The exact edition, reference and a traceable source','A summary silently combined from both editions'],1,'Another reader should be able to locate the same wording and distinguish a note from a verse.']
      ],
      practiceNote:'Make two rows for verses 1 and 4. Record the term each edition uses for the negative group and mark any alternative from a footnote separately.',
      evidence:'Prepare a two-edition commentary on Psalm 1. Cite two short differences and one shared image by verse. Explain a possible effect, test a rival explanation and identify an inference these English texts cannot support.',
      model:'In Psalm 1:1 and 4 the WEB repeats “wicked” and the KJV repeats “ungodly”. Both keep the wind and chaff in verse 4. A reader may hear the second term as more explicitly religious, but the KJV note at verse 1 offers wicked as an alternative. The contrast alone cannot establish a different source text.',
      revise:'Check each quotation letter by letter. Which statement about intention would be stronger if recast as a possible effect on a reader?'
    },
    {
      title:'Interpretive research', sources:['ps','counter','jer','kj'],
      question:'What would make you revise a reading?',
      lead:'A publisher proposes using Psalm 1 to judge a person’s character by visible success. Build a passage study that can survive a serious objection. Keep the people in your discussion within the texts.',
      method:[
        ['Define a question you can answer','Ask whether Psalm 1:3 supports treating present prosperity as a reliable test of character. Separate the claim that a particular way of life flourishes from the reverse inference that everybody who flourishes follows that way.'],
        ['Choose evidence before deciding','Read all of Psalm 1. Select Psalm 73 because its speaker explicitly confronts the prosperity of the wicked. Include both the objection and the speaker’s later reassessment. Keep a log of chapter, verse, edition, observation and your reason for including each item.'],
        ['Build a counterargument','Give the strongest broad reading of Psalm 1:3 a fair hearing. Then test its timing and direction against the season in verse 3, the ending of the psalm and the different perspective in Psalm 73. Avoid assuming that the two poems have the same speaker or occasion.'],
        ['Document the revision','Retain your first wording. In the revised version, name the detail that led you to narrow, defend or abandon it. An unresolved question is useful when it names the evidence still needed.']
      ],
      tryIt:'Write a claim that could be challenged by a specific verse. Before reading Psalm 73, predict what would count against your claim. After reading, decide whether you used the same standard for both poems.',
      worked:'Read past the objection',
      caseIntro:'A first draft says that visible success always identifies a righteous person. Read the objection and reply in stages. Separate the speaker’s experience from your interpretation of the poem.',
      steps:[
        ['Give the initial case its strength','Psalm 1:3 ends with a broad assertion about prospering. The planted tree bears fruit at the appropriate time. An account of flourishing must address both details.','Even a broad promise about one group would not by itself identify everyone else with similar circumstances.'],
        ['Find evidence against the inference','In Psalm 73:2–3 the speaker nearly slips and envies the prosperity of the wicked. Verse 12 associates those people with increasing riches. Verses 13–14 contrast the speaker’s distress.','The poem gives a reason to challenge an inference from present wealth to character. Retain the first-person standpoint.'],
        ['Read the turn','In Psalm 73:16–17 the speaker enters the sanctuary and considers the end of those people. Verses 18–19 picture collapse. Nearness to God becomes central at the close in verse 28.','An account that ends at verse 12 misses the change of perspective. The closing evaluation does not erase the earlier experience.'],
        ['Write a qualified finding','The two poems put pressure on a simple test based on current appearances. Psalm 1 contrasts paths and outcomes. Psalm 73 stages a speaker’s changing assessment of what counts as good.','The comparison says nothing decisive about the life of a particular person today. It also leaves open how the poems relate historically.']
      ],
      practiceTitle:'Audit a research claim',
      practice:[
        ['Which question is bounded by these sources?',['How does Psalm 73:17 change the assessment begun in verse 3?','What was the exact income of each person?','How did every original reader respond?'],0,'The speaker’s change can be traced through the poem. The other questions require records outside the reading.'],
        ['What is omitted by ending the comparison at Psalm 73:12?',['The mention of riches','The change of perspective in verses 16–17','The first-person opening'],1,'The later movement affects how the complaint should be evaluated.'],
        ['Which note preserves an audit trail?',['Keep only the polished conclusion','Delete the source once it is paraphrased','Record the earlier claim, contrary verse and resulting change'],2,'A second reader can then test whether the revision actually responds to the evidence.']
      ],
      assessment:[
        ['What is the logical difficulty in moving from a promise of flourishing to judging anyone who flourishes?',['It reverses the direction of the claim','It compares two verses','It treats a tree as an image'],0,'Even if one condition leads to an outcome, other conditions may lead to it as well.'],
        ['Which pair most directly tests a claim about the speaker’s changing perspective?',['Psalm 1:1 and Jeremiah 17:5','Two English forms of Psalm 1:3','Psalm 73:3 and 73:17'],2,'The same speaker describes envy and then a reconsideration of the end of those envied.'],
        ['Which objection should a careful account of Psalm 1 address?',['The poem specifies the month of payment','The broad statement in verse 3 may resist an overly narrow reading','The speaker of Psalm 73 wrote a footnote to Psalm 1'],1,'The strong conclusion of verse 3 must be discussed alongside the seasonal comparison.'],
        ['Which revision respects the limits of the study?',['Judge living people from their incomes','Infer a shared author from a shared topic','Distinguish present appearances from how each poem evaluates a life'],2,'This conclusion keeps the claim within the texts and preserves the different literary settings.']
      ],
      practiceNote:'Identify the strongest objection to your initial position. Explain how your response would change if Psalm 73 ended at verse 12.',
      evidence:'Draft the core of your passage study. Give a research question, a provisional answer and a rival reading. Cite Psalm 1 and both sides of the turn in Psalm 73. Use one comparison from an earlier module. Give your best judgment and one limitation.',
      model:'Psalm 1:3 connects a way of living with flourishing. This could invite a broad reading of success, yet reversing the claim would allow visible wealth to certify character. Psalm 73:3 and 12 put that test under pressure. The change in verse 17 and the value assigned to nearness in verse 28 shift the basis of comparison. Jeremiah 17:8 also pictures a flourishing tree during adversity. These parallels do not prove a shared author.',
      revise:'Compare your first claim with your final paragraph. Record a precise change and the verse that prompted it. If you retained the claim, explain why the strongest objection did not overturn it.'
    }
  ];
  const escape=value=>String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
  const portfolio='<section class="read"><h2>Assemble your passage study</h2><p>Collect your four private records. Use the genre analysis to introduce Psalm 1. Add your parallel-text comparison, a two-edition table and your research argument. Identify the edition for every quotation. Separate observations, interpretations and questions for further research.</p><p>Read your draft once as a critic. Can someone find each phrase? Have you answered the strongest rival reading? Record the original and revised claims with your reasons. Save the assembled study in your own editor. This activity has no submission or credit.</p></section>';
  function build(m,index){
    const number=index+1,id='EV201-M'+number;
    const link=(i,name)=>'<a class="ee-link ai-link" href="#/lesson/EV201/'+id+'-L'+i+'">'+escape(name)+' →</a>';
    const sources=m.sources.map(key=>library[key]);
    const reading='<section><h2>Open reading</h2><p>These texts open in a separate tab. Return here after reading. No account or video is needed. The lesson gives original commentary and paraphrases. Quotation marks identify short extracts from the named editions.</p><ul>'+
      sources.map(([ref,name,code])=>'<li><a class="ee-link" rel="noopener noreferrer" target="_blank" href="'+url(code)+'">'+escape(ref+' · '+name)+' ↗</a></li>').join('')+'</ul></section>';
    const start='<section class="read"><h3>'+m.title+'</h3><p>'+m.lead+'</p>'+link(1,'Begin '+m.title)+link(4,'Check '+m.title)+'</section>';
    const order=['','Reading','Worked case','Guided practice','Module assessment'];
    function layout(i){
      if(![1,2,3,4].includes(i))return '';
      const exam=i===4,questions=exam?m.assessment:m.practice;
      const title=[null,m.question,m.worked,m.practiceTitle,'Module assessment · '+m.title][i];
      const head='<h1>'+title+'</h1><div class="read" id="ev201-panel"><p>'+id+'-L'+i+' · '+order[i]+'</p>';
      if(i===1)return head+'<p>'+m.lead+'</p>'+reading+
        m.method.map(([heading,p])=>'<h2>'+heading+'</h2><p>'+escape(p)+'</p>').join('')+
        '<h2>Before the worked case</h2><p>'+escape(m.tryIt)+'</p></div>';
      if(i===2)return head+'<p>'+m.caseIntro+'</p>'+reading+'<p>Draft an answer to each step before opening it. In your own notes, underline the detail that led you to revise a claim.</p>'+
        m.steps.map(([heading,answer,reason],j)=>'<details class="ai-day"><summary>'+(j+1)+'. '+heading+'</summary><p>'+escape(answer)+'</p><p><strong>Why it matters.</strong> '+escape(reason)+'</p></details>').join('')+
        '<h2>Change your reading</h2><p>'+escape(m.revise)+'</p></div>';
      return head+reading+'<p>Only choices receive a score. Your writing stays ungraded. Use text evidence only. Keep personal experiences and identifying information out. Download your private record before leaving. Leaving clears this form. Open the text file in a text editor. No submission or credit.</p>'+
        '<form id="ev201-form" class="ai-form" data-study="'+id+'" data-step="'+i+'" autocomplete="off">'+
        questions.map(([q,options],j)=>'<fieldset><legend>'+(j+1)+'. '+escape(q)+'</legend>'+
          options.map((o,k)=>'<label><input type="radio" required name="ev201-'+j+'" value="'+k+'"> '+escape(o)+'</label>').join('')+'</fieldset>').join('')+
        '<label>'+escape(exam?m.evidence:m.practiceNote)+'<textarea required name="response" rows="6" maxlength="6000"></textarea></label>'+
        (exam?'<label>'+escape(m.revise)+'<textarea required name="change" rows="3" maxlength="1800"></textarea></label>':'')+
        '<button type="submit">Check my '+(exam?'evidence':'practice')+'</button></form><section id="ev201-review" class="ai-form" aria-live="polite"></section></div>';
    }
    function after(i){
      return '<div class="read">'+(i>1?link(i-1,'Previous lesson'):'')+link(i===4?1:i+1,i===4?'Review the reading':order[i+1])+'</div>'+(number===4&&i===4?portfolio:'');
    }
    function mount(){
      const form=document.querySelector('#ev201-form[data-study="'+id+'"]');
      if(!form)return;
      const review=document.getElementById('ev201-review');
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
          const answer=Number(form.elements['ev201-'+j].value);
          const right=answer===key;
          if(right)score++;
          return question+' Your choice — '+options[answer]+'. '+(right?'Correct. ':'Review. Best supported — '+options[key]+'. ')+why;
        });
        const grade=score+'/'+questions.length;
        const title=grade+' · Attempt '+(++attempt)+(previous?' · Previous '+previous:'');
        previous=grade;
        const check=exam?'Your writing is ungraded. Verify the citations, the alternative you considered and the limit of your claim. Explain why you revised or retained it.':'Your note is ungraded. Check that the passage supports your explanation and mark any inference clearly.';
        review.innerHTML='<h2 tabindex="-1">'+title+'</h2><ol>'+answers.map(a=>'<li>'+escape(a)+'</li>').join('')+'</ol><p>'+check+'</p>'+
          (exam?'<details class="ai-day"><summary>Compare one possible reading</summary><p>'+escape(m.model)+'</p></details>':'')+
          '<button id="ev201-download" type="button">Download private record</button> <button id="ev201-retry" type="button">Try again</button>';
        const record=['Hephzibah Behulah University · '+id+'-L'+form.dataset.step+' · '+m.title,
          title+' · No credit',...sources.map(([ref,name,code])=>ref+' · '+name+' · '+url(code)),
          ...answers,check,exam?m.evidence:m.practiceNote,fields[0].value.trim(),
          ...(exam?[m.revise,fields[1].value.trim(),'One possible reading',m.model]:[])];
        review.querySelector('#ev201-download').onclick=()=>{
          const a=document.createElement('a');
          const href=URL.createObjectURL(new Blob([record.join('\n\n')],{type:'text/plain;charset=utf-8'}));
          a.href=href;a.download=id+'-'+(exam?'assessment':'practice')+'.txt';
          a.click();setTimeout(()=>URL.revokeObjectURL(href),30000);
        };
        review.querySelector('#ev201-retry').onclick=()=>{
          form.querySelectorAll('input').forEach(x=>x.checked=false);
          clear();form.querySelector('input').focus();
        };
        review.querySelector('h2').focus();
      };
    }
    return Object.freeze({start,layout,after,mount});
  }
  modules.forEach((m,index)=>{window['EV201M'+(index+1)]=build(m,index)});
})();
