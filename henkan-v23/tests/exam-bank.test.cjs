const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict'),test=require('node:test');
const read=(x)=>fs.readFileSync(path.join(__dirname,'..','dist',x),'utf8');
const ctx={};for(const [file,name] of [['guide.js','BANK_GUIDE'],['exam-bank.js','BANK_EXAMS']])vm.runInNewContext(read(file)+';this.'+name+'='+name,ctx);
const {questions,topicQuestionIds,sources,audit,historyWarning}=ctx.BANK_EXAMS;
const plain=x=>JSON.parse(JSON.stringify(x));
const byId=new Map(questions.map(q=>[q.id,q]));
const sourceBy=new Map(sources.map(s=>[s.id,s]));
const legal=/^https:\/\/(?:www\.tabf\.org\.tw|service\.tabf\.org\.tw|trust-exam-handbook\.nick1736665-3-kurs\.chatgpt\.site)(?:\/|$)/;
const normal=s=>s.normalize('NFKC').replace(/\s+/g,'');
test('2600 source exam questions only, unique paper-scoped ids and 4 intact alternatives',()=>{
 assert.equal(questions.length,2600);assert.equal(byId.size,2600);
 assert.deepEqual(Object.fromEntries(['trust','control','credit'].map(x=>[x,questions.filter(q=>q.chapter===x).length])),{trust:650,control:650,credit:1300});
 for(const q of questions){
  assert.match(q.id,/^ex-(trust|control|credit)-\d+-(law|practice|1|2)-\d+$/);
  assert.match(q.originalId,q.chapter==='trust'?/^exam-\d+-(law|practice)-\d+$/:q.chapter==='control'?/^(?:s2)?e\d+-\d+$/:/^\d+-[12]:\d+$/);
  assert.equal(q.options.length,4);assert.equal(new Set(q.options.map(normal)).size,4);
  assert.ok(q.prompt.trim()&&q.options.every(x=>x.trim()));
  assert.ok(!/[\ufffd\ue000-\uf8ff]|\(cid:\d+\)/.test([q.prompt,...q.options].join('')));
  assert.ok(Number.isInteger(q.answer)&&q.answer>=0&&q.answer<=3);
  assert.equal(q.tier,q.level===1?'core':'other');if(q.originalCurated)assert.equal(q.level,1);
 }
 assert.equal(questions.filter(q=>q.originalCurated).length,762);
 assert.ok(!read('exam-bank.js').includes('existingMistakes'));
 assert.ok(!read('exam-bank.js').includes('personal-notes.pdf'));
 assert.ok(!read('exam-bank.js').includes('lecture.pdf'));
});
test('40 publisher papers with ordered consecutive numbering and source links',()=>{
 assert.equal(sources.length,40);assert.equal(audit.originalPaperCount,40);
 for(const q of questions){assert.match(q.sourceUrl,legal);assert.match(q.answerUrl,legal);assert.ok(sourceBy.get(q.sourceId));assert.equal(typeof q.period,'number');assert.match(q.periodLabel,/^第\d+[期屆]$/);}
 for(const s of sources){
  const pool=questions.filter(x=>x.sourceId===s.id);const expected=s.id.endsWith('-1')?50:80;
  assert.deepEqual(plain(pool.map(q=>q.number)),Array.from({length:expected},(_,i)=>i+1));
  assert.strictEqual(pool[0].subject,pool.at(-1).subject);
  assert.match(s.indexUrl,/LicenseHistoryExam\.aspx$/);assert.ok(s.note.includes('現行法'));
 }
 assert.ok(historyWarning.includes('可能'));
});
test('all 61 topic leaves contain both tiers, each question mapped exactly once',()=>{
 let leaves=[];function visit(items){for(const x of items)x.topics?visit(x.topics):leaves.push(x.id);}
 for(const g of Object.values(ctx.BANK_GUIDE.taxonomy))for(const s of g)visit(s.topics);
 assert.equal(leaves.length,61);
 assert.deepEqual(Object.keys(topicQuestionIds).sort(),leaves.sort());
 const mapped=[];
 for(const [topic,ids] of Object.entries(topicQuestionIds)){
  const pool=ids.map(id=>byId.get(id));assert.ok(pool.every(q=>q.topicId===topic));assert.ok(pool.some(q=>q.level===1));assert.ok(pool.some(q=>q.level===2));mapped.push(...ids);
 }
 assert.equal(mapped.length,2600);assert.equal(new Set(mapped).size,2600);
 assert.equal(questions.filter(q=>q.crossSubjectTopic).length,213);
 for(const q of questions.filter(q=>q.crossSubjectTopic))assert.equal(q.subject,'授信實務');
 assert.equal(questions.filter(q=>q.warnings.length).length,94);
});


test('official Credit 48 law item 49 accepts any submitted option only',()=>{const item=byId.get('ex-credit-48-1-49');assert.deepEqual(plain(item.acceptedAnswers),[0,1,2,3]);assert.match(item.notice,/未作答不給分/);assert.match(item.answerUrl,/695006-3\.pdf/);assert.equal(questions.filter(q=>q.acceptedAnswers).length,1);assert.equal(audit.keyAudit.officialSingle+audit.keyAudit.officialAllCredit+audit.keyAudit.originalKeysOnly,2600);});
