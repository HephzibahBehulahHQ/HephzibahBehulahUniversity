// EV205 | Biblical Languages and Digital Study. The host owns routes.
(() => {
  'use strict';
  const library=[
    ["World English Bible Classic","John 4 · WEB","ebible.org/eng-web/JHN04.htm"],
    ["King James Version + Apocrypha","John 4 · KJV","ebible.org/eng-kjv/JHN04.htm"],
    ["Bible Hub","John 4:39 interlinear","biblehub.com/interlinear/john/4-39.htm"],
    ["Bible Hub","John 4:41 interlinear","biblehub.com/interlinear/john/4-41.htm"],
    ["Bible Hub","John 4:50 interlinear","biblehub.com/interlinear/john/4-50.htm"],
    ["Bible Hub","Greek 3056 · logos","biblehub.com/greek/3056.htm"],
    ["eBible","World English Bible text notice","ebible.org/eng-web/copyright.htm"],
    ["Bible Hub","Psalm 1:2 interlinear","biblehub.com/interlinear/psalms/1-2.htm"],
    ["Bible Hub","Hebrew 8451 · torah","biblehub.com/hebrew/8451.htm"],
    ["World English Bible Classic","Psalm 1 · WEB","ebible.org/eng-web/PSA001.htm"],
    ["King James Version + Apocrypha","Psalm 1 · KJV","ebible.org/eng-kjv/PSA001.htm"],
    ["Bible Hub","John 4:42 interlinear","biblehub.com/interlinear/john/4-42.htm"],
    ["Bible Hub","Greek 2981 · lalia","biblehub.com/greek/2981.htm"]
  ];
  const url=code=>'https://'+code;
  const modules=[
    {
      title: "Language and translation",
      sources: [
        9,
        10,
        7,
        8
      ],
      question: "Why does one Hebrew form take several English words?",
      lead: "Read Psalm 1 as a complete poem before isolating verse 2. Compare the counsel refused in verse 1, the delight and repeated meditation in verse 2 and the tree in verse 3. What kind of attention is the poem commending?",
      method: [
        ["Read a line in two directions","Hebrew runs right to left. Follow the Hebrew of Psalm 1:2 on the interlinear and locate the two groups marked 8451. A token here means one displayed Hebrew word group. A lemma is the dictionary form under which a tool gathers related forms. This tool indexes the noun under תּוֹרָה, conventionally transliterated torah."],
        ["Observe what is attached","The first occurrence, בְּתוֹרַ֥ת, begins with a preposition and has a construct form of the noun. A construct links a noun with a following expression, here the divine name. The second, וּֽבְתוֹרָת֥וֹ, also carries a conjunction and a possessive suffix. The interlinear labels the suffix 3ms, third person masculine singular. Compare the surrounding words to identify whose instruction is in view."],
        ["Choose an English arrangement","World English Bible Classic (WEB) puts the name before the first occurrence of law in a possessive construction. The King James Version + Apocrypha (KJV) uses an of phrase there. In the second occurrence both use his with law. Several English words can represent components attached to one Hebrew form. Word counts alone cannot test fidelity."],
        ["Test a lexical proposal","The Hebrew 8451 page offers law and instruction among its glosses. A gloss is a short translation aid. Instruction may foreground something learned and revisited. Law may foreground authority. Test either against delight, sustained meditation and the contrasting counsel. The gloss list by itself cannot settle which collection of texts the poem presupposes."]
      ],
      tryIt: "Mark the two tokens as A and B. For each, list the relation expressed, the English wording strategy and one question still open. Keep your own proposed wording separate from the published editions.",
      worked: "Audit a one-word translation claim",
      caseIntro: "A classroom handout says both occurrences must look identical in Hebrew because both editions repeat law. It then treats a proposed English paraphrase using instruction as an exact quotation from WEB. Check each step.",
      steps: [
        ["Locate the repeated noun","In the interlinear for Psalm 1:2 find 8451 twice. The surrounding letters differ. In the first group the noun is linked to the following name. In the second, possession is marked on the group.","An index number connects entries for study. It does not erase their grammatical differences."],
        ["Compare the published renderings","At the first occurrence WEB has Yahweh’s law and KJV has the law of the LORD. At the second, both refer back with his law. Read the relevant line again before taking a quotation.","One relation can be represented through more than one English construction. The spelling of the divine name must follow the edition when quoting."],
        ["Test a candidate paraphrase","A possible study paraphrase is that the person gladly returns to divine instruction throughout the day and night. This draws on the poem’s repeated attention to the teaching. It compresses the parallel lines and changes wording.","The interpretation is open to discussion. It cannot be cited as the exact wording of either linked edition."],
        ["Record a defensible finding","Write Psalm 1:2, first and second 8451 groups, the two editions, and your reason for contrasting law with instruction. Add the possible loss of emphasis on obligation in the paraphrase.","A reader can check both the observation and the cost of the new wording."]
      ],
      revise: "Suppose the intended audience hears law only as a statute book. How would you explain the alternative without claiming that the Hebrew excludes legal content?",
      practiceTitle: "Reconstruct the two word groups",
      scenario: "Card A has a preposition and a construct noun followed by the divine name. Card B adds a conjunction and ends with a third-person masculine singular suffix. Use the source links and the form viewer. Distinguish the printed Hebrew forms from their shared headword.",
      practice: [
        ["Which card matches the second 8451 group?",["A","B","Neither"],1,"The second group includes the conjunction and possessive ending. The first is followed by the divine name."],
        ["Why can English use several words here?",["A Hebrew group can include a preposition, conjunction and suffix","An English word always corresponds to a Hebrew letter","A repeated noun must be deleted"],0,"Grammatical information packaged together in the Hebrew form may be expressed separately in English."],
        ["What is the status of instruction in this comparison?",["The exact rendering in both linked editions","A different Hebrew manuscript","A possible study gloss to test in the poem"],2,"The lexical entry offers a candidate. Both linked English texts use law here."]
      ],
      practiceNote: "Explain the second group to someone who reads only English. Give its source, one grammatical feature and a reason a gloss should be distinguished from an edition quotation.",
      transfer: "A proposed study card prints instruction twice under the heading Exact KJV, Psalm 1:2. It also labels both Hebrew groups identical and claims verse 3 proves a single dictionary meaning.",
      assessment: [
        ["Which correction is required before using the edition label?",["Use KJV wording or label the rewording as a paraphrase","Replace the edition name with a dictionary number","Retain the heading because the topic is similar"],0,"An exact quotation must be checked against the named edition. A plausible gloss is still a change."],
        ["What unites the two Hebrew groups in the interlinear?",["All their attached elements","Their exact displayed spelling","Their shared 8451 index"],2,"The first and second groups differ in attached material even though they are indexed together."],
        ["Which clue helps interpret the possessive ending?",["The English page length","The named possessor in the first part of the verse","The number of letters in tree"],1,"The parallel expressions link the second occurrence back to the first. The suffix alone does not spell out a name."],
        ["How should verse 3 enter the argument?",["As proof that only one gloss exists","As a replacement for verse 2","As imagery that helps interpret the wider portrayal"],2,"The picture of a flourishing tree provides literary context. It cannot decide every lexical possibility on its own."]
      ],
      evidence: "Write a corrected card and commentary. Identify both groups, compare the edition strategies, defend one explanatory gloss and name a limitation. Include a plain-English alternative to the Hebrew display.",
      model: "Psalm 1:2 in WEB and KJV repeats law. The first Hebrew 8451 group links the noun to a following name, represented in English by a possessive in WEB and an of phrase in KJV. The second group marks possession with a suffix. I would explain the noun as instruction in a separate note because the poem describes sustained attention. This may understate the weight of obligation. The tree in verse 3 helps explain the poem’s image of flourishing without defining the noun."
    },
    {
      title: "Lexical tools and limits",
      sources: [
        0,
        2,
        3,
        4,
        5
      ],
      question: "Does a change of ending change the message?",
      lead: "Trace three occurrences in John 4:39, 41 and 50. The first two are part of a Samaritan town’s response. The last occurs in the account of an official seeking help for his son. Read verses 39–54 before looking up any entry.",
      method: [
        ["Read the four layers","In an interlinear distinguish the printed Greek form, a transliteration in Latin letters, a parsing label and a short gloss. A parser describes grammar. A lexicon collects possible senses. Neither can replace reading the sentence. Treat the displayed analysis as a tool’s proposal that another reader can check."],
        ["Decode the labels","In verses 39 and 41 the form is λόγον, logon. N-AMS here means noun, accusative, masculine, singular. Both examples follow διά with the article τὸν in a phrase explaining why people believed. At verse 50 the form is λόγῳ, logō, with τῷ. N-DMS marks a dative masculine singular noun. Here the man believes what Jesus has said."],
        ["Find the common entry","The tool groups these forms under Greek 3056, λόγος, logos. An index is a retrieval aid. The range of possible glosses includes word, message and account. A sentence about believing what someone said gives a reason to consider speech or message. It does not import the whole entry into that sentence."],
        ["Test a rival explanation","The two accusative forms are identical, yet the woman’s testimony and Jesus’ own communication have different sources. The dative marks a different grammatical setting. It does not by itself signal a more trustworthy speaker or a different degree of faith. Ask who speaks, who responds and what the surrounding clauses say."]
      ],
      tryIt: "Before opening the worked case, predict the result of searching only for λόγον and then for Greek 3056 in the three selected rows. State what the extra row would add.",
      worked: "Audit a claim about increasing authority",
      caseIntro: "A classroom note claims the change from logon to logō proves that Jesus’ speech is more authoritative than the woman’s. Test the proposal against the intermediate occurrence in verse 41.",
      steps: [
        ["Start with the woman’s testimony","In John 4:39 the interlinear has λόγον and a following expression referring to the woman. The narrative relates her testimony to the belief of many Samaritans.","The speaker can be identified from the surrounding phrase. The noun’s ending alone gives no name."],
        ["Look for a counterexample","Verse 41 also has λόγον, now followed by a pronoun referring in context to Jesus. Verse 40 places him among the Samaritans. The same form accompanies a different source of speech.","A claim that each ending uniquely identifies a speaker fails on these two examples."],
        ["Move to the next scene","In verse 50 the man believes what Jesus says about his son. The tool tags λόγῳ as dative. The preceding cases occur in phrases giving a reason. Here the word is what the man believes.","Jesus is associated with both forms. The syntactic change explains why the ending is an unreliable ranking device."],
        ["Retain the better question","The narrative does distinguish hearing through testimony from hearing directly in verses 39–42. Analyse the reported responses and their sequence to discuss authority. Keep verse 50 in its own narrative setting.","Rejecting a grammatical shortcut leaves room for a literary argument with different evidence."]
      ],
      revise: "Suppose the lexical page also offers account. Would a financial account fit verse 50? Identify the specific clause that weighs against it rather than appealing to intuition alone.",
      practiceTitle: "Test a form search against a headword search",
      scenario: "Restrict the sample to the marked nouns in John 4:39, 41 and 50. The viewer performs a lookup over the classroom rows only. Compare exact logon, exact logō and the shared index.",
      practice: [
        ["Which verse falls outside a search for the exact Greek form λόγον?",["39","41","50"],2,"Verse 50 displays the dative λόγῳ. A lookup by the shared entry includes it."],
        ["What does the D indicate in the displayed N-DMS code?",["Dative case","Direct speech","Divine speaker"],0,"The code describes a grammatical feature. A speaker must be identified from the sentence."],
        ["What makes the proposed sense message plausible in verse 50?",["The number 3056 alone","The noun refers to something Jesus said and the man believed","Every gloss fits every verse"],1,"The clause links the word to speech and the response. This supports a contextual judgment."]
      ],
      practiceNote: "Report both lookup counts and give one grammatical explanation for their difference. Explain one inference about speakers that the search cannot justify.",
      transfer: "A student claims that every occurrence under 3056 can be translated with every gloss listed there. A second student says different cases always require unrelated dictionary entries. Use the three selected nouns to evaluate both claims.",
      assessment: [
        ["Which record correctly joins form, case and verse?",["John 4:41, λόγῳ, dative","John 4:50, λόγῳ, dative","John 4:39, λόγον, dative"],1,"The tool marks 50 as N-DMS and the other two as N-AMS."],
        ["What does an index lookup recover in this sample?",["Only the first occurrence","Three different speakers by definition","Three occurrences linked to one headword"],2,"The common key groups inflected forms. It does not count speakers."],
        ["What is the best test for a proposed sense?",["Read the surrounding syntax and narrative, then compare alternatives","Choose the first gloss because it appears first","Merge all possible senses into a definition"],0,"The local construction and what is happening in the story constrain the choice."],
        ["Which claim remains outside the evidence?",["Two selected forms are accusative","Every use in the entire Gospel has exactly this sense","One selected form is dative"],1,"The supplied sample covers three selected occurrences. A Gospel-wide claim requires a much larger study."]
      ],
      evidence: "Produce a short lexical note with the three references, forms or transliterations, parsing labels and a defended sense. Include a counterexample and delimit your sample.",
      model: "The John 4 interlinears mark logon at 39 and 41 as N-AMS and logō at 50 as N-DMS. All point to Greek 3056. The last describes what the man believed after Jesus spoke, so message is a possible explanatory gloss. Verse 41 is a counterexample to identifying the woman by the accusative ending because its context instead points to Jesus. This sample cannot exhaust the senses of logos."
    },
    {
      title: "Parallel editions",
      sources: [
        0,
        1,
        2,
        3,
        11,
        12
      ],
      question: "Can the same English word hide two Greek entries?",
      lead: "John 4:39–42 moves from testimony to hearing directly. Align three selected noun positions in two English editions and the interlinear. Test the assumption that an identical English rendering guarantees an identical source-language entry.",
      method: [
        ["Fix the witnesses and the unit","Use World English Bible Classic (WEB) and King James Version + Apocrypha (KJV) on eBible. Record the edition titles and references. In each verse align the noun associated with the communication in focus. A verse is a location. The selected noun within that verse is the comparison unit."],
        ["Read across a row","At John 4:39 WEB uses word and KJV uses saying for the woman’s testimony. At 4:41 both use word in the phrase concerning Jesus. The interlinear displays λόγον, Greek 3056, at both positions. A single Greek form can be represented by different English nouns."],
        ["Read down a column","At 4:42 KJV again uses saying, while WEB has speaking. The interlinear displays λαλιὰν, lalian, tagged N-AFS for an accusative feminine singular noun. Its entry is Greek 2981, λαλιά, lalia. A search for saying in the selected KJV rows joins two different Greek entries."],
        ["Interpret with restraint","Verses 39 and 42 refer to the woman’s communication at different points in the account. In verse 42 the speakers explain that they have heard for themselves. That change in the stated basis for belief deserves attention. A choice between two English nouns alone cannot establish contempt, a translator’s motive or a variant manuscript."]
      ],
      tryIt: "Draw three rows and four evidence columns for verse, WEB, KJV and Greek key. Predict which pair shares an English noun in KJV and which pair shares a Greek key. Keep verse 40 available for context.",
      worked: "Check whether the examples point in both directions",
      caseIntro: "A classroom article claims KJV uses the same noun whenever the Greek entry is the same, and always changes the noun whenever the Greek entry changes. The two halves require different tests.",
      steps: [
        ["Hold the Greek form constant","Compare 39 and 41. Both display λόγον under 3056. KJV uses saying at 39 and word at 41. This pair challenges the first half.","The comparison would be weaker if it changed both the source form and the English edition."],
        ["Hold the English noun constant","Compare KJV at 39 and 42. Both use saying at the selected positions. The Greek entries are 3056 and 2981 respectively. This challenges the second half.","The second comparison reverses the search direction. A single English term can gather different source entries."],
        ["Check the other edition","WEB has word at both 39 and 41 and speaking at 42. For these three positions its English distinction tracks the index difference. Test any claim about consistency beyond these rows on a larger sample.","A pattern in three selected rows does not establish an edition-wide translation rule or rank editions."],
        ["Return to the story","The woman’s testimony precedes the invitation to stay. Further belief is related to Jesus’ communication. The speakers then describe hearing personally. A literary reading can explore that sequence while leaving the translators’ intentions open.","The alignment table supports close reading only when reconnected to the narrative."]
      ],
      revise: "If you removed verse 42, which half of the article could you still challenge from these rows? State exactly what evidence would disappear.",
      practiceTitle: "Reverse the search direction",
      scenario: "Use only the three aligned noun positions at John 4:39, 41 and 42. Search first by KJV saying and then by Greek 3056. Compare the overlap before deciding whether either query can substitute for the other.",
      practice: [
        ["Which selected rows match KJV saying?",["39 and 42","39 and 41","41 and 42"],0,"The KJV column has saying at 39 and 42. Verse 41 uses word."],
        ["Which row belongs to both result sets?",["41","42","39"],2,"The 3056 set contains 39 and 41. Only 39 also contains saying in the selected KJV position."],
        ["What is the index for the selected noun at 42?",["3056","2981","8451"],1,"The interlinear links lalian to Greek 2981. Hebrew 8451 belongs to the separate Psalm exercise."]
      ],
      practiceNote: "Give one result that the English search adds and one that it misses relative to 3056. Explain what happens if the research question concerns KJV diction instead of a Greek entry.",
      transfer: "A proposed lecture slide calls verse 42 a second occurrence of Greek 3056 because KJV repeats the noun used at verse 39. Another caption claims the different WEB term proves a manuscript change. Audit the slide.",
      assessment: [
        ["Which pair directly tests the repeated KJV noun?",["41 and 50","39 and 42","40 and 41"],1,"The relevant KJV noun is saying in both 39 and 42. Look up both forms independently."],
        ["Which Greek comparison corrects the slide?",["39 has 3056 and 42 has 2981","Both have 2981","Both have 3056"],0,"The interlinear associates logon with 3056 and lalian with 2981."],
        ["What additional evidence would a manuscript claim require?",["A count of English letters","A second screenshot of the slide","Identified textual witnesses and relevant variant evidence"],2,"English wording alone cannot establish which underlying readings differ. This exercise supplies no critical apparatus."],
        ["What narrative observation remains supported?",["The woman is absent from both scenes","The speakers in verse 42 appeal to hearing for themselves","The two editions document the translators’ private intentions"],1,"Both editions report a change in the basis the speakers give for believing. The texts do not provide private translation notes."]
      ],
      evidence: "Write a replacement slide in prose. Compare both editions at all three positions. Describe one change in the story, answer the manuscript claim and include a limit on the generalisation.",
      model: "In John 4:39 and 41 the displayed Greek noun is logon, indexed under 3056. WEB uses word for both, while KJV changes from saying to word. At 42 KJV again uses saying and WEB uses speaking, this time for lalian under 2981. The speakers now appeal to hearing directly. The wording difference can be described without claiming a variant manuscript. These selected positions cannot establish how either edition treats every occurrence."
    },
    {
      title: "Digital study evidence",
      sources: [
        0,
        1,
        2,
        3,
        11,
        4,
        6
      ],
      question: "Could another reader reproduce your word study?",
      lead: "A student wants to turn a John 4 word study into a short teaching graphic. Reconstruct the search, measure what it misses and prepare an asset-by-asset permission plan. This is a private exercise. Publish nothing.",
      method: [
        ["Declare a closed sample","Use exactly four selected nouns at John 4:39, 41, 42 and 50. The Greek interlinear keys are 3056, 3056, 2981 and 3056 respectively. This is a classroom table, not a live search of a chapter. A blank result outside these rows would tell us nothing about the rest of the Gospel."],
        ["Define the match rule","The target is the three rows indexed 3056 by the linked tool. Test the proxy query KJV noun equals word, matching the single recorded English noun in each row. Count a true match when a returned row is in the target set. A false positive is an extra row. A false negative is a missed target. These judgments depend on the question."],
        ["Report precision and recall","Precision divides true matches by returned rows. Recall divides true matches by target rows. With no returned rows, precision is undefined. With no target rows, recall is undefined. Neither measure ranks translation quality. They describe retrieval against the declared reference set."],
        ["Distinguish source credit from reuse terms","Read the eBible notice for World English Bible. It identifies the text as public domain and asks that altered text not be called the World English Bible. Label your own paraphrase separately. A translation notice cannot establish permission for another site’s interface, a recording, a font file or a photograph. Record the source, terms and unresolved questions for each proposed asset."]
      ],
      tryIt: "Write the four references and two columns for target membership and query result. Predict whether a query can find only relevant rows and still miss an occurrence.",
      worked: "Check the teaching graphic before it circulates",
      caseIntro: "A proposed graphic says a KJV search for word finds every 3056 occurrence in the sample. It uses a screenshot of a third-party tool and an edited line attributed as exact WEB. Its creator has documented only the eBible notice.",
      steps: [
        ["Reproduce the query","In the four-row sample, KJV word appears at 41 and 50. KJV saying appears at 39 and 42. The Greek 3056 target comprises 39, 41 and 50.","The choice of edition and the selected noun are part of the method. A page-wide browser search would include unrelated material."],
        ["Reconcile the counts","Both returned rows belong to the target, so precision is 2/2 or 100%. The query misses 39, so recall is 2/3 or about 66.7%. Row 42 is correctly excluded for this question.","Every retrieved result can be relevant even when retrieval is incomplete."],
        ["Run a sensitivity check","WEB word returns 39, 41 and 50 in this table. It coincides with the three target rows. The coincidence could disappear with a different chapter or research question.","This is a test of a particular proxy on a selected sample. It cannot certify a translation or a search engine."],
        ["Plan an original alternative","Create an original text table of references, keys and findings. Link to the tool instead of reusing its interface image. Credit a verified unchanged WEB excerpt separately from any study paraphrase. Leave the proposed recording out until its own terms are documented.","The eBible text notice covers a specific work. A separate asset register makes any outstanding review visible."]
      ],
      revise: "Change the target to the woman’s communication at 39 and 42. Does KJV saying now answer the stated question within these selected rows? Explain why the assessment of the query changed.",
      practiceTitle: "Audit a different proxy",
      scenario: "Use all four classroom rows. Keep Greek 3056 as the target and change the proxy to KJV saying. The matching rule concerns only the selected noun column. Compare your calculation with the lookup viewer if needed.",
      practice: [
        ["Which returned row is outside the target?",["39","42","50"],1,"KJV saying returns 39 and 42. Verse 42 is indexed 2981."],
        ["How many target rows does this proxy miss?",["Two","One","Zero"],0,"Rows 41 and 50 are indexed 3056 but use word in the chosen KJV positions."],
        ["What are the resulting precision and recall?",["Both 100%","Precision 1/3 and recall 1/2","Precision 1/2 and recall 1/3"],2,"There is one true match among two returned rows and three target rows. The denominators differ."]
      ],
      practiceNote: "Write a reproducibility record with sample, tool, edition, query, returned references, target references and both fractions. Explain why this query could be useful for another question.",
      transfer: "A student switches to exact Greek logon in the four rows and calls the result a complete headword search. The proposed media package includes a newly written summary, a third-party audio track of unknown origin and a changed line labelled exact WEB.",
      assessment: [
        ["Which rows match the exact displayed form λόγον?",["39, 41 and 50","39 and 42","39 and 41"],2,"At verse 50 the dative form is λόγῳ. It shares an index with the selected accusative forms."],
        ["What is recall against the declared 3056 set?",["2/3","2/2","1/3"],0,"The exact form returns two of the three target rows. A form search is narrower here."],
        ["What is the defensible treatment of the edited line?",["Keep the exact edition label","Identify the revision as a study paraphrase and cite the source passage","Call it a recording licence"],1,"The eBible notice distinguishes the named text from changed wording. Attribution should make the alteration clear."],
        ["What should the plan do about the audio?",["Assume the text notice covers the track","Publish before locating its creator","Omit it pending documentation or prepare an original alternative with recorded rights"],2,"The rights in an audio performance or recording need separate evidence. A link to a translation notice cannot establish them."]
      ],
      evidence: "Write a methods paragraph and an asset register for the proposed graphic. Include both fractions, one missed row, a contextual interpretation, a limit and the status of each proposed component.",
      model: "I matched the displayed form logon at John 4:39, 41, 42 and 50 against the interlinear’s three 3056 rows. Results at 39 and 41 give precision 2/2 and recall 2/3. At 50 the dative logō refers to what Jesus said. This sample measures one form query only. My original summary would be labelled commentary, and the changed line a paraphrase with passage credit. I would record the eBible notice separately and omit the unidentified audio until its source and terms are verified."
    }
  ];

  const escape=value=>String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
  const display=value=>escape(value).replace(/[\u0590-\u05ff]+/gu,x=>'<bdi lang="he" dir="rtl">'+x+'</bdi>').replace(/[\u0370-\u03ff\u1f00-\u1fff]+/gu,x=>'<bdi lang="grc" dir="ltr">'+x+'</bdi>');
  const portfolio='<section class="read"><h2>Assemble your word study and media plan</h2><p>Use your records to explain one John 4 claim. Give the editions, references, forms, search rule, counts and a competing interpretation. Compare the Psalm exercise as an example of a different way grammatical information can be packaged. Distinguish languages, contexts and tools.</p><p>List every planned asset with origin, terms, credit line, intended change and permission status. Omit unresolved materials. Include an original plain-text alternative and a correction log. Keep the work in your own editor. No upload or credit.</p></section>';
  // Static classroom sample. No remote query or corpus-wide totals.
  const john=[
    {v:39,form:'λόγον',latin:'logon',parse:'N-AMS',key:3056,WEB:'word',KJV:'saying'},
    {v:41,form:'λόγον',latin:'logon',parse:'N-AMS',key:3056,WEB:'word',KJV:'word'},
    {v:42,form:'λαλιὰν',latin:'lalian',parse:'N-AFS',key:2981,WEB:'speaking',KJV:'saying'},
    {v:50,form:'λόγῳ',latin:'logō',parse:'N-DMS',key:3056,WEB:'word',KJV:'word'}
  ];
  function viewer(index){
    if(index===0)return [
      ['First 8451 group','Second 8451 group','Compare both'],
      i=>[
        'A · בְּתוֹרַ֥ת · preposition plus construct noun. The following name supplies the possessor.',
        'B · וּֽבְתוֹרָת֥וֹ · conjunction, preposition, noun and possessive ending. The suffix refers back to the possessor.',
        'A and B · Two printed forms share Hebrew 8451. Both editions repeat law. Check the different ways of indicating possession.'
      ][i]
    ];
    const sample=john.filter(row=>index===1?row.v!==42:index===2?row.v!==50:true);
    const filters=[
      ['All selected nouns',()=>true],
      ['Greek 3056',r=>r.key===3056],
      ['Exact logon',r=>r.form==='λόγον']
    ];
    if(index!==2)filters.push(['Exact logō',r=>r.form==='λόγῳ']);
    if(index!==1)filters.push(['Greek 2981',r=>r.key===2981],['KJV saying',r=>r.KJV==='saying'],['KJV word',r=>r.KJV==='word'],['WEB word',r=>r.WEB==='word']);
    return [filters.map(f=>f[0]),i=>{
      const found=sample.filter(filters[i][1]);
      return found.length+' of '+sample.length+' selected rows. '+found.map(r=>
        'John 4:'+r.v+' · '+r.form+' ('+r.latin+') · '+r.parse+' · Greek '+r.key+
        (index===1?'':' · KJV '+r.KJV)+' · WEB '+r.WEB+'.'
      ).join(' ');
    }];
  }
  function build(m,index){
    const number=index+1,id='EV205-M'+number;
    const link=(i,name)=>'<a class="ee-link ai-link" href="#/lesson/EV205/'+id+'-L'+i+'">'+escape(name)+' →</a>';
    const sources=m.sources.map(key=>library[key]);
    const reading='<section><h2>Open reading</h2><p>These texts open in a separate tab. Return here after reading. No account or video is needed. The lesson gives original commentary and paraphrases. The card and slide proposals are classroom exercises. The local viewer uses selected positions only. If a link is unavailable, the exercise gives the data needed for practice. Check originals before representing a quotation as verified.</p><ul>'+
      sources.map(([ref,name,code])=>'<li><a class="ee-link" rel="noopener noreferrer" target="_blank" href="'+url(code)+'">'+escape(ref+' · '+name)+' ↗</a></li>').join('')+'</ul></section>';
    const start='<section class="read"><h3>'+m.title+'</h3><p>'+m.lead+'</p>'+link(1,'Begin '+m.title)+link(4,'Check '+m.title)+'</section>';
    const order=['','Reading','Worked case','Guided practice','Module assessment'];
    const [options,interpret]=viewer(index);
    const explore='<section class="ai-form"><h3>Local form viewer</h3><p>Use this small sample to test your prediction. The choices use English labels and transliteration.</p><label>Show <select id="ev205-choice" data-study="'+id+'">'+options.map(o=>'<option>'+escape(o)+'</option>').join('')+'</select></label><p id="ev205-effect" aria-live="polite"></p></section>';
    function layout(i){
      if(![1,2,3,4].includes(i))return '';
      const exam=i===4,questions=exam?m.assessment:m.practice;
      const title=[null,m.question,m.worked,m.practiceTitle,'Module assessment · '+m.title][i];
      const head='<h1>'+title+'</h1><div class="read" id="ev205-panel"><p>'+id+'-L'+i+' · '+order[i]+'</p>';
      if(i===1)return head+'<p>'+m.lead+'</p>'+reading+
        m.method.map(([heading,p])=>'<h2>'+heading+'</h2><p>'+display(p)+'</p>').join('')+
        '<h2>Before the worked case</h2><p>'+escape(m.tryIt)+'</p></div>';
      if(i===2)return head+'<p>'+m.caseIntro+'</p>'+reading+'<p>Draft an answer to each step before opening it. In your own notes, underline the detail that led you to revise a claim.</p>'+
        m.steps.map(([heading,answer,reason],j)=>'<details class="ai-day"><summary>'+(j+1)+'. '+heading+'</summary><p>'+display(answer)+'</p><p><strong>Why it matters.</strong> '+escape(reason)+'</p></details>').join('')+
        '<h2>Reconsider the decision</h2><p>'+escape(m.revise)+'</p>'+explore+'</div>';
      return head+'<h2>'+(exam?'New case':'Practice case')+'</h2><p>'+escape(exam?m.transfer:m.scenario)+'</p>'+reading+(exam?'':explore)+'<p>Only choices receive a score. Your writing stays ungraded. Use the named editions and the selected classroom rows only. Keep all personal information out. Download your private record before leaving. Leaving clears this form. Open the text file in a text editor. No submission or credit.</p>'+
        '<form id="ev205-form" class="ai-form" data-study="'+id+'" data-step="'+i+'" autocomplete="off">'+
        questions.map(([q,options],j)=>'<fieldset><legend>'+(j+1)+'. '+display(q)+'</legend>'+
          options.map((o,k)=>'<label><input type="radio" required name="ev205-'+j+'" value="'+k+'"> '+display(o)+'</label>').join('')+'</fieldset>').join('')+
        '<label>'+escape(exam?m.evidence:m.practiceNote)+'<textarea required name="response" rows="6" maxlength="6000"></textarea></label>'+
        (exam?'<label>'+escape('Revision note · Identify a changed assumption or defend the part of your first judgment you retained. Name the evidence that mattered.')+'<textarea required name="change" rows="3" maxlength="1800"></textarea></label>':'')+
        (exam?'<label>Source record · Include reference, edition or tool, lookup rule, observed result and any verification still needed.<textarea required name="entry" rows="4" maxlength="1600"></textarea></label>':'')+
        '<button type="submit">Check my '+(exam?'evidence':'practice')+'</button></form><section id="ev205-review" class="ai-form" aria-live="polite"></section></div>';
    }
    function after(i){
      return '<div class="read">'+(i>1?link(i-1,'Previous lesson'):'')+link(i===4?1:i+1,i===4?'Review the reading':order[i+1])+'</div>'+(number===4&&i===4?portfolio:'');
    }
    function mount(){
      const choice=document.querySelector('#ev205-choice[data-study="'+id+'"]');
      if(choice){
        const update=()=>{document.getElementById('ev205-effect').innerHTML=display(interpret(choice.selectedIndex))};
        choice.onchange=update;
        update();
      }
      const form=document.querySelector('#ev205-form[data-study="'+id+'"]');
      if(!form)return;
      const review=document.getElementById('ev205-review');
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
          const answer=Number(form.elements['ev205-'+j].value);
          const right=answer===key;
          if(right)score++;
          return question+' Your choice — '+options[answer]+'. '+(right?'Correct. ':'Review. Best supported — '+options[key]+'. ')+why;
        });
        const grade=score+'/'+questions.length;
        const title=grade+' · Attempt '+(++attempt)+(previous?' · Previous '+previous:'');
        previous=grade;
        const check=exam?'Your writing is ungraded. Verify the citations, the alternative you considered and the limit of your claim. Explain why you revised or retained it.':'Your note is ungraded. Check that the record supports your explanation and mark any inference clearly.';
        review.innerHTML='<h2 tabindex="-1">'+title+'</h2><ol>'+answers.map(a=>'<li>'+display(a)+'</li>').join('')+'</ol><p>'+check+'</p>'+
          (exam?'<details class="ai-day"><summary>Compare one possible judgment</summary><p>'+display(m.model)+'</p></details>':'')+
          '<button id="ev205-download" type="button">Download private record</button> <button id="ev205-retry" type="button">Try again</button>';
        const record=['Hephzibah Behulah University · '+id+'-L'+form.dataset.step+' · '+m.title,
          title+' · No credit',...sources.map(([ref,name,code])=>ref+' · '+name+' · '+url(code)),
          exam?m.transfer:m.scenario,...answers,check,exam?m.evidence:m.practiceNote,fields[0].value.trim(),
          ...(exam?['Revision note',fields[1].value.trim(),'Source record',fields[2].value.trim(),'One possible judgment',m.model]:[])];
        review.querySelector('#ev205-download').onclick=()=>{
          const a=document.createElement('a');
          const href=URL.createObjectURL(new Blob([record.join('\n\n')],{type:'text/plain;charset=utf-8'}));
          a.href=href;a.download=id+'-'+(exam?'assessment':'practice')+'.txt';
          a.click();setTimeout(()=>URL.revokeObjectURL(href),30000);
        };
        review.querySelector('#ev205-retry').onclick=()=>{
          form.querySelectorAll('input').forEach(x=>x.checked=false);
          clear();form.querySelector('input').focus();
        };
        review.querySelector('h2').focus();
      };
    }
    return Object.freeze({start,layout,after,mount});
  }
  modules.forEach((m,index)=>{window['EV205M'+(index+1)]=build(m,index)});
})();
