window.TradingFourth = (() => {
  const link=(i,label)=>'<a class="ee-link ai-link" href="#/lesson/TR102/TR102-M4-L'+i+'">'+label+' →</a>';
  const start='<section class="read"><h2>Fraud and consumer protection</h2><p>A parcel is missing. A stranger offers a refund. Which facts belong to the purchase and which belong to the offer?</p>'+link(1,'Start module 4')+link(4,'Check your consumer reasoning')+'</section>';
  const sources=[
    ['Online Shopping','https://consumer.ftc.gov/articles/online-shopping','Keeping purchase records and checking delivery promises'],
    ['Refund and Recovery Scams','https://consumer.ftc.gov/articles/refund-and-recovery-scams','Upfront charges, independent checks and reporting']
  ];
  const reading='<section class="read"><h2>U.S. Federal Trade Commission guidance</h2>'+sources.map(([title,url,topic])=>'<p><a class="ee-link" href="'+url+'" target="_blank" rel="noopener noreferrer">'+title+' ↗</a><br>'+topic+'</p>').join('')+'</section>';
  const scope='<p>Fictional U.S. classroom case. Use the supplied records only. No real contacts, payments, reports or personal details are needed. Procedures vary by location.</p>';
  const intro='<h1>One missing parcel, two questions</h1><div class="read">'+scope+
    '<p>Sam ordered a desk lamp for $48. The parcel has yet to arrive. An unexpected caller claims to represent a government office and promises a full refund in exchange for an $8 advance fee.</p>'+
    '<h2>What happened to the lamp?</h2><p>A missing parcel tells us what Sam has received so far. It cannot establish why the parcel is missing. A shipping promise concerns when the seller will send an item. A delivery date concerns when it should arrive. Read the actual wording before drawing a conclusion.</p>'+
    '<h2>What does the caller want?</h2><p>Fraud involves deception. A recovery scam uses a promise of help to obtain money or information. The FTC identifies an unsolicited demand for advance payment to recover money as a scam. Sam can reject that demand even while the original order remains unresolved.</p>'+
    '<details class="ai-day"><summary>The caller knows the $48 price. Does that establish authority?</summary><p>No. Matching one detail leaves the caller’s identity unverified. The FTC describes checking a claimed government contact through a published number obtained independently. A number supplied by the caller cannot provide that independent check.</p></details>'+
    '<p>For each statement, ask which record supports it and what remains unknown. Carry that distinction into the next case.</p></div>';
  const worked='<h1>Build Sam’s timeline</h1><div class="read">'+scope+
    '<ol><li>May 2. A receipt records a $48 lamp order. The seller promises to ship by May 6.</li><li>May 7. Sam has no parcel or dispatch update. The case includes no carrier record.</li><li>May 8. The caller demands $8 to release a promised refund. Sam declines. No refund appears in the supplied payment record.</li></ol>'+
    '<h2>What can the record support?</h2><p>The receipt supports the amount and the shipping promise. Sam can document the missing update. Whether the seller dispatched by May 6 remains open. A dated carrier acceptance record could help answer that question.</p>'+
    '<p>The FTC’s online shopping guide explains why it helps to keep the order confirmation, the seller’s promise, correspondence and payment record. Keep the unexpected offer separate so the timeline does not imply the seller made it.</p>'+
    '<details class="ai-day"><summary>Did Sam spend $56?</summary><p>Only $48 went out. The $8 was requested and refused. Counting it as paid would overstate the outflow. A promised refund also gives no evidence that money came back.</p></details>'+
    '<h2>Separate verification from reporting</h2><p>Looking up an agency’s public number independently can help check a contact. The FTC also lists ReportFraud.ftc.gov for reporting suspected recovery scams in the U.S. A report shares information with authorities. It does not establish a refund or settle the original order.</p></div>';
  const practiceCase='The receipt lists $36 for the poster and promises shipment by June 10. On June 12 the poster has not arrived. An unexpected caller claiming government authority demands $6 in advance to recover the price. The shopper declines.';
  const update='New evidence. A carrier record for this order shows acceptance on June 9. There is no delivery confirmation.';
  const cards=[
    ['The receipt lists $36 for the poster.',0,'The order record gives the price.'],
    ['The seller missed the June 10 shipping deadline.',1,'A missing delivery does not establish the dispatch date.'],
    ['A caller wants $6 before releasing a refund.',2,'The demand matches the FTC warning about recovery fees. The demand itself is documented.'],
    ['The seller arranged the call.',1,'Nothing links the caller to the seller.'],
    ['The shopper declined the $6 demand.',0,'The case records the refusal. No extra payment occurred.']
  ];
  const categories=['Documented fact','Unproven conclusion','Recovery scam warning'];
  const quizCase='A U.S. shopper paid $72 for a backpack. The receipt promised shipment by July 8. On July 10 the bag is missing. There is no dispatch record. An unexpected caller claiming to be a government agent guarantees a refund for $12 paid first. The shopper refuses. No refund is recorded.';
  const questions=[
    ['Which statement fits the timeline?',['The shipping date remains unverified.','The seller committed fraud.','The seller promised arrival by July 8.'],0,'July 8 concerns shipment. The record leaves actual dispatch and the reason for the delay open.'],
    ['Which detail matches the FTC recovery scam warning?',['A missing parcel alone','The price of the bag','An advance fee for the promised refund'],2,'The unsolicited demand to pay first for recovery is the warning. It says nothing about who sold the bag.'],
    ['Which source could independently verify the claimed agency contact?',['The caller’s own number','An agency number found independently in its official directory','The price quoted by the caller'],1,'Independent contact information separates the check from the caller’s claim.'],
    ['What outflow does the case document?',['$84','$60','$72'],2,'Only $72 was paid. No $12 fee was paid and no refund was received in the record.'],
    ['Which note would help a reviewer?',['Record a refund as soon as the call is reported.','Keep the receipt and dated messages. Mark dispatch unknown and record the caller separately.','Treat the seller and the caller as the same party.'],1,'The purchase records and the recovery demand support separate conclusions. Reporting cannot prove repayment.']
  ];
  const followup='July 11 update. After paying for the bag, the shopper has $18 left. At 09:00 the shop dashboard shows a $72 refund marked pending. An email repeats that same dashboard entry, reference R7. A $30 bill falls due at noon. At 16:00 the payment ledger shows one $72 credit from the shop, reference R7. Assume no borrowing, no other movements and an unpaid bill settled as soon as funds allow.';
  const review=[
    ['What do the two morning messages establish?',['Two independent refunds','One pending entry repeated by the same source','A verified government caller'],1,'Both messages come from the same record. As in the shared delay case in module 2, one event can produce two observations. Only the ledger shows when the credit posted.'],
    ['What happens to cash at noon and after settlement?',['The bill is covered at noon and $60 remains.','The noon gap is $12 and $132 remains.','The noon gap is $12 and $60 remains.'],2,'Only $18 is available against $30 at noon. The bill waits. At 16:00, $18 + $72 − $30 leaves $60. Counting R7 twice adds a fictitious $72. The $12 gap is unrelated to the refused fee.'],
    ['If R7 had posted at 11:00 instead, what would change?',['The deadline would be met and $60 would remain.','The caller would be verified.','The shopper would have $72 more at closing.'],0,'With $90 before noon, the shopper could pay on time. As in module 3, timing changes the shortfall even when closing cash is unchanged. The credit does not establish a connection to the caller.']
  ];
  function options(name,q,answers){
    return '<fieldset><legend>'+q+'</legend>'+answers.map((answer,j)=>'<label><input type="radio" name="'+name+'" value="'+j+'" required> '+answer+'</label>').join('')+'</fieldset>';
  }
  const practice='<h1>Sort the poster case</h1><div class="read">'+scope+'<p>'+practiceCase+'</p>'+
    '<p>Classify each statement using the first record only. Give a demand for an upfront recovery fee the warning label even when the demand is documented. Then open the new evidence and revise your conclusion.</p>'+
    '<form class="ai-form" id="consumer-lab">'+cards.map(([q],i)=>options('card'+i,q,categories)).join('')+
    '<button>Check the first record</button> <button type="reset">Clear selections</button></form>'+
    '<section class="ai-form" id="consumer-reveal"></section><section class="ai-form" id="consumer-result"></section></div>';
  const assessment='<h1>Review the backpack case</h1><div class="read">'+scope+'<p>'+quizCase+'</p>'+
    '<p>Choose the best answer for each question. On paper write a two-sentence case note naming one source, a fact, a warning and an uncertainty. Keep it with your downloaded answers. The first five choices give a self-check score. Then review a new ledger entry in a separate three-question exercise. Neither awards credit.</p>'+
    '<form class="ai-form" id="consumer-test">'+questions.map(([q,answers],i)=>options('consumer'+i,q,answers)).join('')+'<button>Check my answers</button></form><section class="ai-form" id="consumer-feedback"></section><section id="consumer-next"></section><section class="ai-form" id="consumer-review"></section></div>';
  function layout(i){return [intro,worked,practice,assessment][i-1]}
  function after(i){
    return reading+'<div class="read">'+(i>2?'<p>Download your text record before leaving. It contains the supplied case, your choices, feedback and sources. Handwritten notes stay separate. Editing a choice clears its results and any later exercise. Reopen downloads in a text editor. Attempts stay on this page only.</p>':'')+
      (i>1?link(i-1,'Previous consumer lesson'):'')+link(i===4?1:i+1,['Trace the lamp order','Sort the poster evidence','Take the backpack assessment','Revisit the missing parcel'][i-1])+'</div>';
  }
  function show(box,title,lines,file,extra=''){
    const heading=document.createElement('h2');
    heading.tabIndex=-1;
    heading.textContent=title;
    box.replaceChildren(heading);
    for(const line of lines){
      const p=document.createElement('p');
      p.textContent=line;
      box.append(p);
    }
    if(file){
      const save=document.createElement('button');
      save.textContent='Download '+file;
      save.onclick=()=>{
        const record=['Hephzibah Behulah University · TR102-M4 · Independent '+file,title,...lines,extra,...sources.map(([name,url])=>'FTC · '+name+' '+url)].join('\n\n');
        const a=document.createElement('a');
        a.href=URL.createObjectURL(new Blob([record],{type:'text/plain;charset=utf-8'}));
        a.download='TR102-M4-'+file+'.txt';
        a.click();
        setTimeout(()=>URL.revokeObjectURL(a.href),30000);
      };
      box.append(save);
    }
    heading.focus();
  }
  function grade(form,rows,prefix){
    let score=0;
    const lines=rows.map(([q,answers,key,why],i)=>{
      const choice=Number(form.elements[prefix+i].value),ok=choice===key;
      if(ok)score++;
      return q+' You chose '+answers[choice]+'. '+(ok?'Correct. ':'Review. Answer — '+answers[key]+'. ')+why;
    });
    return {score,lines};
  }
  function mount(){
    const lab=document.querySelector('#consumer-lab'),test=document.querySelector('#consumer-test');
    if(lab){
      const reveal=document.querySelector('#consumer-reveal'),box=document.querySelector('#consumer-result');
      lab.onreset=lab.oninput=()=>{reveal.replaceChildren();box.replaceChildren()};
      lab.onsubmit=e=>{
        e.preventDefault();
        box.replaceChildren();
        const {score,lines}=grade(lab,cards.map(([q,key,why])=>[q,categories,key,why]),'card');
        show(reveal,score+'/5 · First record',lines);
        const revise=document.createElement('form');
        const answers=['The poster was delivered on June 9.','The carrier accepted it before the deadline. Delivery remains unknown.','The caller is now verified.'];
        revise.innerHTML='<p>'+update+'</p>'+options('revision','Which conclusion changes?',answers)+'<button>Check my revision</button>';
        reveal.append(revise);
        revise.oninput=()=>box.replaceChildren();
        revise.onsubmit=event=>{
          event.preventDefault();
          const k=Number(revise.elements.revision.value);
          show(box,k===1?'Revision correct':'Review the carrier record',[practiceCase,score+'/5 · First record',...lines,update,'Your revision — '+answers[k],
            'Carrier acceptance supports timely shipment. It cannot establish arrival or give the caller authority. Change any selection to try again.'],'practice');
        };
      };
    }
    if(test){
      const feedback=document.querySelector('#consumer-feedback');
      const next=document.querySelector('#consumer-next'),result=document.querySelector('#consumer-review');
      let attempts=0,revisions=0;
      test.oninput=()=>{feedback.replaceChildren();next.replaceChildren();result.replaceChildren()};
      test.onsubmit=e=>{
        e.preventDefault();
        const {score,lines}=grade(test,questions,'consumer');
        test.oninput();
        const original=score+'/5 · Self-check · Attempt '+(++attempts);
        show(feedback,original,[quizCase,...lines,'Compare your paper note with this example. The receipt shows $72 and a shipping promise, while actual dispatch is unknown. The separate demand for $12 matches the FTC’s Refund and Recovery Scams warning. Change a choice and check again to retry.'],'answers');
        next.innerHTML='<h2>Reconcile the new record</h2><p>'+followup+'</p><p>Keep the original answers as a record of July 10. On paper, trace what is available at each deadline. Explain which document changes your conclusion and what remains unknown about the caller.</p><form class="ai-form" id="consumer-update">'+review.map(([q,answers],i)=>options('update'+i,q,answers)).join('')+'<button>Check the ledger</button></form>';
        const form=next.querySelector('form');
        form.oninput=()=>result.replaceChildren();
        form.onsubmit=event=>{
          event.preventDefault();
          const checked=grade(form,review,'update');
          show(result,checked.score+'/3 · Ledger review · Attempt '+(++revisions),[quizCase,original,...lines,followup,...checked.lines,
            'Compare your note. The dated R7 credit changes the refund record. Keep the two notices alongside that entry so a reviewer can trace the duplication. Dispatch and the caller’s authority remain unverified. Edit a ledger choice to retry.'],'ledger');
        };
      };
    }
  }
  return {start,layout,after,mount};
})();
