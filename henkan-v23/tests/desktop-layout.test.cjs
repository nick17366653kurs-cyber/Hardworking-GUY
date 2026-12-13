const test=require("node:test"),assert=require("node:assert/strict"),fs=require("node:fs"),vm=require("node:vm"),path=require("node:path");
const data=["content.js","guide.js","exam-bank.js","app.js"].map(f=>fs.readFileSync(path.join(__dirname,"../dist",f),"utf8"));
function render(p,saved={},official=[]) {
  const surface={innerHTML:"",addEventListener(){},querySelector:()=>null,focus(){}};
  const document={body:{dataset:{}},querySelector:s=>s==="#main"?surface:s===".skip"?{addEventListener(){}}:null,querySelectorAll:()=>[],getElementById:()=>null};
  vm.runInNewContext(data.join("\n"),{document,location:{hash:"#"+p},localStorage:{getItem(){return JSON.stringify(saved)}},window:{addEventListener(){},scrollTo(){}},URL,setTimeout,BANK_OFFICIAL_PAPERS:official},{timeout:8000});
  return surface.innerHTML;
}
test("home offers three large subject entries, no mixed mode and separate subject statistics",()=>{
  const home=render("home");
  for(const c of ["trust","control","credit"]){
    const m=home.match(new RegExp('data-panel-subject="'+c+'"[\\s\\S]+?</article>'))?.[0];
    assert.ok(m,c);
    assert.ok(m.includes('#learn/'+c));
    assert.ok(m.includes('#practice/'+c));
    assert.ok(m.includes('#stats/'+c));
  }
  assert.doesNotMatch(home,/每日混題|跨科/);
});
test("topic view keeps the subject table of contents beside the bank and omits diagrams",()=>{
  const topic=render("learn/trust/t-c1/core");
  assert.match(topic,/class="subject-topic-aside"/);
  assert.match(topic,/class="subject-topic-mobile"/);
  assert.match(topic,/#learn\/trust\/t-c1" aria-current="page"/);
  assert.match(topic,/精選題[\s\S]+延伸練習/);
  assert.doesNotMatch(topic,/重點圖解|study-chart/);
});

const titles=[
  '信託業業務人員信託業務專業測驗',
  '銀行內部控制與內部稽核測驗（一般金融）',
  '初階授信人員專業能力測驗',
];
test("home panels use the exact three official publisher exam titles",()=>{
 const home=render("home");
 for(const title of titles)assert(home.includes(title),title);
 assert.equal((home.match(/class="subject-panel"/g)||[]).length,3);
});
test("source page has three publisher groups, correct period boundaries, and only official paper links",()=>{
 const fake=[{id:'trust',periods:[
   {label:'第58期',links:[{label:'專業試題',url:'https://service.tabf.org.tw/a.pdf'},{label:'private',url:'https://personal.chatgpt.site/a'},{label:'unsafe',url:'javascript:throw(1)'},{label:'local',url:'/exam-papers/trust-58-law.pdf'}],note:'Not for rendering'},
   {label:'第59期',links:[{label:'答案',url:'https://service.tabf.org.tw/b.pdf'},{label:'lookalike',url:'https://tabf.org.tw.example.com/b.pdf'}]},
 ]}];
 const source=render("sources",{},fake);
 assert.equal((source.match(/class="paper-group"/g)||[]).length,3);
 assert.equal((source.match(/<dt>第\d+[期屆]<\/dt>/g)||[]).length,20);
 for(const title of titles)assert(source.includes(title),title);
 for(const range of ['58–62期','45–49期','39–48屆'])assert(source.includes(range),range);
 assert.match(source,/第58期.*service\.tabf\.org\.tw\/a\.pdf.*exam-papers\/trust-58-law\.pdf/);
 assert.match(source,/第59期.*service\.tabf\.org\.tw\/b\.pdf/);
 assert.match(source,/官方歷屆試題索引/);
 assert.doesNotMatch(source,/chatgpt\.site|example\.com|javascript:|Not for rendering|法規沿革|講義/);
});
test("actual official asset is loaded and old credit links open the original sorted question numbers",()=>{
 const index=fs.readFileSync(path.join(__dirname,"../dist/index.html"),"utf8");
 const asset=fs.readFileSync(path.join(__dirname,"../dist/exam-sources.js"),"utf8");
 const catalog=vm.runInNewContext(asset+"\nBANK_OFFICIAL_PAPERS");
 assert(index.includes('src="exam-sources.js"')&&index.indexOf('src="exam-sources.js"')<index.indexOf('src="app.js"'));
 for(const g of catalog)for(const p of g.periods)for(const link of p.links){
   if(link.url.startsWith("/exam-papers/")){
     const raw=fs.readFileSync(path.join(__dirname,"../dist",link.url.slice(1)));
     assert.equal(raw.subarray(0,5).toString(),"%PDF-",link.url);
   }
 }
 const s=render("sources",{},catalog);
 assert.equal((s.match(/>本站試題<\/a>/g)||[]).length,7);
 assert.doesNotMatch(s,/歷屆網頁|\.chatgpt\.site|上方資源/);
 for(let period=39;period<=45;period++){
   assert(s.includes('href="#papers/credit/'+period+'"'));
   const p=render("papers/credit/"+period);
   assert.match(p,/<h2>授信法規<\/h2>/);
   assert.match(p,/<h2>授信實務<\/h2>/);
   assert.equal((p.match(/<li value=/g)||[]).length,130);
   assert.equal((p.match(/<summary>查看答案<\/summary>/g)||[]).length,130);
   assert.doesNotMatch(p,/data-card-answer|data-quiz-reveal|\.chatgpt\.site/);
 }
});
