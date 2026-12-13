const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const root=process.argv[2]??process.cwd();const f=(x)=>path.join(root,x),read=(x)=>fs.readFileSync(f(x),'utf8');
const sandbox={window:{}};
for(const p of ['original-control/.sites-checkout/dist/data.js','original-control/.sites-checkout/dist/data2.js','original-control/.sites-checkout/dist/priority.js','original-credit/.sites-checkout/dist/data.js','finance-site/dist/guide.js'])vm.runInNewContext(read(p),sandbox,{filename:p});
vm.runInNewContext('this.guide=BANK_GUIDE',sandbox);
const guide=sandbox.guide, trust=JSON.parse(read('original-trust/.sites-checkout/dist/data.json')), window=sandbox.window;
const list=[];for(const [chapter,groups] of Object.entries(guide.taxonomy)){
 function visit(children,subject){for(const t of children)if(t.topics)visit(t.topics,subject);else list.push({...t,subject,chapter});}
 groups.forEach(g=>visit(g.topics,g.title));
}
const topicById=new Map(list.map(t=>[t.id,t]));
const tabf='https://www.tabf.org.tw/LicenseHistoryExam.aspx';
const official='https://service.tabf.org.tw/BEExam/Doc/ExamHistoryEdit/';
const creditOriginal='https://credit-exam-study-2026.fdjslkbljkhlt.chatgpt.site';
const trustOriginal='https://trust-exam-handbook.nick1736665-3-kurs.chatgpt.site';
const names={trust:'信託業業務人員信託業務專業測驗',control:'銀行內部控制與內部稽核測驗（一般金融）',credit:'初階授信人員專業能力測驗'};
const examCodes={control:{45:576567,46:605629,47:617841,48:647394,49:663412},trust:{61:644262,62:666078},credit:{39:484009,40:516911,41:534652,42:564743,43:576565,44:605626,45:617839,46:647391,47:663410,48:695006}};
const creditPeriods=new Map(Object.entries(examCodes.credit).map(([p,code])=>[String(code),Number(p)]));
const sources=new Map(),questions=[],topicQuestionIds={}; const historyWarning='依歷屆答案判分。當時適用規定可能與現行法不同。';
const clean=s=>String(s??'').replace(/\r\n/g,'\n').replace(/[\t\u00a0]+/g,' ').trim();
const canon=s=>s.normalize('NFKC').replace(/\s+/g,'');
const textualErrors=/[\uFFFD\uE000-\uF8FF]|\(cid:\d+\)/;
function source(chapter,period,subject,slot,localFile,edition){
 const id='exam-src-'+chapter+'-'+period+'-'+slot;
 const title=names[chapter]+'｜第'+period+(chapter==='credit'?'屆':'期')+'｜'+subject;
 if(!sources.has(id)){
  const code=examCodes[chapter][period];
  const url=code?official+code+'-'+slot+'.pdf':trustOriginal+'/'+localFile;
  const answerUrl=code?official+code+'-3.pdf':trustOriginal+'/sources/'+period+'-answers.pdf';
  const earlierCredit=chapter==='credit'&&period<46;
  sources.set(id,{id,title,url,answerUrl,indexUrl:tabf,alternateUrl:earlierCredit?creditOriginal:undefined,availability:earlierCredit?'unverified':'linked',notice:historyWarning,note:historyWarning+(earlierCredit?' 這屆未列在目前公開索引；如原卷網址未能開啟，請回查授信研習室。':'')+(edition?' '+edition:'')});
 }
 return sources.get(id);
}
function push(q){
 assert.ok(topicById.has(q.topicId),q.id+' unknown topic '+q.topicId);
 assert.ok(q.prompt&&q.options.length===4&&q.options.every((s)=>s&&!textualErrors.test(s))&&!textualErrors.test(q.prompt),q.id+' OCR shape');
 assert.equal(new Set(q.options.map(canon)).size,4,q.id+' duplicate choices');
 assert.ok(Number.isInteger(q.answer)&&q.answer>=0&&q.answer<4,q.id+' answer');
 q.lesson=topicById.get(q.topicId).lessonIds?.[0]??'ext-'+q.topicId;
 q.level=q.originalCurated?1:2;
 q.tier=q.level===1?'core':'other';
 q.warnings=q.warnings.filter(Boolean);
 q.notice=q.warnings.join(' ');
 q.rule='';
 questions.push(q);
 (topicQuestionIds[q.topicId]??=[]).push(q.id);
}
const historicalTrust=trust.questions.filter(q=>/^exam-\d+-(?:law|practice)-\d+$/.test(q.id));
const tSelected=new Set(trust.slides.flatMap(s=>s.selected??[]));const tSlides=new Map(trust.slides.map(s=>[s.id,s]));
for(const q of historicalTrust){
 const subject=q.subject==='law'?'信託法規':'信託實務',s=source('trust',q.period,subject,q.subject==='law'?1:2,q.file);
 const warnings=[];
 if(q.regulationReview)warnings.push('原站標記為法規複習，解答沿用該期，請留意版本差異。');
 if(q.corrections?.length)warnings.push(...q.corrections.map(x=>'原站註記：'+x.title+'；本題以原卷計分。'));
 push({id:'ex-trust-'+q.period+'-'+q.subject+'-'+q.number,chapter:'trust',topicId:'t-'+q.chapter,period:q.period,number:q.number,periodLabel:'第'+q.period+'期',subject,sourceId:s.id,sourceUrl:s.url+'#page='+q.page,answerUrl:s.answerUrl,sourcePage:q.page,sourcePages:q.pages,source:s.title,bankOrigin:'trust',originalId:q.id,prompt:clean(q.stem),options:q.options.map(clean),answer:q.answer,why:clean(q.explanation),notes:[],warnings,warningRefs:(q.corrections??[]).map(c=>({title:c.title,url:c.url})),concept:q.topic||tSlides.get(q.slide)?.title,originalCurated:tSelected.has(q.id)});
}
const numberPrefix=/^\s*[0-9０-９]{1,2}\s*[.．、]\s*/;
const optionsRx=/[（(]\s*([1-4１-４])\s*[）)]/g;
function splitControl(text,id){
 const opts=[...text.matchAll(optionsRx)];assert.equal(opts.map(m=>m[1].normalize('NFKC')).join(''),'1234',id);
 const norm=s=>clean(s.replace(/[\t\r\n]+/g,' ').replace(/ {2,}/g,' '));
 return [norm(text.slice(0,opts[0].index).replace(numberPrefix,'')),opts.map((m,i)=>norm(text.slice(m.index+m[0].length,opts[i+1]?.index??text.length)))];
}
for(const [slot,d] of [[1,window.REVIEW_DATA],[2,window.REVIEW_DATA2]]){
 const subject=slot===1?'科目一・法規':'科目二・內控內稽';
 const curated=new Set(d.slides.flatMap(s=>s.priorityIds??[])),cSlides=new Map(d.slides.map(s=>[s.id,s]));
 for(const q of d.questions.filter(q=>q.kind==='exam')){
  const [prompt,options]=splitControl(q.text,q.id),s=source('control',q.term,subject,slot,null);
  push({id:'ex-control-'+q.term+'-'+slot+'-'+q.number,chapter:'control',topicId:'i-'+(slot===1?'law':'practice')+'-'+q.topicChapter,period:q.term,number:q.number,periodLabel:'第'+q.term+'期',subject,sourceId:s.id,sourceUrl:s.url+'#page='+q.pages[0],answerUrl:s.answerUrl,sourcePage:q.pages[0],sourcePages:q.pages,source:s.title,bankOrigin:'control',originalId:q.id,prompt,options,answer:'ABCD'.indexOf(q.answer),why:'',notes:[],warnings:q.notice?[clean(q.notice)]:[],concept:cSlides.get(q.slide)?.priorityTopics?.[q.id]?.[0]??cSlides.get(q.slide)?.title,originalCurated:curated.has(q.id)});
 }
}
const creditList=list.filter(t=>t.chapter==='credit');
const main=new Map(creditList.map(x=>[x.subject+'|'+x.title,x]));
let creditFallback=0;
for(const q of window.QUESTIONS){
 const m=q.id.match(/^(\d+)-([12]):(\d+)$/);assert.ok(m,q.id);
 const period=creditPeriods.get(m[1]),slot=Number(m[2]),number=Number(m[3]);const subj=slot===1?'授信法規':'授信實務';assert.ok(period&&q.subject===subj,q.id);
 const s=source('credit',period,subj,slot,null);
 const exact=main.get(subj+'|'+q.topic);
 const target=exact??creditList.find(t=>t.title===q.topic);assert.ok(target,q.id);
 if(!exact)creditFallback++;
 const warnings=[];
 // Preserve original grading. Do not present an internally conflicting annotation as authoritative.
 const correctOption=q.choices[q.answer-1];const explanation=q.explanation??'';
 const negativeChoice=q.optionExplanations?.[q.answer-1]??'';
 const keyExplicit=[...explanation.matchAll(/(?:正(?:確)?解|正確選項|正確答案|本題答案)[：:\s]*[為是]?\s*[（(]?(?:選項)?\s*([1-4ABCD])\b/g)].map(x=>'ABCD'.includes(x[1])?'ABCD'.indexOf(x[1])+1:Number(x[1]));
 const mismatch=keyExplicit.some(x=>x!==q.answer)||/^(?:這個)?(?:選項錯誤|不是正確答案|並非正解)/.test(negativeChoice);
 if(mismatch)warnings.push('原站附註與歷屆判分鍵可能不一致。這裡保留原鍵，請回查當屆公告。');
 const allCredit=period===48&&slot===1&&number===49;
 if(allCredit)warnings.push('台灣金融研訓院公告：本題有作答一律給分，未作答不給分；沒有唯一正解。');
 push({id:'ex-credit-'+period+'-'+slot+'-'+number,chapter:'credit',topicId:target.id,originalTopic:q.topic,crossSubjectTopic:!exact,period,number,periodLabel:'第'+period+'屆',subject:subj,sourceId:s.id,sourceUrl:s.url,answerUrl:s.answerUrl,sourcePage:null,sourcePages:[],source:s.title,bankOrigin:'credit',originalId:q.id,prompt:clean(q.q),options:q.choices.map(clean),answer:q.answer-1,acceptedAnswers:allCredit?[0,1,2,3]:undefined,why:'',notes:[],warnings,warningRefs:allCredit?[{title:'第48屆台灣金融研訓院答案公告',url:s.answerUrl}]:[],concept:q.groupConcept??q.concept,groupId:q.groupId??'',originalCurated:q.curated===true});
}
const rank={trust:1,control:2,credit:3};
questions.sort((a,b)=>rank[a.chapter]-rank[b.chapter]||a.period-b.period||a.sourceId.localeCompare(b.sourceId)||a.number-b.number);
const qOrder=new Map(questions.map((q,i)=>[q.id,i]));
for(const ids of Object.values(topicQuestionIds))ids.sort((a,b)=>qOrder.get(a)-qOrder.get(b));
assert.equal(questions.length,2600);assert.equal(new Set(questions.map(q=>q.id)).size,2600);
const audit={scope:'三個原站已有的歷屆題，不含講義、擬題或全國所有期別',originalPaperCount:sources.size,counts:{},papers:{},curated:{original:0,added:0},warningCount:0,creditFallback,topicEmpty:[],topicOtherEmpty:[],ocr:'文字結構檢查：四項、答案索引、重複選項、替代與私用字元、連號；非逐題目視複核。',keyAudit:{officialSingle:1689,officialAllCredit:1,originalKeysOnly:910,note:'信託及內控共1300題對官方答案PDF；授信第46–48屆另對官方答案公告，389題單一鍵及1題有作答一律給分。授信第39–45屆保留原站判分鍵，未獨立比對。'}};
for(const [id,s] of sources){const arr=questions.filter(q=>q.sourceId===id);const slot=Number(id.split('-').at(-1));const expected=slot===1?50:80;assert.deepEqual(arr.map(q=>q.number),Array.from({length:expected},(_,i)=>i+1),id);audit.papers[id]={period:arr[0].period,subject:arr[0].subject,count:arr.length,first:arr[0].number,last:arr.at(-1).number};}
for(const x of list){
 const pool=questions.filter(q=>q.topicId===x.id);
 if(!pool.length){audit.topicEmpty.push(x.title);continue}
 const safe=pool.filter(q=>!q.warnings.length).sort((a,b)=>b.period-a.period||a.number-b.number);
 const distinct=new Set(pool.filter(q=>q.level===1).map(q=>canon(q.concept??q.prompt)));
 // Existing curated picks remain unchanged; supplement only themes with fewer than three distinct curated concepts.
 for(const q of safe){if(distinct.size>=3||pool.length<2)break;const k=canon(q.concept??q.prompt);if(!distinct.has(k)&&q.level!==1){distinct.add(k);q.level=1;q.tier='core';q.selectionReason='按主題補入較新的不同考點';audit.curated.added++;}}
 if(!pool.some(q=>q.level===1)&&safe.length){safe[0].level=1;safe[0].tier='core';safe[0].selectionReason='按主題補入較新的考點';audit.curated.added++;}
 if(!pool.some(q=>q.level===2))audit.topicOtherEmpty.push(x.title);
}
for(const q of questions){(audit.counts[q.chapter]??={total:0,core:0,other:0,notices:0}).total++;const c=audit.counts[q.chapter];c[q.tier]++;if(q.originalCurated)audit.curated.original++;if(q.warnings.length){c.notices++;audit.warningCount++;}}
const out={questions,topicQuestionIds,sources:[...sources.values()],historyWarning,officialIndexUrl:tabf,audit};
fs.writeFileSync(f('finance-site/dist/exam-bank.js'),'const BANK_EXAMS = '+JSON.stringify(out)+';\n');
console.log(JSON.stringify({...audit,papers:undefined},null,2));

