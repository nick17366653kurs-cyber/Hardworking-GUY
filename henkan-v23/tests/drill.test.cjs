const test=require("node:test"), assert=require("node:assert/strict"), fs=require("node:fs"), vm=require("node:vm"), path=require("node:path");
const scripts=["content.js","guide.js","exam-bank.js","app.js"].map(f=>fs.readFileSync(path.join(__dirname,"../dist",f),"utf8"));
const [bank,guide,exams]=vm.runInNewContext(scripts.slice(0,3).join("\n")+"\n[BANK,BANK_GUIDE,BANK_EXAMS]");
const questions=new Map(exams.questions.map(q=>[q.id,q]));
const allCredit=guide.taxonomy.credit.flatMap(g=>g.topics.flatMap(t=>(t.topics||[t]).map(x=>x.id)));
const config=(ids,kind="all",unseen=false)=>({marks:{},session:null,drill:{credit:{ids,kind,unseen}}});
function app(state){
  let saved=state, hash="#practice/credit", handlers={}, windowEvents={};
  const location={get hash(){return hash},set hash(value){hash=value.startsWith("#")?value:"#"+value}};
  const root={addEventListener:(name,fn)=>{handlers[name]=fn},querySelector:()=>null,focus(){},innerHTML:""};
  const document={querySelector:s=>s==="#main"?root:s===".skip"?{addEventListener(){}}:null,querySelectorAll:()=>[],getElementById:()=>null};
  const storage={getItem:k=>{assert.equal(k,"banking-practice-desk:v1");return JSON.stringify(saved)},setItem:(k,v)=>{assert.equal(k,"banking-practice-desk:v1");saved=JSON.parse(v)}};
  const window={addEventListener:(n,f)=>{windowEvents[n]=f},scrollTo(){},confirm:()=>true};
  vm.runInNewContext(scripts.join("\n"),{document,location,localStorage:storage,window,URL});
  const click=(dataset,attrs=[])=>{handlers.click({target:{closest:()=>({dataset,hasAttribute:n=>attrs.includes(n)})}});windowEvents.hashchange()};
  return {get saved(){return saved},get html(){return root.innerHTML},click};
}
test("empty topic selection cannot start a drill",()=>{const r=app(config([]));r.click({mode:"drill",scope:"credit"});assert.equal(r.saved.session,null)});
test("single narrow topic uses exact question pool and filter",()=>{
 const r=app(config(["c-law-1"],"core"));r.click({mode:"drill",scope:"credit"});
 const items=r.saved.session.items;assert.equal(items.length, Math.min(10,exams.questions.filter(q=>q.topicId==="c-law-1"&&q.level===1).length));assert.ok(items.every(i=>i.topic==="c-law-1"&&questions.get(i.id).level===1));
 const s=app(config(["c-law-1"],"other"));s.click({mode:"drill",scope:"credit"});
 assert.equal(s.saved.session.items.length, Math.min(10,exams.questions.filter(q=>q.topicId==="c-law-1"&&q.level===2).length));assert.ok(s.saved.session.items.every(i=>i.topic==="c-law-1"&&questions.get(i.id).level===2));
});
test("whole subject draws ten unique questions, balanced by selected topic, and repeat is usable",()=>{
  const r=app(config(allCredit));r.click({mode:"drill",scope:"credit"});
  const items=r.saved.session.items;
  assert.equal(items.length,10);
  assert.equal(new Set(items.map(x=>x.id)).size,10);
  assert.equal(new Set(items.map(x=>x.topic)).size,10);
  for(const item of items){r.click({answer:String(questions.get(item.id).answer)});r.click({},["data-next"])}
  assert.match(r.html,/答對 10 \/ 10 題/);assert.match(r.html,/同範圍再練/);
  r.click({mode:"drill",scope:"credit"},["data-repeat"]);assert.equal(r.saved.session.items.length,10);
  assert.deepEqual(r.saved.drill.credit.ids,[...allCredit]);
});
test("when only unseen is enabled and exhausted, same-scope repeat is suppressed",()=>{
  const seed=config(["c-law-1"],"all",true);for(const q of exams.questions.filter(q=>q.topicId==="c-law-1").slice(2))seed.marks[q.id]={count:1,ok:true};
  const r=app(seed);r.click({mode:"drill",scope:"credit"});assert.equal(r.saved.session.items.length,2);
  for(const item of r.saved.session.items){r.click({answer:String(questions.get(item.id).answer)});r.click({},["data-next"])}
  assert.doesNotMatch(r.html,/同範圍再練/);assert.match(r.html,/調整範圍/);
});
