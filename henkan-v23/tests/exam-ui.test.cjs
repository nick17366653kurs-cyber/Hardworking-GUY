const test=require("node:test"),assert=require("node:assert/strict"),fs=require("node:fs"),vm=require("node:vm"),path=require("node:path");
const scripts=["content.js","guide.js","exam-bank.js","app.js"].map(f=>fs.readFileSync(path.join(__dirname,"../dist",f),"utf8"));
const [guide,bank]=vm.runInNewContext(scripts.slice(1,3).join("\n")+"\n[BANK_GUIDE,BANK_EXAMS]");
const questions=new Map(bank.questions.map(q=>[q.id,q]));
function app(page,seed={}, explanations={}, tables={}, questionNotes={}){
  let saved=seed,hash="#"+page;
  const handlers={},windowEvents={}, root={innerHTML:"",addEventListener:(n,f)=>{handlers[n]=f},querySelector:()=>null,focus(){}};
  const location={get hash(){return hash},set hash(h){hash=h.startsWith("#")?h:"#"+h}};
  const document={body:{dataset:{}},querySelector:s=>s==="#main"?root:s===".skip"?{addEventListener(){}}:null,querySelectorAll:()=>[],getElementById:()=>null,createElement(){throw Error("unit fixture does not download")}};
  const localStorage={getItem:k=>{assert.equal(k,"banking-practice-desk:v1");return JSON.stringify(saved)},setItem:(k,v)=>{assert.equal(k,"banking-practice-desk:v1");saved=JSON.parse(v)}};
  const window={addEventListener:(n,f)=>{windowEvents[n]=f},scrollTo(){},confirm:()=>true};
  vm.runInNewContext(scripts.join("\n"),{document,location,localStorage,window,URL,setTimeout,BANK_EXPLANATIONS:explanations,BANK_TOPIC_TABLES:tables,BANK_QUESTION_NOTES:questionNotes}, {timeout:30000});
  return {get saved(){return saved},get html(){return root.innerHTML},go(p){location.hash=p;windowEvents.hashchange()},click(dataset={},attrs=[]){handlers.click({target:{closest:()=>({dataset,disabled:false,hasAttribute:n=>attrs.includes(n),setAttribute(){}})}});windowEvents.hashchange()}};
}
const trust=bank.questions.filter(q=>q.topicId==="t-c1"&&q.level===1);
test("an unresolved exam question uses a separate note after mistakes, never a substitute explanation",()=>{
  const q=trust[0], wrong=(q.answer+1)%q.options.length;
  const seed={session:{mode:"drill",scope:"trust",index:0,items:[{id:q.id,answer:null}]}};
  const notes={[q.id]:{text:"考試當時版本待核，本題仍沿用公布答案。",source:"javascript:alert(1)"}};
  const r=app("quiz",seed,{}, {}, notes);
  assert.doesNotMatch(r.html,/class="question-note"/);
  r.click({answer:String(wrong)});
  assert.match(r.html,/class="question-note"/);
  assert.doesNotMatch(r.html,/class="answer-explanation"|javascript:alert/);
  const success=app("quiz",seed,{}, {}, notes);success.click({answer:String(q.answer)});
  assert.doesNotMatch(success.html,/class="question-note"/);
});
test("every historical item has an explanation, a distinct note, or an official all-credit notice",()=>{
  const d=path.join(__dirname,"../dist");
  const load=(file,key)=>vm.runInNewContext(fs.readFileSync(path.join(d,file),"utf8")+"\n"+key);
  const explanation=load("explanations.js","BANK_EXPLANATIONS");
  const notes=load("question-notes.js","BANK_QUESTION_NOTES");
  for(const id of Object.keys(notes)){
    assert(questions.has(id),id);
    assert(!Object.hasOwn(explanation,id),id);
    assert.equal(typeof notes[id].text,"string",id);
    if(notes[id].source)assert.match(notes[id].source,/^https:\/\//,id);
  }
  for(const q of questions.values()){
    const exception=q.acceptedAnswers?.length===q.options.length&&!!q.notice;
    assert.equal(Number(Object.hasOwn(explanation,q.id))+Number(Object.hasOwn(notes,q.id))+Number(exception),1,q.id);
  }
});
test("whole-section ungraded reveal continues across pages; single reset reopens a question",()=>{
  const p="learn/trust/t-c1/other", r=app(p,{}), section=bank.questions.filter(q=>q.topicId==="t-c1"&&q.level===2);
  assert.match(r.html,/顯示本區全部答案/);
  r.click({revealScope:p});
  assert.match(r.html,/已顯示答案，不計分/);
  assert.equal(r.saved.log?.length||0,0);
  r.go(p+"/2");assert.match(r.html,/已顯示答案，不計分/);
  assert.ok(section.length>12);
  r.go(p);r.click({cardReset:section[0].id});
  assert.match(r.html,new RegExp("data-card-reveal=\""+section[0].id+"\""));
});
test("star survives reopen; reveal never counts while actual answer updates real stats",()=>{
  const q=trust[0],r=app("learn/trust/t-c1");
  r.click({cardReveal:q.id});assert.equal(r.saved.log?.length||0,0);
  r.click({star:q.id});assert.equal(r.saved.stars[q.id],true);
  r.go("review/star");assert.ok(r.html.includes(q.prompt));
  r.click({cardReset:q.id});
  r.click({qid:q.id,cardAnswer:String(q.answer)});
  assert.equal(r.saved.log.length,1);assert.equal(r.saved.log[0].ok,true);
  r.go("stats");assert.match(r.html,/100%/);assert.match(r.html,/已達成/);assert.match(r.html,/下載 9:16 回顧圖/);
});
test("old marks and interrupted exercise are retained while active drill uses only historical exam items",()=>{
  const ids=guide.taxonomy.trust.flatMap(g=>g.topics.map(t=>t.id));
  const old={mode:"lesson",index:0,items:[{id:"trust-roles-1",answer:null,order:[0,1,2,3]}]};
  const r=app("practice/trust",{marks:{"trust-roles-1":{count:3,ok:false}},session:old,drill:{trust:{ids}}});
  r.click({mode:"drill",scope:"trust"});
  const items=r.saved.session.items;assert.equal(items.length,10);assert.equal(new Set(items.map(i=>i.id)).size,10);
  assert.ok(items.every(i=>questions.has(i.id)));
  assert.equal(r.saved.marks["trust-roles-1"].count,3);assert.deepEqual(r.saved.legacySession,old);
  const q=questions.get(items[0].id);
  assert.ok(r.html.indexOf(q.options[0])<r.html.indexOf(q.options[1]));
  r.click({},["data-quiz-reveal"]);assert.equal(r.saved.log.length,0);assert.equal(r.saved.session.items[0].revealed,true);
  r.click({},["data-next"]);assert.equal(r.saved.session.index,1);
});
test("published multiple-accepted-answer exceptions accept each allowed option",()=>{
 const q=bank.questions.find(q=>q.acceptedAnswers?.length>1);if(!q)return;
 const val=q.acceptedAnswers.find(x=>x!==q.answer);
 const r=app("quiz",{session:{mode:"topic",index:0,items:[{id:q.id,answer:null}]}});
 r.click({answer:String(val)});assert.equal(r.saved.log[0].ok,true);
 assert.match(r.html,/原公布答案/);
});
test("weekly and year cards use measured sessions, peak local hour and meaningful strongest subject",()=>{
  const when=new Date();when.setHours(17,4,0,0);const base=when.getTime();
  const team=bank.questions.filter(q=>q.topicId==="t-c1").slice(0,4);
  const log=team.map((q,i)=>({id:q.id,ok:i!==2,at:base+i*1000}));
  const r=app("stats",{log});
  assert.match(r.html,/近 7 天作答 4 次/);
  assert.match(r.html,/17:00/);
  assert.match(r.html,/信託概論與分類 75%/);
  assert.match(r.html,/最長連對<\/dt><dd>2 題/);
  assert.match(app("stats",{log:log.slice(0,2)}).html,/資料不足/);
});

test("topic retry makes the same question answerable; undo restores older legitimate marks",()=>{
 const q=trust[0],wrong=(q.answer+1)%q.options.length,r=app("learn/trust/t-c1");
 r.click({qid:q.id,cardAnswer:String(wrong)});assert.match(r.html,/重答/);assert.match(r.html,/撤銷這次作答/);assert.equal(r.saved.marks[q.id].ok,false);
 r.click({cardReset:q.id});r.click({qid:q.id,cardAnswer:String(q.answer)});
 assert.equal(r.saved.marks[q.id].ok,true);assert.equal(r.saved.log.length,2);
 r.click({cardUndo:q.id});assert.equal(r.saved.log.length,1);assert.equal(r.saved.marks[q.id].ok,false);
 r.click({qid:q.id,cardAnswer:String(q.answer)});r.go("review/trust");
 assert.match(r.html,/目前沒有錯題/);
});
test("dedicated drill reloads latest answer and can undo or retry without advancing",()=>{
 const q=trust[0],wrong=(q.answer+1)%q.options.length,r=app("quiz",{session:{mode:"drill",scope:"trust",index:0,items:[{id:q.id,answer:null}]}});
 r.click({answer:String(wrong)});assert.match(r.html,/data-quiz-reset/);assert.match(r.html,/data-quiz-undo/);
 const reopened=app("quiz",r.saved);reopened.click({},["data-quiz-undo"]);
 assert.equal(reopened.saved.log.length,0);assert.equal(reopened.saved.marks[q.id],undefined);
 assert.equal(reopened.saved.session.items[0].answer,null);
 reopened.click({answer:String(wrong)});reopened.click({},["data-quiz-reset"]);
 assert.equal(reopened.saved.session.index,0);assert.equal(reopened.saved.log.length,1);
 reopened.click({answer:String(q.answer)});assert.equal(reopened.saved.log.length,2);assert.equal(reopened.saved.marks[q.id].ok,true);
});
test("subject separation for wrongs, stars, sessions, stats and removed mixed resume",()=>{
 const t=trust[0],c=bank.questions.find(q=>q.chapter==="control"), now=Date.now();
 const old={mode:"daily",index:0,items:[{id:t.id,answer:null},{id:c.id,answer:null}]};
 const r=app("stats/trust",{log:[{id:t.id,ok:true,at:now},{id:c.id,ok:false,at:now}],marks:{[c.id]:{count:1,ok:false}},stars:{[c.id]:true},session:old});
 assert.match(r.html,/100%/);r.go("stats/control");assert.match(r.html,/0%/);assert.doesNotMatch(r.html,/100%/);
 r.go("review/trust");assert.match(r.html,/目前沒有錯題/);r.go("review/control");assert.ok(r.html.includes(c.prompt));
 r.go("review/trust/star");assert.match(r.html,/目前沒有星號題/);r.go("review/control/star");assert.ok(r.html.includes(c.prompt));
 r.go("quiz");assert.match(r.html,/尚未開始練習/);assert.equal(r.saved.log.length,2);assert.deepEqual(r.saved.legacySession,old);
 r.go("practice/control");assert.doesNotMatch(r.html,/每日混題|data-mode="daily"/);
});

test("answer labels and source stay in place; standalone exact-ID explanations only appear for actual mistakes",()=>{
 const q=trust[0], wrong=(q.answer+1)%q.options.length, detail='先區分擁有權和管理責任，再判別題目中的當事人。';
 const trusted={[q.id]:{text:detail,source:'https://example.com/authority',sourceLabel:'核對資料'}};
 const banned=/class="feedback"|<h3[^>]*>(?:答對了|已加入錯題|正確答案|答案（不計分）)<\/h3>/;
 for(const quiz of [false,true]) {
   const session={mode:'drill',scope:'trust',index:0,items:[{id:q.id,answer:null}]};
   const r=quiz?app('quiz',{session},trusted):app('learn/trust/t-c1',{},trusted);
   const reveal=()=>quiz?r.click({},['data-quiz-reveal']):r.click({cardReveal:q.id});
   const retry=()=>quiz?r.click({},['data-quiz-reset']):r.click({cardReset:q.id});
   const undo=()=>quiz?r.click({},['data-quiz-undo']):r.click({cardUndo:q.id});
   const choose=i=>quiz?r.click({answer:String(i)}):r.click({qid:q.id,cardAnswer:String(i)});
   reveal();assert.match(r.html,/已顯示答案，不計分/);assert.match(r.html,/>正解<\/span>/);assert.doesNotMatch(r.html,/class="answer-explanation"|你的選擇/);
   assert.equal(r.saved.log?.length||0,0);
   retry();choose(q.answer);assert.match(r.html,/正解 · 你的選擇/);assert.doesNotMatch(r.html,/class="answer-explanation"/);assert.equal(r.saved.log.length,1);
   retry();choose(wrong);assert.match(r.html,/你的選擇 · 不正確/);assert.match(r.html,/<h3>詳解<\/h3>/);assert.ok(r.html.includes(detail));assert.match(r.html,/核對資料|原公布答案/);assert.doesNotMatch(r.html,banned);
   undo();assert.equal(r.saved.marks[q.id].ok,true);assert.equal(r.saved.log.length,1);assert.doesNotMatch(r.html,/class="answer-explanation"/);
 }
 const r=app('quiz',{session:{mode:'drill',scope:'trust',index:0,items:[{id:q.id,answer:null}]}},{[q.id]:{text:'正確答案：'+q.options[q.answer]}});
 r.click({answer:String(wrong)});assert.doesNotMatch(r.html,/class="answer-explanation"/);assert.match(r.html,/試題來源|原公布答案/);
});

test("the standalone sourced draft is loaded before the runtime and matches known historical IDs",()=>{
 const html=fs.readFileSync(path.join(__dirname,"../dist/index.html"),"utf8");
 const asset=fs.readFileSync(path.join(__dirname,"../dist/explanations.js"),"utf8");
 assert(html.indexOf('src="explanations.js"')>=0 && html.indexOf('src="explanations.js"')<html.indexOf('src="app.js"'));
 const map=vm.runInNewContext(asset+"\nBANK_EXPLANATIONS");
 assert(Object.keys(map).length>0);
 for(const [id,e] of Object.entries(map)){
   assert(questions.has(id),id);
   assert.equal(typeof e.text,'string',id);
   assert.match(e.source,/^https:\/\//,id);
 }
 const q=questions.get("ex-trust-58-law-1"),r=app("quiz",{session:{mode:"drill",scope:"trust",index:0,items:[{id:q.id,answer:null}]}},map);
 r.click({answer:String((q.answer+1)%q.options.length)});
 assert.match(r.html,/信託法第71條/);
 assert(r.html.includes(map[q.id].text));
});

test("selected complex topics render one semantic table, with no separate summary or sources",()=>{
 const entrance=fs.readFileSync(path.join(__dirname,"../dist/index.html"),"utf8");
 const tableAsset=fs.readFileSync(path.join(__dirname,"../dist/topic-tables.js"),"utf8");
 assert.match(entrance,/src="topic-tables\.js"><\/script><script defer src="app\.js"/);
 const tables=vm.runInNewContext(tableAsset+"\nBANK_TOPIC_TABLES");
 assert(Object.keys(tables).length<new Set(bank.questions.map(q=>q.topicId)).size);
 const subjects=new Set();
 for (const [id,table] of Object.entries(tables)){
   assert.deepEqual(Object.keys(table).sort(),["columns","rows","title"],id);
   assert.equal(table.columns.length,3);
   assert(table.rows.length>=3&&table.rows.length<=7,id);
   assert(table.rows.every(row=>row.length===3&&row.every(cell=>typeof cell==="string"&&cell.trim()&&!/https?:\/\//.test(cell))),id);
   const sub=bank.questions.find(q=>q.topicId===id)?.chapter;
   assert(sub,id);
   subjects.add(sub);
   const view=app('learn/'+sub+'/'+id,{}, {},tables);
   assert.match(view.html,/<caption>.+<\/caption>/);
   assert.match(view.html,/<th scope="row">.+<\/th>/);
   assert.match(view.html,/<th scope="col">.+<\/th>/);
   assert(view.html.indexOf('<caption>')<view.html.indexOf('class="exam-tabs"'));
   const block=view.html.split('class="topic-compare"')[1].split("</div>")[0];
   assert.doesNotMatch(block,/<p(?:\s|>)|<a(?:\s|>)|<ul(?:\s|>)|例題原卷|法規依據/);
 }
 assert.deepEqual([...subjects].sort(),["control","credit","trust"]);
 const unselected=bank.questions.find(q=>q.chapter==="trust"&&!Object.hasOwn(tables,q.topicId));
 const simple=app('learn/trust/'+unselected.topicId,{}, {},tables);
 assert.doesNotMatch(simple.html,/topic-compare/);
 assert.doesNotMatch(app('learn/trust',{}, {},tables).html,/topic-compare/);
 assert.doesNotMatch(app('practice/credit',{}, {},tables).html,/topic-compare/);
});
