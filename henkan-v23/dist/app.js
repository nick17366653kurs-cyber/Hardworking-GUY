"use strict";
(() => {
  const {chapters,references: baseReferences}=BANK;
  const exams=typeof BANK_EXAMS!=="undefined"?BANK_EXAMS:{questions:[],sources:[]};
  const questions=Array.from(new Map((exams.questions||[]).map(q=>[q.id,q])).values());
  const explanations=typeof BANK_EXPLANATIONS!=="undefined"?BANK_EXPLANATIONS:{};
  const questionNotes=typeof BANK_QUESTION_NOTES!=="undefined"?BANK_QUESTION_NOTES:{};
  const officialPapers=typeof BANK_OFFICIAL_PAPERS!=="undefined"?BANK_OFFICIAL_PAPERS:[];
  const officialExams={
    trust:{title:"信託業業務人員信託業務專業測驗",first:58,last:62,unit:"期"},
    control:{title:"銀行內部控制與內部稽核測驗（一般金融）",first:45,last:49,unit:"期"},
    credit:{title:"初階授信人員專業能力測驗",first:39,last:48,unit:"屆"}
  };
  const officialIndex="https://www.tabf.org.tw/LicenseHistoryExam.aspx?PHID=472";
  const topicTables=typeof BANK_TOPIC_TABLES!=="undefined"?BANK_TOPIC_TABLES:{};
  const guide=typeof BANK_GUIDE!=="undefined"?BANK_GUIDE:{};
  const taxonomy=guide.taxonomy||{}, charts=guide.charts||[];
  const references=Array.from(new Map([...baseReferences,...(guide.sources||[]),...(exams.sources||[])].map(r=>[r.id,r])).values());
  const key="banking-practice-desk:v1";
  const root=document.querySelector("#main"), qById=new Map(questions.map(q=>[q.id,q])), examByTopic=new Map();
  for(const q of questions){const id=q.topicId||q.lesson; if(!examByTopic.has(id))examByTopic.set(id,[]); examByTopic.get(id).push(q);}
  for(const [id,ids] of Object.entries(exams.topicQuestionIds||{}))if(!examByTopic.has(id))examByTopic.set(id,ids.map(q=>qById.get(q)).filter(Boolean));
  const allChapters=Object.keys(chapters), modes={topic:"單科練習",core:"精選題",other:"延伸練習",drill:"自選刷題",wrong:"錯題重做",transfer:"同觀念換題",star:"星號題"};
  const fresh=()=>({marks:{},session:null,drill:{},stars:{},log:[]});
  let mem=fresh(), saving=true, cards=new Map(), cardTokens=new Map(), reviewCarry=new Set(), revealPages=new Set(), gesture=null, renderRoute="";
  try {
    const data=JSON.parse(localStorage.getItem(key)||"null");
    if(data&&typeof data==="object"&&!Array.isArray(data)){
      mem={...fresh(),...data};
      for(const name of ["marks","drill","stars"])if(!mem[name]||typeof mem[name]!=="object"||Array.isArray(mem[name]))mem[name]={};
      if(!Array.isArray(mem.log))mem.log=[];
      if(data.session&&!validSession(data.session)){mem.legacySession ||= data.session;mem.session=null;}
    }
  } catch(e){saving=false}
  function validSession(s){
    return !!(s&&Object.hasOwn(modes,s.mode)&&Array.isArray(s.items)&&s.items.length&&new Set(s.items.map(i=>qById.get(i.id)?.chapter)).size===1&&s.items.every(i=>{const q=qById.get(i.id);return q&&(i.answer===null||(Number.isInteger(i.answer)&&i.answer>=0&&i.answer<q.options.length));})&&Number.isInteger(s.index)&&s.index>=0&&s.index<=s.items.length);
  }
  function persist() { try {localStorage.setItem(key,JSON.stringify(mem));saving=true} catch(e) {saving=false} }
  function esc(s){return String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[c]))}
  function mix(a, random=Math.random) {const b=[...a];for(let i=b.length-1;i>0;i--){const j=Math.floor(random()*(i+1)); [b[i],b[j]]=[b[j],b[i]];}return b}
  const viewSubject=c=>allChapters.includes(c)?c:allChapters.includes(mem.activeSubject)?mem.activeSubject:allChapters[0];
  const sessionSubject=s=>qById.get(s?.items?.[0]?.id)?.chapter;
  const openSession=c=>!!(mem.session&&mem.session.index<mem.session.items.length&&(!c||sessionSubject(mem.session)===c));
  const wrongs=c=>questions.filter(q=>q.chapter===viewSubject(c)&&mem.marks[q.id]&&!mem.marks[q.id].ok);
  const starred=c=>questions.filter(q=>q.chapter===viewSubject(c)&&mem.stars[q.id]);
  const wantedTopic=q=>topicFor(q.chapter,q.topicId||q.lesson);
  const lessonLabel=q=>wantedTopic(q)?.title||chapters[q.chapter].lessons.find(l=>l.id===q.lesson)?.title||chapters[q.chapter].title;
  const lessonPath=q=>"learn/"+q.chapter+"/"+(wantedTopic(q)?.id||q.lesson);
  const returnPath=q=>{
    const s=mem.session;
    return s?.mode==="drill"&&s.items[s.index]?.topic?"learn/"+s.scope+"/"+s.items[s.index].topic:((s?.mode==="core"||s?.mode==="other")&&s.scope)?"learn/"+s.scope:lessonPath(q);
  };
  function rank(a) {return mix(a).sort((x,y)=>(mem.marks[x.id]?.count||0)-(mem.marks[y.id]?.count||0))}
  const groupsFor = c => taxonomy[c]?.length ? taxonomy[c] : [{id:c,title:chapters[c].title,topics:chapters[c].lessons.map(l=>({id:l.id,title:l.title,lessonIds:[l.id]}))}];
  const leafTopics = ts => ts.flatMap(t=>t.topics?.length?leafTopics(t.topics):[t]);
  const topicsFor = c => groupsFor(c).flatMap(g=>leafTopics(g.topics||[]));
  const topicFor = (c,id) => topicsFor(c).find(t=>t.id===id)||topicsFor(c).find(t=>t.lessonIds?.includes(id));
  const topicQuestions=(c,t)=>(examByTopic.get(t?.id)||[]).filter(q=>q.chapter===c);
  const knownRef = id => references.find(r=>r.id===id);
  const safeURL = input => {try{const u=new URL(input);return u.protocol==="https:"?u.href:""}catch{return ""}};
  function drillConfig(c,input=mem.drill[c]){
    const valid=new Set(topicsFor(c).map(t=>t.id));
    return {ids:Array.isArray(input?.ids)?[...new Set(input.ids.filter(x=>valid.has(x)))]:[],kind:["core","other"].includes(input?.kind)?input.kind:"all",unseen:input?.unseen===true};
  }
  function drillBuckets(c,config){
    const selected=new Set(config.ids);
    return topicsFor(c).filter(t=>selected.has(t.id)).map(t=>({
      topic:t.id,
      questions:topicQuestions(c,t).filter(q=>(config.kind==="all"||(config.kind==="core"?q.level===1:q.level!==1))&&(!config.unseen||!mem.marks[q.id]))
    }));
  }
  function roundRobin(buckets,previous){
    const recent=new Set(previous||[]), order=(q)=>mem.marks[q.id]?.count||0, used=new Set(), entries=[];
    const queues=mix(buckets).map(b=>({topic:b.topic,questions:mix(b.questions).sort((a,b)=>Number(recent.has(a.id))-Number(recent.has(b.id))||order(a)-order(b))}));
    while(queues.some(q=>q.questions.length)&&entries.length<10){
      for(const q of queues){
        while(q.questions.length&&used.has(q.questions[0].id))q.questions.shift();
        if(!q.questions.length)continue;
        const item=q.questions.shift();
        used.add(item.id);entries.push({item,topic:q.topic});
        if(entries.length===10)break;
      }
    }
    return entries;
  }
  function create(mode, scope, repeat=false) {
    if(!modes[mode])return;
    let bank=[], entries=[], settings=null;
    if(mode==="drill"){
      if(!allChapters.includes(scope))return;
      const same=mem.session?.mode==="drill"&&mem.session.scope===scope;
      settings=drillConfig(scope,repeat&&same?mem.session.drill:undefined);
      entries=roundRobin(drillBuckets(scope,settings),same?mem.session.items.map(i=>i.id):[]);
      bank=entries.map(e=>e.item);
    }
    if(mode==="wrong"){const target=qById.get(scope);bank=wrongs(target?.chapter||scope).filter(q=>!target||q.id===target.id);}
    if(mode==="star")bank=rank(starred(scope)).slice(0,10);
    if(mode==="topic"&&allChapters.includes(scope)){
      entries=roundRobin(topicsFor(scope).map(t=>({topic:t.id,questions:topicQuestions(scope,t)})),[]);
      bank=entries.map(e=>e.item);
    }
    if(mode==="core"||mode==="other"){
      const [c,id]=scope.split("/"),t=allChapters.includes(c)&&topicFor(c,id);
      if(t)bank=rank(topicQuestions(c,t).filter(q=>mode==="core"?q.level===1:q.level!==1));
    }
    if(mode==="transfer"&&qById.has(scope)){
      const q=qById.get(scope);bank=rank(topicQuestions(q.chapter,wantedTopic(q)).filter(x=>x.id!==scope)).slice(0,2);
    }
    if(!bank.length)return;
    if(openSession() && mem.session.items.some(x=>x.answer!==null||x.revealed) && !window.confirm("開始新的練習？目前這輪還沒做完，已作答的紀錄會保留。"))return;
    mem.session={mode,scope,index:0,items:bank.map((q,i)=>({id:q.id,answer:null,...(entries[i]?.topic?{topic:entries[i].topic}:{})})),...(settings?{drill:settings}:{})};
    mem.activeSubject=bank[0].chapter;persist();go("quiz");
  }
  const btn=(label,href,primary=false)=>`<a class="btn${primary?" primary":""}" href="#${esc(href)}">${label}</a>`;
  const action=(label,mode,scope="",primary=false)=>`<button class="btn${primary?" primary":""}" data-mode="${esc(mode)}" data-scope="${esc(scope)}">${label}</button>`;
  const head=(title,desc="",tag="")=>`<header class="pagehead">${tag?`<p class="eyebrow">${tag}</p>`:""}<h1>${title}</h1>${desc?`<p class="lede">${desc}</p>`:""}</header>`;
  const subjects=(active="")=>`<nav class="subjects" aria-label="科目">${allChapters.map(c=>`<a class="subject" href="#learn/${c}" ${active===c?'aria-current="page"':''}>${esc(chapters[c].title)}</a>`).join("")}</nav>`;
  const stamp=d=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
  function eventRows(c){c=viewSubject(c);return mem.log.filter(e=>e&&qById.get(e.id)?.chapter===c&&typeof e.ok==="boolean"&&Number.isFinite(e.at)&&e.at>0);}
  function rollup(period="all",scope){
    const c=viewSubject(scope);
    const now=new Date(), first=new Date(now);first.setHours(0,0,0,0);
    if(period==="week")first.setDate(first.getDate()-6);
    if(period==="year")first.setMonth(0,1);
    const history=eventRows(c), rows=history.filter(e=>period==="all"||e.at>=first.getTime()).sort((a,b)=>a.at-b.at);
    const right=rows.filter(e=>e.ok).length, ids=new Set(rows.map(e=>e.id)), subjects=new Map(), hours=Array(24).fill(0), days=new Set();
    let nextCorrect=0,longestCorrect=0;
    for(const e of rows){
      const d=new Date(e.at), q=qById.get(e.id), t=q.topicId||q.lesson, row=subjects.get(t)||{title:lessonLabel(q),correct:0,total:0};
      row.total++;row.correct+=Number(e.ok);subjects.set(t,row);hours[d.getHours()]++;days.add(stamp(d));
      nextCorrect=e.ok?nextCorrect+1:0;longestCorrect=Math.max(longestCorrect,nextCorrect);
    }
    const hour=hours.indexOf(Math.max(...hours)), best=[...subjects.values()].filter(e=>e.total>=3).sort((a,b)=>b.correct/b.total-a.correct/a.total||b.total-a.total||a.title.localeCompare(b.title,"zh-Hant-TW"))[0];
    const streakDays=new Set(history.map(e=>stamp(new Date(e.at)))), cursor=new Date(now);let streak=0,maxDays=0,runDays=0,nextDay="";
    if(!streakDays.has(stamp(cursor)))cursor.setDate(cursor.getDate()-1);
    while(streakDays.has(stamp(cursor))){streak++;cursor.setDate(cursor.getDate()-1);}
    for(const day of [...streakDays].sort()){
      runDays=nextDay===day?runDays+1:1;maxDays=Math.max(maxDays,runDays);
      const [y,m,d]=day.split("-").map(Number);nextDay=stamp(new Date(y,m-1,d+1));
    }
    return {attempts:rows.length,right,unique:ids.size,accuracy:rows.length?Math.round(right/rows.length*100):null,subjects:subjects.size,days:days.size,streak,maxDays,longestCorrect,peak:rows.length?String(hour).padStart(2,"0")+":00":"—",best:best?best.title+" "+Math.round(best.correct/best.total*100)+"%":"資料不足"};
  }
  function home(){
    const active=qById.get(mem.session?.items[mem.session?.index]?.id)?.chapter;
    return `<section class="exam-home" aria-labelledby="home-title"><div class="exam-home-title"><h1 id="home-title">行間<span>.</span></h1><p>銀行證照歷屆題庫</p></div>
      <div class="subject-panels">${allChapters.map(c=>{
        const subject=chapters[c], f=rollup("all",c);
        const count=questions.filter(q=>q.chapter===c).length, wrong=wrongs(c).length;
        return `<article class="subject-panel" data-panel-subject="${c}"><header><h2><a href="#learn/${c}">${esc(officialExams[c]?.title||subject.title)}</a></h2><span class="panel-exams">${count.toLocaleString("zh-TW")} 題歷屆試題</span></header>
          <dl class="panel-metrics" aria-label="${esc(subject.title)}練習紀錄"><div><dt>已練習</dt><dd>${f.unique}</dd></div><div><dt>正確率</dt><dd>${f.accuracy===null?"—":f.accuracy+"%"}</dd></div><div><dt>待重做</dt><dd>${wrong}</dd></div></dl>
          <div class="panel-actions">${btn("瀏覽主題","learn/"+c,true)}${openSession()&&active===c?btn("繼續練習","quiz"):btn("自選 10 題","practice/"+c)}</div>
          <a class="panel-stats" href="#stats/${c}">查看學習紀錄</a></article>`;
      }).join("")}</div></section>`;
  }
  function topicList(c,topics,active,level=1){
    return `<ul class="topic-list${level>1?" child-topics":""}">${topics.map(t=>{
      if(t.topics?.length) return `<li><details class="topic-tree" ${leafTopics(t.topics).some(x=>x.id===active)?"open":""}><summary>${esc(t.title)}</summary>${topicList(c,t.topics,active,level+1)}</details></li>`;
      const n=topicQuestions(c,t).length;
      return `<li><a href="#learn/${esc(c)}/${esc(t.id)}" ${t.id===active?'aria-current="page"':""}><span>${esc(t.title)}</span><span class="topic-count">${n} 題</span></a></li>`;
    }).join("")}</ul>`;
  }
  function metadata(q){
    const p=q.periodLabel||(q.period!==undefined&&q.period!==null&&String(q.period)!==""?("第 "+q.period+" 期"):"");
    return [q.level===1?"精選":"歷屆",p,q.subject||"",q.number?"第 "+q.number+" 題":""].filter(Boolean).join(" · ");
  }
  function sourcePart(q,showKey=false){
    const source=knownRef(q.sourceId), url=safeURL(q.sourceUrl)||safeURL(source?.url), keyUrl=showKey?safeURL(q.answerUrl)||safeURL(source?.answerUrl):"";
    const warns=[...new Set([...(Array.isArray(q.warnings)?q.warnings:q.warnings?[q.warnings]:[]),q.notice].filter(Boolean))];
    const warnsRefs=showKey&&Array.isArray(q.warningRefs)?q.warningRefs.filter(w=>w&&safeURL(w.url)&&safeURL(w.url)!==keyUrl):[];
    return `<div class="exam-source">${url?`<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">試題來源${q.sourcePage?" · 第 "+esc(q.sourcePage)+" 頁":""}</a>`:""}${keyUrl?` <a href="${esc(keyUrl)}" target="_blank" rel="noopener noreferrer">原公布答案</a>`:""}${warns.map(w=>`<p class="exam-warning">${esc(typeof w==="object"?w.note||w.message||JSON.stringify(w):w)}</p>`).join("")}${warnsRefs.map(w=>`<a href="${esc(safeURL(w.url))}" target="_blank" rel="noopener noreferrer">${esc(w.title||"勘誤來源")}</a>`).join(" ")}</div>`;
  }
  const accepted=q=>Array.isArray(q.acceptedAnswers)&&q.acceptedAnswers.length?q.acceptedAnswers:[q.answer];
  const rightAnswer=(q,val)=>accepted(q).includes(val);
  const starButton=q=>`<button class="btn star-toggle" data-star="${esc(q.id)}" aria-pressed="${!!mem.stars[q.id]}" aria-label="${mem.stars[q.id]?"取消星號":"加星號"}">${mem.stars[q.id]?"★":"☆"}</button>`;
  function optionsHTML(q,answer,visible,mode){
    const allCredit=accepted(q).length===q.options.length;
    return q.options.map((option,j)=>{
      const key=visible&&rightAnswer(q,j), chosen=visible&&answer===j, wrong=chosen&&!key;
      const verdict=key?(allCredit?"給分":"正解")+(chosen?" · 你的選擇":""):wrong?"你的選擇 · 不正確":"";
      return `<button class="option ${key?"correct":wrong?"wrong":""}" ${mode==="quiz"?"data-answer":"data-card-answer"}="${j}" data-qid="${esc(q.id)}" ${visible?"disabled":""}><span class="option-letter" aria-hidden="true">${"ABCDEFGHIJKLMNOPQRSTUVWXYZ"[j]||j+1}</span><span class="option-label">${esc(option)}</span>${verdict?`<span class="verdict">${verdict}</span>`:""}</button>`;
    }).join("");
  }
  function optionsGroup(q,answer,visible,mode){
    const result=!visible?"":!Number.isInteger(answer)?"，已顯示答案，不計分":rightAnswer(q,answer)?"，作答正確":"，作答不正確";
    return `<div class="options" id="options-${esc(q.id)}" role="group" aria-label="答案選項${result}" tabindex="-1">${optionsHTML(q,answer,visible,mode)}</div>`;
  }
  function explanation(q,answer){
    if(!Number.isInteger(answer)||rightAnswer(q,answer))return "";
    const entry=Object.hasOwn(explanations,q.id)?explanations[q.id]:null;
    const normalized=s=>s.replace(/[「」『』《》：:。；;，,、（）()\s]/g,"");
    const isAnalysis=text=>{
      if(typeof text!=="string"||!text.trim())return false;
      const value=normalized(text), brief=value.replace(/^(?:本題)?(?:正確答案|正確選項|答案|正解)(?:是|為)?/,"");
      return !!brief&&!/^[A-D1-4]+$/i.test(brief)&&!q.options.some(option=>normalized(option)===brief);
    };
    const lines=value=>(Array.isArray(value)?value:[value]).filter(isAnalysis);
    const authored=lines(typeof entry==="string"?entry:entry?.text);
    const text=authored.length?authored:lines(q.why);
    const originals=Array.isArray(q.notes)?q.notes:[];
    const supplied=Array.isArray(entry?.choices)?entry.choices:originals;
    const details=supplied.map((note,i)=>isAnalysis(note)?`<li value="${i+1}">${esc(note)}</li>`:"").join("");
    if(!text.length&&!details){
      const note=Object.hasOwn(questionNotes,q.id)?questionNotes[q.id]:null;
      if(typeof note?.text!=="string"||!note.text.trim())return "";
      const link=safeURL(note.source);
      return `<section class="question-note" aria-label="考題註記"><h3>考題註記</h3><p>${esc(note.text)}</p>${link?`<a class="explanation-source" href="${esc(link)}" target="_blank" rel="noopener noreferrer">${esc(note.sourceLabel||"查核資料")}</a>`:""}</section>`;
    }
    const cite=(authored.length||supplied!==originals)?safeURL(entry?.sourceUrl)||safeURL(entry?.source):"";
    return `<section class="answer-explanation" aria-label="詳解"><h3>詳解</h3>${text.map(line=>`<p>${esc(line)}</p>`).join("")}${details?`<details class="choice-notes"><summary>逐項解析</summary><ol type="A">${details}</ol></details>`:""}${cite?`<a class="explanation-source" href="${esc(cite)}" target="_blank" rel="noopener noreferrer">${esc(entry?.sourceLabel||"詳解依據")}</a>`:""}</section>`;
  }
  function bankCard(q,scope){
    const selected=cards.get(q.id), answered=Number.isInteger(selected), revealed=selected==="revealed"||(selected===undefined&&revealPages.has(scope)), visible=revealed||answered;
    const token=cardTokens.get(q.id), undo=answered&&canUndo(q.id,token);
    return `<article class="exam-card" id="card-${esc(q.id)}"><div class="exam-card-header"><p>${esc(metadata(q))}</p>${starButton(q)}</div><h2>${esc(q.prompt)}</h2>
      ${optionsGroup(q,selected,visible,"card")}
      ${explanation(q,selected)}${sourcePart(q,visible)}
      <div class="actions">${visible?`<button class="btn" data-card-reset="${esc(q.id)}">重答</button>${undo?`<button class="btn" data-card-undo="${esc(q.id)}">撤銷這次作答</button>`:""}`:`<button class="btn" data-card-reveal="${esc(q.id)}">查看答案</button>`}</div></article>`;
  }
  function bankPager(c,id,kind,page,qs){
    const n=12, pages=Math.max(1,Math.ceil(qs.length/n));page=Math.max(1,Math.min(page,pages));
    const addr=baseTopicPath(c,id,kind), scope=addr;
    return `<div class="question-bank">${qs.length?`<div class="bank-actions"><button class="btn" data-reveal-scope="${esc(scope)}">${revealPages.has(scope)?"收起本區答案":"顯示本區全部答案"}</button></div>${qs.slice((page-1)*n,page*n).map(q=>bankCard(q,scope)).join("")}${pages>1?`<nav class="bank-pages" aria-label="題庫分頁">${page>1?btn("上一頁",addr+"/"+(page-1)):"<span></span>"}<span>${page} / ${pages} 頁</span>${page<pages?btn("下一頁",addr+"/"+(page+1)):"<span></span>"}</nav>`:""}`:'<p class="topic-empty">這一區沒有可核對的題目。</p>'}</div>`;
  }
  const baseTopicPath=(c,id,kind)=>"learn/"+c+"/"+id+"/"+kind;
  function subjectRail(c,active=""){
    const title=esc(chapters[c].title), grouped=groupsFor(c).map(g=>`<section class="topic-group"><h2>${esc(g.title)}</h2>${topicList(c,g.topics||[],active)}</section>`).join("");
    const nav=`<nav aria-label="${title}主題">${grouped}</nav>`;
    return {nav,sidebar:`<aside class="subject-topic-aside" aria-label="${title}主題導覽"><div class="aside-caption">主題目錄</div>${nav}</aside>`};
  }
  function subjectShell(c,body){
    if(!allChapters.includes(c))return body;
    return `<div class="subject-workspace" data-workspace-subject="${c}"><div class="subject-two-pane">${subjectRail(c).sidebar}<div class="subject-content">${body}</div></div></div>`;
  }
  function topicTable(id) {
    const d=Object.hasOwn(topicTables,id)?topicTables[id]:null;
    if(!d)return "";
    return `<div class="topic-compare">
      <table><caption>${esc(d.title)}</caption>
      <colgroup><col class="compare-label"><col><col></colgroup>
      <thead><tr>${d.columns.map(col=>`<th scope="col">${esc(col)}</th>`).join("")}</tr></thead>
      <tbody>${d.rows.map(([label,...cells])=>`<tr><th scope="row">${esc(label)}</th>${cells.map(cell=>`<td>${esc(cell)}</td>`).join("")}</tr>`).join("")}</tbody></table>
      </div>`;
  }
  function learn(c,focus,kind,pg){
    c=allChapters.includes(c)?c:"trust";
    const t=chapters[c], groups=groupsFor(c), selected=topicFor(c,focus);
    const title=esc(t.title), active=selected?.id||"";
    const {nav,sidebar}=subjectRail(c,active);
    const mobile=`<details class="subject-topic-mobile" ${selected?"":"open"}><summary>主題目錄${selected?` <span>· ${esc(selected.title)}</span>`:""}</summary>${nav}</details>`;
    kind=kind==="other"?"other":"core";
    const qs=selected?topicQuestions(c,selected):[], core=qs.filter(q=>q.level===1), other=qs.filter(q=>q.level!==1);
    const body=selected?`<section class="topic-page" id="topic-view" tabindex="-1"><p class="breadcrumb">${title} <span aria-hidden="true">/</span> 主題</p>${head(esc(selected.title))}${topicTable(selected.id)}
      <nav class="exam-tabs" aria-label="題型"><a ${kind==="core"?'aria-current="page"':""} href="#${baseTopicPath(c,selected.id,"core")}">精選題 <small>${core.length}</small></a><a ${kind==="other"?'aria-current="page"':""} href="#${baseTopicPath(c,selected.id,"other")}">延伸練習 <small>${other.length}</small></a></nav>
      ${bankPager(c,selected.id,kind,Number(pg)||1,kind==="core"?core:other)}</section>`:`<section class="subject-landing"><p class="eyebrow">歷屆題庫</p><h1>${title}</h1><p class="subject-landing-count">${questions.filter(q=>q.chapter===c).length.toLocaleString("zh-TW")} 道試題 · ${leafTopics(groups.flatMap(g=>g.topics||[])).length} 個主題</p><div class="actions">${btn("自選 10 題","practice/"+c,true)}${btn("查看學習紀錄","stats/"+c)}</div><p class="subject-desktop-hint">從左側選一個主題，分別練精選題和延伸練習。</p></section>`;
    return `<div class="subject-workspace" data-workspace-subject="${c}"><div class="subject-workspace-top">${subjects(c)}${selected?btn("自選 10 題","practice/"+c):""}</div>${mobile}<div class="subject-two-pane">${sidebar}<div class="subject-content">${body}</div></div></div>`;
  }
  const keyText=s=>String(s||"").normalize("NFKC").toLowerCase().replace(/\s+/gu,"");
  const collection=ts=>leafTopics(ts||[]).map(t=>t.id);
  const drillLabel=(id,title,level)=>`<label class="pick-bulk"><input type="checkbox" data-drill-group="${esc(id)}"><span>${esc(title)}</span>${level?"<small>全選</small>":""}</label>`;
  function groupSets(c){
    const eligible=new Set(topicsFor(c).filter(t=>topicQuestions(c,t).length).map(t=>t.id));
    const map=new Map([["all",[...eligible]]]);
    const visit=t=>{if(t.topics?.length){map.set(t.id,collection(t.topics).filter(id=>eligible.has(id)));t.topics.forEach(visit)}};
    groupsFor(c).forEach(visit);return map;
  }
  function choicesFor(c,nodes,config,parent=""){
    return nodes.map(t=>{
      if(t.topics?.length)return `<fieldset class="pick-group" data-drill-section><legend>${drillLabel(t.id,t.title,true)}</legend>${choicesFor(c,t.topics,config,parent+" "+t.title)}</fieldset>`;
      const total=topicQuestions(c,t).length;
      return `<label class="pick-topic" data-drill-row data-search-key="${esc(keyText(parent+" "+t.title))}"><input type="checkbox" data-drill-topic="${esc(t.id)}" ${config.ids.includes(t.id)?"checked":""} ${total?"":"disabled"}><span>${esc(t.title)}</span><small>${total} 題</small></label>`;
    }).join("");
  }
  function practice(c){
    c=viewSubject(c);
    const config=drillConfig(c), options=[["all","全部"],["core","精選題"],["other","延伸練習"]];
    return `<section class="narrow drill-page">${head("自選 10 題","","")}${openSession(c)?`<div class="actions drill-resume">${btn("繼續上次練習","quiz")}</div>`:""}
    <nav class="subjects drill-subjects" aria-label="選科目">${allChapters.map(x=>`<a class="subject" href="#practice/${x}" ${c===x?'aria-current="page"':""}>${esc(chapters[x].title)}</a>`).join("")}</nav>
    <div class="drill-pick" data-drill-picker="${c}">
      <div class="pick-top">
        ${drillLabel("all","全選／取消整科",false)}
        <label class="pick-search"><span class="visually-hidden">搜尋考點</span><input type="search" data-drill-search placeholder="搜尋考點"></label>
      </div>
      <details class="pick-filter-box" ${config.kind!=="all"||config.unseen?"open":""}><summary>篩選題目</summary><div class="pick-filters">
        <label>題型<select data-drill-kind>${options.map(([id,name])=>`<option value="${id}" ${config.kind===id?"selected":""}>${name}</option>`).join("")}</select></label>
        <label class="pick-unseen"><input type="checkbox" data-drill-unseen ${config.unseen?"checked":""}>只抽未作答</label>
      </div></details>
      <div class="pick-list">${choicesFor(c,groupsFor(c),config)}</div>
      <p class="pick-empty" data-drill-empty hidden>沒有符合的考點。</p>
      <div class="drill-footer"><p data-drill-summary role="status" aria-live="polite"></p><button class="btn primary" data-mode="drill" data-scope="${c}" data-drill-start disabled>開始練習</button></div>
    </div>
    <p><a href="#learn/${c}">按主題閱讀與練習</a></p></section>`;
  }
  function paintDrill(){
    const picker=root.querySelector("[data-drill-picker]");
    if(!picker)return;
    const c=picker.dataset.drillPicker, cfg=drillConfig(c), chosen=new Set(cfg.ids), groups=groupSets(c);
    const pool=new Set(drillBuckets(c,cfg).flatMap(b=>b.questions.map(q=>q.id))).size;
    const rows=[...picker.querySelectorAll("[data-drill-row]")], query=keyText(picker.querySelector("[data-drill-search]").value);
    for(const row of rows){
      row.hidden=!!query&&!row.dataset.searchKey.includes(query);
      const input=row.querySelector("input");
      input.checked=chosen.has(input.dataset.drillTopic);
    }
    for(const box of [...picker.querySelectorAll("[data-drill-section]")].reverse())box.hidden=!box.querySelector("[data-drill-row]:not([hidden])");
    for(const input of picker.querySelectorAll("[data-drill-group]")){
      const ids=groups.get(input.dataset.drillGroup)||[];
      const count=ids.filter(id=>chosen.has(id)).length;
      input.checked=count===ids.length&&count>0;
      input.indeterminate=count>0&&count<ids.length;
    }
    const range=cfg.ids.length?"已選 "+cfg.ids.length+" 個考點・可抽 "+pool+" 題":"請選考點";
    const short=pool>0&&pool<10?"；不足 10 題，不重複補題。":pool===0&&cfg.ids.length?"；目前條件下沒有題目。":"";
    const summary=picker.querySelector("[data-drill-summary]"), start=picker.querySelector("[data-drill-start]");
    summary.textContent=range+short;start.disabled=!pool;start.textContent=pool?"開始 "+Math.min(pool,10)+" 題":"開始練習";
    picker.querySelector("[data-drill-empty]").hidden=rows.some(r=>!r.hidden);
  }
  function quiz(){
    const s=mem.session;
    if(!s)return `<div class="narrow">${head("尚未開始練習")}${btn("選範圍","practice/"+viewSubject(),true)}</div>`;
    const item=s.items[s.index];
    if(!item)return result();
    const q=qById.get(item.id), answered=item.answer!==null, visible=answered||item.revealed;
    const scopeTopic=topicFor(q.chapter,item.topic)||wantedTopic(q);
    const segments=s.items.map((x,i)=>`<span class="${i===s.index?"current":""} ${x.answer!==null?"answered":x.revealed?"revealed":""}"></span>`).join("");
    return `<section class="narrow quiz story-quiz" data-quiz-swipe><div class="quiztop"><p class="eyebrow">${esc(modes[s.mode])} · ${esc(scopeTopic?.title||chapters[q.chapter].title)}</p><a class="quit" href="#practice/${esc(q.chapter)}">暫停</a></div>
      <p class="stat">第 ${s.index+1} / ${s.items.length} 題</p><div class="story-segments" aria-hidden="true">${segments}</div>
      <div class="exam-card-header"><p>${esc(metadata(q))}</p>${starButton(q)}</div><h1 id="question-title" tabindex="-1">${esc(q.prompt)}</h1>
      ${optionsGroup(q,item.answer,visible,"quiz")}
      ${explanation(q,item.answer)}${sourcePart(q,visible)}
      <div class="actions quiz-actions">${s.index?`<button class="btn" data-prev>上一題</button>`:""}
      ${visible?`<button class="btn" data-quiz-reset>重答</button>${answered&&canUndo(q.id,item.token)?`<button class="btn" data-quiz-undo>撤銷這次作答</button>`:""}<button class="btn primary" data-next>${s.index+1===s.items.length?"看結果":"下一題"}</button>`:`<button class="btn" data-quiz-reveal>查看答案</button>`}
      ${visible?`<a href="#${esc(returnPath(q))}">回到主題</a>`:""}</div></section>`;
  }
  function result(){
    const s=mem.session, c=viewSubject(sessionSubject(s)), tried=s.items.filter(i=>i.answer!==null), right=tried.filter(i=>rightAnswer(qById.get(i.id),i.answer)).length, wrong=tried.length-right;
    const canRepeat=s.mode==="drill"&&drillBuckets(s.scope,drillConfig(s.scope,s.drill)).some(b=>b.questions.length);
    return `<section class="narrow">${head("練習結果",tried.length?`答對 ${right} / ${tried.length} 題`:"本輪沒有計分作答。",modes[s.mode])}<dl class="round-result"><div><dt>答對</dt><dd>${right}</dd></div><div><dt>答錯</dt><dd>${wrong}</dd></div><div><dt>查看答案</dt><dd>${s.items.length-tried.length}</dd></div></dl>
      <div class="actions">${canRepeat?`<button class="btn primary" data-mode="drill" data-scope="${esc(s.scope)}" data-repeat>同範圍再練</button>`:""}${btn("調整範圍","practice/"+c)}${wrong?btn("複習錯題","review/"+c):""}</div></section>`;
  }
  function review(c,kind){
    kind=kind==="star"||c==="star"?"star":"wrong";c=viewSubject(c);
    const wrong=wrongs(c), stars=starred(c), rows=kind==="star"?stars:Array.from(new Map([...wrong,...[...reviewCarry].map(id=>qById.get(id)).filter(q=>q?.chapter===c)].map(q=>[q.id,q])).values()),scope="review/"+c+"/"+kind;
    return `<section class="narrow">${head(kind==="star"?"星號題":"錯題","",chapters[c].title)}
      <nav class="exam-tabs" aria-label="複習類型"><a href="#review/${c}" ${kind==="wrong"?'aria-current="page"':""}>錯題 ${wrong.length}</a><a href="#review/${c}/star" ${kind==="star"?'aria-current="page"':""}>星號題 ${stars.length}</a></nav>
      ${rows.length?`<div class="actions">${(kind==="star"?stars:wrong).length?action(kind==="star"?"星號題練習":"重做錯題",kind,c,true):""}</div>${rows.map(q=>bankCard(q,scope)).join("")}`:`<p class="topic-empty">目前沒有${kind==="star"?"星號題":"錯題"}。</p>`}</section>`;
  }
  function stats(c){
    c=viewSubject(c);
    const f=rollup("all",c), weekly=rollup("week",c), awards=[["第一題",f.attempts>=1,"完成第一次作答"],["十題入袋",f.unique>=10,"作答 10 道不同題目"],["連續 3 天",f.maxDays>=3,"連續 3 天作答"]];
    return `<section class="narrow stats-page">${head("練習紀錄","",chapters[c].title)}
      <div class="bento stats-bento"><div class="bento-card"><span>已練習</span><strong>${f.unique}</strong><small>不同題目</small></div><div class="bento-card"><span>正確率</span><strong>${f.accuracy===null?"—":f.accuracy+"%"}</strong><small>${f.attempts} 次作答</small></div><div class="bento-card"><span>連續練習</span><strong>${f.streak}</strong><small>天</small></div></div>
      <div class="week-metrics"><strong>近 7 天作答 ${weekly.attempts} 次</strong><span>有練習 ${weekly.days} 天</span></div>
      <section class="stats-section"><h2>成就</h2><ul class="achievements">${awards.map(([name,earned,note])=>`<li class="${earned?"earned":""}"><strong>${name}</strong><span>${earned?"已達成":note}</span></li>`).join("")}</ul></section>
      <section class="stats-section"><h2>練習回顧</h2><div class="wrapped-grid">${[["week","最近 7 天"],["year","今年"]].map(([id,label])=>{const x=rollup(id,c);return `<article class="wrapped"><h3>${label}</h3><p>${x.attempts?x.attempts+" 次作答・"+x.accuracy+"% 正確":"還沒有作答紀錄"}</p>${x.attempts?`<dl class="wrap-metrics"><div><dt>最常練習時段</dt><dd>${esc(x.peak)}</dd></div><div><dt>最拿手考點</dt><dd>${esc(x.best)}</dd></div><div><dt>最長連對</dt><dd>${x.longestCorrect} 題</dd></div></dl>`:""}<button class="btn" data-wrap="${id}" data-wrap-subject="${c}" ${x.attempts?"":"disabled"}>下載 9:16 回顧圖</button></article>`;}).join("")}</div><p class="muted">只算實際作答。紀錄存在此瀏覽器。</p></section></section>`;
  }
  function shareCard(period,c){
    c=viewSubject(c);const x=rollup(period,c);if(!x.attempts)return;
    const canvas=document.createElement("canvas");canvas.width=1080;canvas.height=1920;
    const ctx=canvas.getContext("2d");if(!ctx)return;
    ctx.fillStyle="#111522";ctx.fillRect(0,0,1080,1920);
    let g=ctx.createRadialGradient(940,210,0,940,210,850);g.addColorStop(0,"#7947fb");g.addColorStop(1,"#111522");ctx.fillStyle=g;ctx.fillRect(0,0,1080,1920);
    g=ctx.createRadialGradient(0,1710,0,0,1710,730);g.addColorStop(0,"#0864db");g.addColorStop(1,"transparent");ctx.fillStyle=g;ctx.fillRect(0,0,1080,1920);
    ctx.fillStyle="#fff";ctx.font="700 132px serif";ctx.fillText("行間",98,310);
    ctx.font="600 58px sans-serif";ctx.fillText(period==="week"?"最近 7 天":"年度回顧",102,460);
    ctx.font="400 38px sans-serif";ctx.fillText(chapters[c].title+" · "+stamp(new Date()),102,542);
    const lines=[[x.attempts+" 次","實際作答"],[x.accuracy+"%","正確率"],[x.peak,"最常練習時段"],[x.longestCorrect+" 題","最長連對"]];
    lines.forEach(([value,label],i)=>{const left=97+(i%2)*446,y=665+Math.floor(i/2)*340;ctx.fillStyle="#ffffff18";ctx.fillRect(left,y,425,305);ctx.fillStyle="#fff";ctx.font="700 84px sans-serif";ctx.fillText(value,left+27,y+143,376);ctx.font="400 34px sans-serif";ctx.fillText(label,left+29,y+221,374);});
    ctx.fillStyle="#ffffff18";ctx.fillRect(97,1345,871,305);
    ctx.fillStyle="#fff";ctx.font="400 38px sans-serif";ctx.fillText("最拿手考點",140,1444);
    ctx.font="700 72px sans-serif";ctx.fillText(x.best,140,1548,780);
    ctx.font="400 31px sans-serif";ctx.fillStyle="#f1f3ff";ctx.fillText("只計實際作答 · 考點至少作答 3 次",104,1795);
    canvas.toBlob(blob=>{if(!blob)return;const url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download="行間-"+c+"-"+period+"-"+stamp(new Date())+".png";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);},"image/png");
  }
  function officialPaperURL(value) {
    if(typeof value!=="string")return "";
    if(/^\/?exam-papers\/(?:trust|control)-[0-9]{2}-(?:law|practice|answers)\.pdf$/i.test(value))return value.replace(/^\//,"");
    try {
      const url=new URL(value);
      return url.protocol==="https:"&&!url.username&&!url.password&&(!url.port||url.port==="443")
        &&(url.hostname==="tabf.org.tw"||url.hostname.endsWith(".tabf.org.tw"))?url.href:"";
    } catch{return "";}
  }
  function sources(){
    return `<section class="narrow sources" aria-label="資料來源">${head("資料來源")}
      ${Object.entries(officialExams).map(([id,exam])=>{
        const periods=officialPapers.find(group=>group.id===id)?.periods||[];
        const byPeriod=new Map(periods.map(period=>[String(period.label||"").replace(/\s/g,""),period.links]));
        return `<section class="paper-group" id="ref-${id}" tabindex="-1" aria-labelledby="paper-title-${id}">
          <header><h2 id="paper-title-${id}">${esc(exam.title)}</h2><p>${exam.first}–${exam.last}${exam.unit}</p></header>
          <dl class="paper-periods">${Array.from({length:exam.last-exam.first+1},(_,i)=>{
            const label="第"+(exam.first+i)+exam.unit;
            const links=Array.isArray(byPeriod.get(label))?byPeriod.get(label):[];
            const unique=new Map(links.filter(link=>link?.label&&officialPaperURL(link.url)).map(link=>[officialPaperURL(link.url),link.label]));
            if(!unique.size&&id==="credit"&&exam.first+i<=45)unique.set("#papers/credit/"+(exam.first+i),"本站試題");
            if(!unique.size)unique.set(officialIndex,"官方歷屆試題索引");
            return `<div><dt>${label}</dt><dd>${Array.from(unique,([url,name])=>`<a href="${esc(url)}"${url.startsWith("#")?"":' target="_blank" rel="noopener noreferrer"'}>${esc(name)}</a>`).join("")}</dd></div>`;
          }).join("")}</dl></section>`;
      }).join("")}</section>`;
  }
  function archivedPaper(chapter,period){
    const n=Number(period);
    if(chapter!=="credit"||!Number.isInteger(n)||n<39||n>45)return sources();
    const rows=questions.filter(q=>q.chapter===chapter&&Number(q.period)===n);
    return `<article class="narrow archived-paper">${head(officialExams.credit.title+" · 第"+n+"屆")}
      <nav class="paper-navigation" aria-label="試卷導覽"><a href="#sources/credit">返回資料來源</a><a href="#paper-law" data-jump="paper-law">授信法規</a><a href="#paper-practice" data-jump="paper-practice">授信實務</a></nav>
      ${["授信法規","授信實務"].map((subject,i)=>`<section id="paper-${i?"practice":"law"}" tabindex="-1"><h2>${subject}</h2>
        <ol class="archived-questions">${rows.filter(q=>q.subject===subject).sort((a,b)=>a.number-b.number).map(q=>{
          const warnings=[...new Set([...(Array.isArray(q.warnings)?q.warnings:q.warnings?[q.warnings]:[]),q.notice].filter(Boolean))];
          return `<li value="${q.number}"><p>${esc(q.prompt)}</p><ol type="A">${q.options.map(x=>`<li>${esc(x)}</li>`).join("")}</ol>
            ${warnings.map(w=>`<p class="exam-warning">${esc(typeof w==="object"?w.note||w.message:w)}</p>`).join("")}
            <details><summary>查看答案</summary><p>${accepted(q).map(k=>`${"ABCD"[k]}．${esc(q.options[k])}`).join("／")}</p></details></li>`;
        }).join("")}</ol></section>`).join("")}</article>`;
  }
  function go(path) {
    if(location.hash==="#"+path)render(true);
    else location.hash=path;
  }
  function current(){return location.hash.slice(1).split("/")}
  function render(focus=false){
    const [page,c,l,kind,pg]=current(), route=current().join("/");
    const actual=["learn","practice","quiz","review","sources","papers","stats"].includes(page)?page:"home";
    if(renderRoute!==route){reviewCarry.clear();renderRoute=route;}
    const selected=viewSubject(actual==="quiz"?sessionSubject(mem.session):c);
    if((allChapters.includes(c)||actual==="quiz"&&sessionSubject(mem.session))&&mem.activeSubject!==selected){mem.activeSubject=selected;persist();}
    document.querySelectorAll("[data-nav]").forEach(a=>{a.toggleAttribute("aria-current",false);a.setAttribute("href","#"+a.dataset.nav+"/"+selected);});
    const nav=document.querySelector("[data-nav='"+(actual==="quiz"?"practice":actual)+"']");
    if(nav)nav.setAttribute("aria-current","page");
    if(document.body)document.body.dataset.subject=selected;
    const priorRail=root.querySelector(".subject-topic-aside"), oldSubject=priorRail?.closest("[data-workspace-subject]")?.dataset.workspaceSubject, oldScroll=priorRail?.scrollTop||0;
    root.innerHTML=actual==="learn"?learn(selected,l,kind,pg):actual==="practice"?subjectShell(selected,practice(selected)):actual==="quiz"?subjectShell(selected,quiz()):actual==="review"?subjectShell(selected,review(selected,c==="star"?"star":l)):actual==="stats"?subjectShell(selected,stats(selected)):actual==="sources"?sources():actual==="papers"?archivedPaper(c,l):home(selected);
    const rail=root.querySelector(".subject-topic-aside"), activeRail=rail?.querySelector('[aria-current="page"]');
    if(rail&&oldSubject===selected)rail.scrollTop=oldScroll;
    if(rail&&activeRail&&rail.clientHeight){
      const box=rail.getBoundingClientRect(), active=activeRail.getBoundingClientRect();
      if(active.top<box.top+16)rail.scrollTop+=active.top-box.top-16;
      if(active.bottom>box.bottom-16)rail.scrollTop+=active.bottom-box.bottom+16;
    }
    root.querySelector("[data-hero] img")?.addEventListener("error",e=>{e.currentTarget.closest("figure").hidden=true});
    if(actual==="practice")paintDrill();
    if(focus){
      const item=(actual==="learn"&&l&&document.getElementById("topic-view"))||(actual==="sources"&&c&&document.getElementById("ref-"+c));
      if(item){item.focus();item.scrollIntoView({block:"start"});}
      else{window.scrollTo(0,0);(root.querySelector("#question-title")||root).focus({preventScroll:true});}
    }
  }
  function logAnswer(q,answer){
    const old=mem.marks[q.id], ok=rightAnswer(q,answer), at=Date.now(), token=at.toString(36)+"-"+Math.random().toString(36).slice(2);
    mem.marks[q.id]={...old,count:(old?.count||0)+1,first:old?.first??ok,ok};
    mem.log.push({id:q.id,ok,at,token,previous:old||null});return token;
  }
  function lastFor(id){for(let i=mem.log.length-1;i>=0;i--)if(mem.log[i]?.id===id)return i;return -1;}
  const canUndo=(id,token)=>!!token&&mem.log[lastFor(id)]?.token===token;
  function undoAnswer(id,token){
    if(!canUndo(id,token))return false;
    const [event]=mem.log.splice(lastFor(id),1);
    if(event.previous)mem.marks[id]=event.previous;else delete mem.marks[id];
    return true;
  }
  const focusOptions=id=>document.getElementById("options-"+id)?.focus({preventScroll:true});
  function activeQuiz(){const s=current()[0]==="quiz"?mem.session:null;const it=s?.items[s.index];return [s,it];}
  function move(dir){const [s,it]=activeQuiz();if(!it)return;if(dir<0&&s.index>0||dir>0&&(it.answer!==null||it.revealed)){s.index+=dir;persist();render(true);}}
  function refreshCard(id,focusSelector){
    const card=document.getElementById("card-"+id);
    const [page,c,l,kind]=current(), scope=page==="review"?"review/"+viewSubject(c)+"/"+(c==="star"||l==="star"?"star":"wrong"):baseTopicPath(c,topicFor(c,l)?.id||l,kind==="other"?"other":"core");
    if(!card||page==="review"){render();if(focusSelector)document.getElementById("card-"+id)?.querySelector(focusSelector)?.focus();return;}
    card.outerHTML=bankCard(qById.get(id),scope);
    if(focusSelector)document.getElementById("card-"+id)?.querySelector(focusSelector)?.focus();
  }
  root.addEventListener("click",e=>{
    const jump=e.target.closest("[data-jump]");
    if(jump?.dataset?.jump){e.preventDefault();const item=document.getElementById(jump.dataset.jump);item?.focus();item?.scrollIntoView({block:"start"});return;}
    const b=e.target.closest("button");if(!b)return;
    if(b.dataset.mode){create(b.dataset.mode,b.dataset.scope,b.hasAttribute("data-repeat"));return;}
    if(b.dataset.wrap){shareCard(b.dataset.wrap,b.dataset.wrapSubject);return;}
    if(b.dataset.star&&qById.has(b.dataset.star)){
      const id=b.dataset.star;if(mem.stars[id])delete mem.stars[id];else mem.stars[id]=true;persist();
      if(current()[0]==="review"&&[current()[1],current()[2]].includes("star")&&!mem.stars[id]){render();return;}
      const starred=!!mem.stars[id];b.textContent=starred?"★":"☆";b.setAttribute("aria-pressed",String(starred));b.setAttribute("aria-label",starred?"取消星號":"加星號");return;
    }
    if(b.dataset.revealScope){
      const sc=b.dataset.revealScope, show=!revealPages.has(sc);
      if(show){revealPages.add(sc);const [,c,id]=sc.split("/");for(const q of topicQuestions(c,topicFor(c,id)))if(cards.get(q.id)==="reset")cards.delete(q.id);}
      else {revealPages.delete(sc);const [,c,id]=sc.split("/");for(const q of topicQuestions(c,topicFor(c,id)))if(cards.get(q.id)==="revealed")cards.delete(q.id);}
      render();root.querySelector("[data-reveal-scope]")?.focus();return;
    }
    const cardId=b.dataset.qid||b.dataset.cardReset||b.dataset.cardReveal||b.dataset.cardUndo, cq=qById.get(cardId);
    if(cq&&b.dataset.cardReset){cards.set(cardId,"reset");cardTokens.delete(cardId);refreshCard(cardId,".option");return;}
    if(cq&&b.dataset.cardUndo){if(undoAnswer(cardId,cardTokens.get(cardId))){cards.set(cardId,"reset");cardTokens.delete(cardId);persist();refreshCard(cardId,".option");}return;}
    if(cq&&b.dataset.cardReveal){cards.set(cardId,"revealed");refreshCard(cardId,".options");return;}
    if(cq&&b.dataset.cardAnswer!==undefined&&!b.disabled){
      const val=Number(b.dataset.cardAnswer);
      if(!Number.isInteger(val)||val<0||val>=cq.options.length)return;
      if(current()[0]==="review"&&mem.marks[cardId]&&!mem.marks[cardId].ok)reviewCarry.add(cardId);
      cards.set(cardId,val);cardTokens.set(cardId,logAnswer(cq,val));persist();refreshCard(cardId,".options");return;
    }
    const [,it]=activeQuiz();
    if(!it)return;
    if(b.hasAttribute("data-prev")){move(-1);return;}
    if(b.hasAttribute("data-next")){move(1);return;}
    if(b.hasAttribute("data-quiz-reset")||b.hasAttribute("data-quiz-undo")){
      if(b.hasAttribute("data-quiz-undo")&&!undoAnswer(it.id,it.token))return;
      it.answer=null;delete it.revealed;delete it.token;persist();render();
      root.querySelector("[data-answer]")?.focus();return;
    }
    if(b.hasAttribute("data-quiz-reveal")&&it.answer===null){it.revealed=true;persist();render();focusOptions(it.id);return;}
    if(b.dataset.answer!==undefined&&it.answer===null&&!it.revealed){
      const q=qById.get(it.id), val=Number(b.dataset.answer);
      if(!Number.isInteger(val)||val<0||val>=q.options.length)return;
      it.answer=val;it.token=logAnswer(q,val);persist();render();focusOptions(q.id);return;
    }
  });
  root.addEventListener("keydown",e=>{
    const [,it]=activeQuiz();
    if(!it||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||["INPUT","SELECT","TEXTAREA"].includes(e.target.tagName))return;
    if(e.key==="ArrowRight"){e.preventDefault();move(1);}else if(e.key==="ArrowLeft"){e.preventDefault();move(-1);}
    else if(/^[1-9]$/.test(e.key)&&it.answer===null&&!it.revealed){const opt=root.querySelector("[data-answer='"+(Number(e.key)-1)+"']");if(opt){e.preventDefault();opt.click();}}
  });
  root.addEventListener("touchstart",e=>{if(e.target.closest("[data-quiz-swipe]")&&e.touches.length===1)gesture={x:e.touches[0].clientX,y:e.touches[0].clientY};},{passive:true});
  root.addEventListener("touchcancel",()=>{gesture=null;},{passive:true});
  root.addEventListener("touchend",e=>{if(!gesture||!e.changedTouches.length)return;const t=e.changedTouches[0],dx=t.clientX-gesture.x,dy=t.clientY-gesture.y;gesture=null;if(Math.abs(dx)>=78&&Math.abs(dx)>1.7*Math.abs(dy))move(dx<0?1:-1);},{passive:true});
  root.addEventListener("input",e=>{if(e.target.matches("[data-drill-search]"))paintDrill()});
  root.addEventListener("change",e=>{
    const input=e.target, picker=input.closest("[data-drill-picker]");
    if(!picker)return;
    const c=picker.dataset.drillPicker, cfg=drillConfig(c);
    if(input.dataset.drillGroup!==undefined||input.dataset.drillTopic!==undefined){
      const ids=input.dataset.drillTopic!==undefined?[input.dataset.drillTopic]:groupSets(c).get(input.dataset.drillGroup)||[];
      const next=new Set(cfg.ids);
      for(const id of ids){
        if(!input.checked)next.delete(id);
        else if(topicQuestions(c,topicFor(c,id)).length)next.add(id);
      }
      cfg.ids=[...next];
    }else if(input.matches("[data-drill-kind]"))cfg.kind=input.value;
    else if(input.matches("[data-drill-unseen]"))cfg.unseen=input.checked;
    else return;
    mem.drill[c]=drillConfig(c,cfg);persist();paintDrill();
  });
  document.querySelector(".skip").addEventListener("click",e=>{e.preventDefault();root.focus()});
  window.addEventListener("hashchange",()=>render(true));
  render();
})();
