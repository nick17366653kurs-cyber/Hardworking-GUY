const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const {join}=require('node:path');
const vm=require('node:vm');
const path=f=>join(__dirname,'..','dist',f);
const read=f=>fs.readFileSync(path(f),'utf8');
test('metadata only: no former synthetic questions in the published site',()=>{
  const b=vm.runInNewContext(read('content.js')+';BANK');
  assert.equal(Object.keys(b.chapters).join(','),'trust,control,credit');
  assert.equal(Object.hasOwn(b,'questions'),false);
  assert.equal(fs.existsSync(path('extra.js')),false);
  assert.ok(b.references.length>=3);
});
test('the static entry loads historical questions, topics, styles, then runtime',()=>{
  const h=read('index.html');
  for(const f of ['content.js','guide.js','exam-bank.js','style.css']){
    assert.ok(h.includes(f),f);
    assert.ok(h.indexOf(f)<h.indexOf('app.js'),f);
    assert.ok(read(f).length>100,f);
  }
  assert.match(h,/<title>行間/);
  assert.doesNotMatch(h,/extra\.js/);
  assert.match(read('app.js'),/localStorage\.setItem/);
});
