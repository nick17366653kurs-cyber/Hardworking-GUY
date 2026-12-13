const {test}=require('node:test');
const assert=require('node:assert/strict');
const {readFileSync}=require('node:fs');
const {join}=require('node:path');
const {runInNewContext}=require('node:vm');
const read=f=>readFileSync(join(__dirname,'..','dist',f),'utf8');
const g=runInNewContext(read('guide.js')+';BANK_GUIDE');
const leaves=ts=>ts.flatMap(t=>t.topics?.length?leaves(t.topics):[t]);
const ids=new Set(Object.values(g.taxonomy).flatMap(gs=>gs.flatMap(gr=>leaves(gr.topics).map(t=>t.id))));
test('topic order preserves the original taxonomy sizes',()=>{
  assert.equal(ids.size,61);
  for(const [chapter,n] of Object.entries({trust:16,control:20,credit:25})){
    assert.equal(g.taxonomy[chapter].flatMap(gr=>leaves(gr.topics)).length,n,chapter);
  }
});
test('there are no lesson-diagram payloads or diagram-only references',()=>{
  assert.deepEqual(Object.keys(g),['taxonomy']);
  assert.doesNotMatch(read('guide.js'),/fig-trust|fig-control|fig-credit/);
});
