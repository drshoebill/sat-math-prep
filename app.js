/* App logic: two sections (Math and Reading and Writing), each with a diagnostic, a practice plan
   and practice to mastery, plus a combined progress page. State lives in localStorage. */
{
/* ---------- content ---------- */
const sh=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const seeded=seed=>()=>{seed=(seed*1103515245+12345)%2147483648;return seed/2147483648};
const vq=(p,s)=>`<div class="psg">${p}</div>${s?`<p class="stem">${s}</p>`:""}`;
/* Verbal diagnostic: fixed-seed shuffle so the choice order never changes between visits. */
const rnd=seeded(20261223);
const VD=window.VDIAG.map(x=>{const o=[0,1,2,3];for(let i=3;i>0;i--){const j=Math.floor(rnd()*(i+1));[o[i],o[j]]=[o[j],o[i]]}
 const w={};for(const k in x.w)w[o.indexOf(+k)]=x.w[k];
 return{...x,q:vq(x.p,x.s),c:o.map(i=>x.c[i]),a:o.indexOf(x.a||0),w,long:1}});
const VSK=window.VSKILLS.map(s=>({...s,sec:"v",prac:(window.VBANK[s.id]||[]).map(x=>({...x,q:vq(x.p,x.s),long:1}))}));
const MSK=window.SKILLS.map(s=>({...s,sec:"m"}));
const SEC={
 m:{id:"m",name:"Math",lname:"math",DIAG:window.DIAG,SK:MSK,DOM:window.DOMAINS,n:50,min:80,DW:{A:0,M:1,P:2,G:3},test:"math-test",res:"math-results",prac:"practice"},
 v:{id:"v",name:"Reading and Writing",lname:"reading and writing",DIAG:VD,SK:VSK,DOM:window.VDOMAINS,n:54,min:64,DW:{C:0,I:1,S:2,E:3},test:"rw-test",res:"rw-results",prac:"practice-rw"}};
const SK=[...MSK,...VSK],DOM={...window.DOMAINS,...window.VDOMAINS};
const SKM=Object.fromEntries(SK.map(s=>[s.id,s]));
const L="ABCD",LV=["Easy","Medium","Hard"],DAY=864e5;
const V=document.getElementById("view");
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const num=s=>{s=String(s).trim().replace(/−/g,"-");if(!/^-?(\d+\.?\d*|\.\d+)(\/-?\d+\.?\d*)?$/.test(s))return NaN;const p=s.split("/");return p.length>1?+p[0]/+p[1]:+p[0]};
const fmt=v=>String(v).replace("-","−");
const dstr=t=>new Date(t).toLocaleDateString(undefined,{month:"short",day:"numeric"});
const col=p=>p>=.8?"var(--ok)":p>=.6?"var(--mid)":"var(--bad)";

/* ---------- state ---------- */
const KEY="satprep.v1";
const blank=()=>({attempts:[],draft:null,vdraft:null,prac:{},log:[],sample:false});
let S;try{S=JSON.parse(localStorage.getItem(KEY))||blank()}catch(e){S=blank()}
function fix(){for(const k of ["attempts","log"])if(!Array.isArray(S[k]))S[k]=[];if(!S.prac)S.prac={};if(S.vdraft===undefined)S.vdraft=null;
 for(const a of S.attempts)if(!a.sec)a.sec="m";
 for(const k in S.prac){const p=S.prac[k];if(p&&p.sets){const n=p.sets.reduce((a,x)=>a+x.t,0),c=p.sets.reduce((a,x)=>a+x.c,0),ms=p.sets.some(x=>x.c===x.t);S.prac[k]={score:ms?100:0,n,c,streak:0,mastered:ms,time:0}}}}
fix();
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const logIt=t=>{S.log.unshift({d:Date.now(),t});S.log=S.log.slice(0,40);save()};
const draft=sec=>sec==="v"?S.vdraft:S.draft;
const setDraft=(sec,d)=>{if(sec==="v")S.vdraft=d;else S.draft=d};
const atts=sec=>S.attempts.filter(a=>a.sec===sec);

/* ---------- grading ---------- */
function check(q,pick){
 if(pick===undefined||pick===null||pick==="")return{ok:false,blank:true,err:"Left blank"};
 if(q.t==="spr"){const v=num(pick);if(isNaN(v))return{ok:false,err:"Answer couldn't be read as a number"};
  const ok=Math.abs(v-q.a)<5e-4;if(ok)return{ok};
  const k=Object.keys(q.w||{}).find(k=>Math.abs(num(k)-v)<.006);return{ok,err:k?q.w[k]:"Computation or setup slip"}}
 const ok=pick===q.a;return{ok,err:ok?"":(q.w&&q.w[pick])||(SKM[q.k]&&SKM[q.k].sec==="v"?"Misread the text or the question":"Computation or setup slip")};
}
function report(at){
 const X=SEC[at.sec||"m"];
 const r=X.DIAG.map((q,i)=>({q,i,pick:at.ans[q.id],...check(q,at.ans[q.id])}));
 const tot=r.filter(x=>x.ok).length;
 const sk={};X.SK.forEach(s=>sk[s.id]=[0,0]);r.forEach(x=>{sk[x.q.k][1]++;if(x.ok)sk[x.q.k][0]++});
 const dom=Object.keys(X.DOM).map(d=>{const s=r.filter(x=>SKM[x.q.k].d===d);const c=s.filter(x=>x.ok).length;return{d,n:X.DOM[d],c,t:s.length,p:c/s.length}});
 const lv=LV.map(v=>{const s=r.filter(x=>x.q.l===v);return{v,c:s.filter(x=>x.ok).length,t:s.length}});
 const est=Math.round((200+600*tot/X.n)/10)*10;
 return{sec:X.id,n:X.n,r,tot,sk,dom,lv,est,lo:Math.max(200,est-30),hi:Math.min(800,est+30)};
}
const latestAt=sec=>{const a=atts(sec);return a.length?a[a.length-1]:null};
const latest=sec=>{const a=latestAt(sec);return a?report(a):null};

/* ---------- skill status & mastery score ----------
   10 straight correct from 0 reaches 100: 0→16→30→42→53→63→72→80→87→94→100.
   A miss costs more the closer you are to 100 (challenge zone at 90+). */
const BANDS=[0,16,30,42,53,63,72,80,87,94,100];
const gain=x=>{for(let i=BANDS.length-2;i>=0;i--)if(x>=BANDS[i])return BANDS[i+1]-BANDS[i];return 16};
const pen=x=>x>=90?14:x>=80?10:x>=60?8:x>=30?6:4;
const pr=k=>S.prac[k]||(S.prac[k]={score:0,n:0,c:0,streak:0,mastered:false,time:0});
const mastered=k=>!!(S.prac[k]&&S.prac[k].mastered);
const msc=k=>(S.prac[k]&&S.prac[k].score)||0;
const mins=ms=>ms<60000?(ms?"<1 min":"0 min"):Math.round(ms/60000)+" min";
const ST={need:["Needs work","c-need",0],rev:["Review","c-rev",1],ns:["Not started","c-ns",2],str:["Strong","c-str",3],mas:["Mastered","c-mas",4]};
function status(k,R){if(mastered(k))return"mas";if(!R)return"ns";const[c,t]=R.sk[k];const p=c/t;return p<.6?"need":p<1?"rev":"str"}
const chip=s=>`<span class="chip ${ST[s][1]}">${ST[s][0]}</span>`;
function plan(sec,R){const X=SEC[sec];return X.SK.map(s=>{const st=status(s.id,R);const p=R?R.sk[s.id][0]/R.sk[s.id][1]:null;return{s,st,p}}).sort((a,b)=>ST[a.st][2]-ST[b.st][2]||(a.p??1)-(b.p??1)||X.DW[a.s.d]-X.DW[b.s.d])}
const nextOf=sec=>plan(sec,latest(sec)).find(x=>x.st!=="mas"&&x.st!=="str");

/* ---------- rendering helpers ---------- */
function qBody(q,name,pick,opts={}){
 if(q.t==="spr")return`<div class="spr"><label for="${name}">Your answer</label><input id="${name}" data-spr="${name}" autocomplete="off" spellcheck="false" value="${esc(pick??"")}"${opts.lock?" disabled":""}></div>`;
 return`<div class="ch${q.long?" long":""}">${q.c.map((c,j)=>{let cl="";if(opts.lock){if(j===q.a)cl="right";else if(j===pick)cl="wrong"}return`<label class="${cl}"><input type="radio" name="${name}" value="${j}"${pick===j?" checked":""}${opts.lock?" disabled":""}><span><em>${L[j]}</em>${c}</span></label>`}).join("")}</div>`;
}
const ansText=(q,pick)=>pick===undefined||pick===null||pick===""?"blank":q.t==="spr"?esc(pick):L[pick];
const keyText=q=>q.t==="spr"?fmt(q.a):L[q.a]+" ("+q.c[q.a]+")";
const REF=`<details class="rs"><summary>Reference sheet</summary><div class="ref"><span>Circle: A = πr², C = 2πr</span><span>Rectangle: A = ℓw</span><span>Triangle: A = ½bh</span><span>c² = a² + b²</span><span>30°-60°-90°: x, x√3, 2x</span><span>45°-45°-90°: s, s, s√2</span><span>Box: V = ℓwh</span><span>Cylinder: V = πr²h</span><span>Sphere: V = (4/3)πr³</span><span>Cone: V = (1/3)πr²h</span><span>Pyramid: V = (1/3)ℓwh</span><span>360° = 2π radians; triangle angles sum to 180°</span></div></details>`;
const sampleBanner=()=>S.sample?`<div class="banner"><span>You're viewing a sample student's data.</span><button type="button" data-act="clearall">Clear and start fresh</button></div>`:"";
const tabs=(cur,a,b)=>`<div class="tabs" role="tablist">${[["m",a],["v",b]].map(([s,h])=>`<a href="#${h}" role="tab"${s===cur?' aria-selected="true" class="on"':""}>${SEC[s].name}</a>`).join("")}</div>`;
const mastCount=sec=>SEC[sec].SK.filter(s=>mastered(s.id)).length;

/* ---------- HOME ---------- */
function home(){
 const step=sec=>{const X=SEC[sec],R=latest(sec),d=draft(sec),nx=nextOf(sec);
  return`<div class="step"><span class="n">${sec==="m"?"M":"RW"}</span><h3>${X.name}</h3>
  <p>${sec==="m"?"50 questions across the four SAT math domains, easy to hard, with a reference sheet. About 80 minutes. Then lessons and practice for 21 math skills.":"54 short passages across the four reading and writing domains, timed like the real section at 64 minutes. Then lessons and practice for 11 reading and writing skills."}</p>
  <span class="st">${R?`Last diagnostic: ${R.tot}/${X.n} · ${R.lo}–${R.hi}`:d?`Diagnostic in progress: ${Object.keys(d.ans).length} of ${X.n} answered`:"Diagnostic not taken yet"}${R&&nx?`<br>Up next: ${nx.s.name}`:""}<br>${mastCount(sec)} of ${X.SK.length} skills mastered</span>
  <div class="acts">${R&&nx?`<a class="btn pri" href="#skill-${nx.s.id}">Continue practice</a><a class="btn" href="#${X.test}">Retake diagnostic</a>`:`<a class="btn pri" href="#${X.test}">${d?"Resume":"Start"} the diagnostic</a><a class="btn" href="#${X.prac}">Browse skills</a>`}</div></div>`};
 const mR=latest("m"),vR=latest("v");
 V.innerHTML=`${sampleBanner()}
 <section class="hero"><div>
 <h1>Find your gaps. Learn them. Watch them close.</h1>
 <p class="lead">Two diagnostics in the style of the Digital SAT®, one for math and one for reading and writing, pinpoint the exact skills you're missing. Each skill then gets a short lesson, a worked example and practice until you've truly mastered it, in the order that will raise your score fastest.</p>
 <div class="acts">${!S.attempts.length&&!S.draft&&!S.vdraft?`<a class="btn pri" href="#diagnostic">Choose a diagnostic</a>${!S.sample?`<button type="button" data-act="sample">See it with a sample student</button>`:""}`:`<a class="btn pri" href="#progress">See your progress</a>`}${mR&&vR?`<span class="tot">Rough total: <b>${mR.est+vR.est}</b> of 1600</span>`:""}</div>
 </div></section>
 <div class="steps two">${step("m")}${step("v")}</div>
 <h2 class="sec">How it works</h2>
 <div class="domgrid">
 <div><b>1. Diagnose</b>A full-length diagnostic finds each skill you're missing and the likely reason behind every miss.</div>
 <div><b>2. Plan</b>Your skills are ordered from weakest to strongest, so your time goes where it raises your score most.</div>
 <div><b>3. Master</b>Lessons, worked examples and common traps, then practice until your mastery score reaches 100. Ten correct in a row gets you there.</div>
 <div><b>4. Track</b>Scores over time, mastery for every skill and domain, and a log of your recent work.</div>
 </div>
 <h2 class="sec">What each section covers</h2><p class="sub">Each diagnostic follows the same mix of domains as the real test.</p>
 <div class="domgrid">
 <div><b>Math · Algebra</b>Linear equations, functions, lines, systems and inequalities</div>
 <div><b>Math · Advanced Math</b>Quadratics, exponentials, functions, equivalent expressions, radicals</div>
 <div><b>Math · Problem-Solving & Data</b>Rates, percents, statistics, probability and inference</div>
 <div><b>Math · Geometry & Trig</b>Area and volume, angles, right triangles, circles</div>
 <div><b>R&W · Craft and Structure</b>Words in context, text structure and purpose, connections between two texts</div>
 <div><b>R&W · Information and Ideas</b>Central ideas, evidence from text and from tables and graphs, inferences</div>
 <div><b>R&W · Standard English Conventions</b>Punctuation between clauses, agreement, verb tense, possessives, modifiers</div>
 <div><b>R&W · Expression of Ideas</b>Transitions and using a student's notes to meet a writing goal</div>
 </div>`;
}

/* ---------- DIAGNOSTIC CHOOSER ---------- */
function chooser(){
 const card=sec=>{const X=SEC[sec],R=latest(sec),d=draft(sec);return`<div class="step"><h3>${X.name}</h3>
 <p>${sec==="m"?"50 questions · 80 minutes · calculator allowed · 36 multiple choice and 14 typed answers":"54 questions · 64 minutes · each question has its own short passage · all multiple choice"}</p>
 <span class="st">${R?`Last score: ${R.tot}/${X.n} · ${R.lo}–${R.hi}`:d?`In progress: ${Object.keys(d.ans).length} of ${X.n} answered`:"Not taken yet"}</span>
 <div class="acts"><a class="btn pri" href="#${X.test}">${d?"Resume":R?"Retake":"Start"}</a>${R?`<a class="btn" href="#${X.res}">Last results</a>`:""}</div></div>`};
 V.innerHTML=`<div class="res">${sampleBanner()}<h1>Choose a diagnostic</h1><p class="sub" style="margin-top:8px">Take them in either order. Each one builds its own practice plan.</p><div class="steps two">${card("m")}${card("v")}</div></div>`;
}

/* ---------- DIAGNOSTIC ---------- */
let timer=null,confirmOpen=false;
function diag(sec){
 const X=SEC[sec],d=draft(sec);
 if(!d){V.innerHTML=`<div class="res">${sampleBanner()}<div class="crumb"><a href="#diagnostic">← All diagnostics</a></div><h1>SAT ${X.lname} diagnostic</h1>
  ${sec==="m"?`<div class="kpis"><div class="kpi"><small>Questions</small><b>50</b><span>36 multiple choice, 14 typed answers</span></div><div class="kpi"><small>Suggested time</small><b>80 min</b><span>A clock shows your elapsed time</span></div><div class="kpi"><small>Calculator</small><b>Allowed</b><span>On every question, as on the SAT</span></div></div>
  <div class="cols"><div class="box"><h4>Multiple choice</h4>Choose the one best answer.</div><div class="box"><h4>Typed answers</h4>Enter a number. Fractions (7/2) and decimals (3.5) are accepted, and negatives are allowed. No units, % signs or commas.</div><div class="box"><h4>Your work is saved</h4>Leave and come back anytime; your answers stay in this browser until you submit.</div></div>`
  :`<div class="kpis"><div class="kpi"><small>Questions</small><b>54</b><span>Two modules of 27, as on the SAT</span></div><div class="kpi"><small>Suggested time</small><b>64 min</b><span>About 70 seconds per question</span></div><div class="kpi"><small>Format</small><b>1 passage, 1 question</b><span>Every question has its own short text</span></div></div>
  <div class="cols"><div class="box"><h4>Read the question first</h4>Each passage is short, from 25 to 150 words. Knowing what's asked tells you what to look for.</div><div class="box"><h4>Four domains</h4>Vocabulary and structure, ideas and evidence, grammar and punctuation, and transitions and notes.</div><div class="box"><h4>Your work is saved</h4>Leave and come back anytime; your answers stay in this browser until you submit.</div></div>`}
  <div class="acts" style="margin-top:22px"><button class="pri" type="button" data-act="start">Start the diagnostic</button>${atts(sec).length?`<a class="btn" href="#${X.res}">See your last results</a>`:""}</div></div>`;return}
 const i=d.idx,q=X.DIAG[i],N=X.n;
 const n=Object.keys(d.ans).length;
 const mod=sec==="v"?` · Module ${i<27?1:2}`:"";
 V.innerHTML=`<div class="dg"><div>
 <div class="dhead"><h2>Question ${i+1} of ${N}<small class="mod">${mod}</small></h2><span class="clock" id="clock"></span></div>
 <div class="card"><div class="qh"><b>${i+1}</b>${q.t==="spr"?"<span>Type your answer</span>":""}<label class="flag"><input type="checkbox" data-act="flag"${d.flag[q.id]?" checked":""}> Mark for review</label></div>
 <div class="qt">${q.q}</div>${qBody(q,"dq",d.ans[q.id])}</div>
 <div class="dnav"><button type="button" data-act="prev"${i===0?" disabled":""}>Back</button>${i<N-1?`<button class="pri" type="button" data-act="next">Next</button>`:`<button class="pri" type="button" data-act="review">Review and submit</button>`}</div>
 ${confirmOpen?`<div class="confirm" id="conf"><p><b>Submit your diagnostic?</b> You've answered ${n} of ${N}.${N-n?` ${N-n} unanswered question${N-n>1?"s":""} will be marked wrong.`:""}${Object.values(d.flag).filter(Boolean).length?` ${Object.values(d.flag).filter(Boolean).length} marked for review.`:""}</p><div class="acts"><button class="pri" type="button" data-act="submit">Submit</button><button type="button" data-act="cancel">Keep working</button></div></div>`:""}
 ${sec==="m"?REF:""}
 </div><aside class="side card"><h3>Questions · ${n} of ${N} answered</h3>
 <div class="ng">${X.DIAG.map((x,j)=>`<button type="button" data-go="${j}" class="${d.ans[x.id]!==undefined?"a":""}${j===i?" cur":""}${d.flag[x.id]?" f":""}" aria-label="Question ${j+1}">${j+1}</button>`).join("")}</div>
 <div class="legend"><span><i style="background:var(--co)"></i>Answered</span><span><i style="border:1px solid var(--line)"></i>Unanswered</span><span><i style="background:var(--mid);border-radius:50%"></i>For review</span></div>
 <button type="button" data-act="review" style="width:100%">Review and submit</button>
 <button type="button" data-act="quit" style="width:100%;margin-top:8px;border-color:var(--line);color:var(--mut)">Discard this attempt</button>
 </aside></div>`;
 tick();clearInterval(timer);timer=setInterval(tick,1000);
 if(confirmOpen)document.getElementById("conf").scrollIntoView({block:"nearest"});
}
function tick(){const c=document.getElementById("clock"),sec=curSec(),d=sec&&draft(sec);if(!c||!d){clearInterval(timer);return}const s=Math.floor((Date.now()-d.start)/1000);c.textContent=`Time ${Math.floor(s/60)}:${String(s%60).padStart(2,"0")} / ${SEC[sec].min}:00`}

/* ---------- RESULTS ---------- */
function results(sec){
 const X=SEC[sec],R=latest(sec);
 if(!R){V.innerHTML=`<div class="empty"><h2>No results yet</h2><p>Take the ${X.lname} diagnostic to see your strengths and weaknesses.</p><a class="btn pri" href="#${X.test}">Take the diagnostic</a></div>`;return}
 const A=atts(sec),at=A[A.length-1],prev=A.length>1?report(A[A.length-2]):null;
 const sorted=[...R.dom].sort((a,b)=>b.p-a.p);
 const[e,m]=R.lv;
 let pat;
 if(R.tot===R.n)pat="No misses. Move on to full-length timed practice tests.";
 else if(e.c<e.t)pat=`You missed ${e.t-e.c} easy question${e.t-e.c>1?"s":""}. Fix those first: they point to gaps in fundamentals or careless slips, and they're the cheapest points on the test.`;
 else if(m.c/m.t>=.85)pat=`Your fundamentals and medium questions are solid; most misses are on the hardest questions. Your next points come from ${sec==="m"?"multi-step problems and traps":"denser passages, precise vocabulary and close reading of answer choices"}.`;
 else pat=`Your easy questions are secure. Most misses are medium-level questions, where one ${sec==="m"?"concept or one misread":"rule or one misread word"} costs the point. Targeted practice on your weakest skills should move your score quickly.`;
 const miss=R.r.filter(x=>!x.ok);
 const trap=sec==="m"?miss.filter(x=>/sign|denominator|instead|data point|wrong group|wrong way|extraneous/i.test(x.err||"")):miss.filter(x=>/extreme|doesn't say|wrong way|doesn't meet|detail instead/i.test(x.err||""));
 const P=plan(sec,R).filter(x=>x.st==="need"||x.st==="rev");
 const habit=sec==="m"?`${trap.length} misses came from predictable traps, like sign slips, the wrong denominator or answering a different quantity than the one asked. Reread the question before you answer.`:`${trap.length} misses came from choices that sound right but go beyond the text, point the wrong way or miss the question's goal. Before choosing, check that the text itself supports every word of your answer.`;
 V.innerHTML=`<div class="res">${sampleBanner()}
 <div class="crumb"><a href="#diagnostic">← All diagnostics</a></div>
 <h1>${X.name}: ${R.tot/R.n>=.84?"Strong overall":R.tot/R.n>=.6?"Solid base with clear gaps":"Foundations need work"}, ${R.tot} of ${R.n}</h1>
 <p class="note">Diagnostic taken ${dstr(at.date)}${at.dur?` · ${Math.round(at.dur/60000)} minutes`:""}</p>
 <div class="kpis">
 <div class="kpi"><small>Raw score</small><b>${R.tot}/${R.n}</b><span>${Math.round(R.tot/R.n*100)}% correct${prev?` · ${R.tot-prev.tot>=0?"+":""}${R.tot-prev.tot} since last time`:""}</span></div>
 <div class="kpi"><small>Rough SAT ${X.lname} range</small><b>${R.lo}–${R.hi}</b><span>Estimate, not an official score</span></div>
 <div class="kpi"><small>Strongest domain</small><b style="font-size:22px">${sorted[0].n}</b><span>${sorted[0].c}/${sorted[0].t} correct</span></div>
 <div class="kpi"><small>Weakest domain</small><b style="font-size:22px">${sorted[sorted.length-1].n}</b><span>${sorted[sorted.length-1].c}/${sorted[sorted.length-1].t} correct</span></div></div>
 <div class="acts">${P.length?`<a class="btn pri" href="#skill-${P[0].s.id}">Start with ${P[0].s.name}</a>`:""}<a class="btn" href="#${X.prac}">See your full practice plan</a></div>
 <h3 class="h">By domain</h3>${R.dom.map(d=>`<div class="row"><span>${d.n}</span><div class="tr"><i style="width:${d.p*100}%;background:${col(d.p)}"></i></div><b>${d.c}/${d.t}</b></div>`).join("")}
 <h3 class="h">By difficulty</h3>${R.lv.map(v=>`<div class="row"><span>${v.v}</span><div class="tr"><i style="width:${v.c/v.t*100}%;background:${col(v.c/v.t)}"></i></div><b>${v.c}/${v.t}</b></div>`).join("")}
 <h3 class="h">What the pattern says</h3>
 <div class="cols"><div class="box"><h4>Strengths</h4><ul>${X.SK.filter(s=>R.sk[s.id][0]===R.sk[s.id][1]).map(s=>`<li>${s.name}</li>`).join("")||"<li>No skill fully correct yet.</li>"}</ul></div>
 <div class="box"><h4>Weaknesses</h4><ul>${X.SK.filter(s=>R.sk[s.id][0]/R.sk[s.id][1]<.6).map(s=>`<li>${s.name} (${R.sk[s.id][0]}/${R.sk[s.id][1]})</li>`).join("")||"<li>No skill below 60%.</li>"}</ul></div>
 <div class="box"><h4>Diagnosis</h4><p style="margin:0">${pat}${trap.length>=3?` A habit also shows up: ${habit}`:""}</p></div></div>
 <h3 class="h">Every skill</h3>
 <table class="sk stack"><thead><tr><th>Skill</th><th>Domain</th><th>Correct</th><th>Status</th><th></th></tr></thead><tbody>
 ${plan(sec,R).map(x=>`<tr><td>${x.s.name}</td><td>${DOM[x.s.d]}</td><td>${R.sk[x.s.id][0]}/${R.sk[x.s.id][1]}</td><td>${chip(x.st)}</td><td><a href="#skill-${x.s.id}">Practice</a></td></tr>`).join("")}
 </tbody></table>
 <h3 class="h">Question map</h3><div class="qmap">${R.r.map(x=>`<span style="background:${x.ok?"var(--ok)":"var(--bad)"}" title="Question ${x.i+1}">${x.i+1}</span>`).join("")}</div>
 <h3 class="h">Questions you missed (${miss.length})</h3>
 ${miss.map(x=>`<div class="miss"><div class="meta">Question ${x.i+1} · ${SKM[x.q.k].name} · ${x.q.l}</div><div class="qt">${x.q.q}</div>${x.q.t!=="spr"&&sec==="v"?`<ol class="opts">${x.q.c.map((c,j)=>`<li>${L[j]}) ${c}</li>`).join("")}</ol>`:""}<p><b>Your answer:</b> ${ansText(x.q,x.pick)} · <b>Correct:</b> ${keyText(x.q)}</p><p><b>Likely error:</b> ${esc(x.err)}.</p><p><b>Solution:</b> ${x.q.e}</p><p><a href="#skill-${x.q.k}">Learn ${SKM[x.q.k].name.toLowerCase()} →</a></p></div>`).join("")||"<p>None. Nice work.</p>"}
 </div>`;
}

/* ---------- PRACTICE PLAN ---------- */
function practice(sec){
 const X=SEC[sec],R=latest(sec),P=plan(sec,R);
 const nx=P.find(x=>x.st!=="mas"&&x.st!=="str");
 const groups=R?[["need","Needs work","Below 60% on the diagnostic: start here."],["rev","Review","Partly correct on the diagnostic."],["str","Strong","All correct on the diagnostic. Optional review."],["mas","Mastered","Mastery score reached 100."]]:[["ns","All skills","Take the diagnostic for a personal order. Until then, browse any skill."],["mas","Mastered","Mastery score reached 100."]];
 const card=x=>{const t=R?R.sk[x.s.id]:null,sc=msc(x.s.id);return`<a class="sc" href="#skill-${x.s.id}"><h4>${x.s.name}</h4><div class="m"><span>${DOM[x.s.d]}</span>${t?`<span>Diagnostic ${t[0]}/${t[1]}</span>`:""}<span>Mastery score ${sc}</span></div><div class="bar"><i style="width:${sc}%;background:${sc>=100?"var(--ok)":"var(--co)"}"></i></div></a>`};
 const at=latestAt(sec);
 V.innerHTML=`<div class="plan">${sampleBanner()}${tabs(sec,"practice","practice-rw")}<h1>${R?`Your ${X.lname} practice plan`:`${X.name} practice`}</h1>
 <p class="sub" style="margin-top:8px">${R?`Built from your diagnostic on ${dstr(at.date)}. Skills are ordered from weakest to strongest. A skill is mastered when its mastery score reaches 100. Ten correct answers in a row from zero gets you there, and misses cost points.`:"Every skill has a lesson, a worked example, common traps and practice until mastery."}</p>
 ${!R?`<div class="banner"><span>Take the ${X.lname} diagnostic to get a plan built from your results.</span><a class="btn pri" href="#${X.test}">Take the diagnostic</a></div>`:""}
 ${R&&nx?`<div class="next"><div><small>Up next</small><h2>${nx.s.name}</h2><p>${DOM[nx.s.d]} · you got ${R.sk[nx.s.id][0]} of ${R.sk[nx.s.id][1]} on the diagnostic</p></div><a class="btn" href="#skill-${nx.s.id}">Start lesson</a></div>`:""}
 ${groups.map(([k,t,sub])=>{const xs=P.filter(x=>x.st===k);return xs.length?`<div class="grp"><h3>${t} ${chip(k)}</h3><p class="sub">${sub}</p><div class="cards">${xs.map(card).join("")}</div></div>`:""}).join("")}
 </div>`;
}

/* ---------- SKILL LESSON + PRACTICE TO MASTERY ---------- */
const PS={};if(/[?&]test/.test(location.search))window.__PS=PS;
function nextUp(id){const sec=SKM[id].sec,P=plan(sec,latest(sec)),pos=P.findIndex(x=>x.s.id===id);return P.slice(pos+1).find(x=>x.st!=="mas"&&x.st!=="str")||P.find(x=>x.st!=="mas"&&x.s.id!==id)}
function lesson(id){
 const s=SKM[id];if(!s){location.hash="practice";return}
 const X=SEC[s.sec],R=latest(s.sec);
 PS[id]=PS[id]||{step:1,recent:[],cont:false};
 const dq=R?R.r.filter(x=>x.q.k===id):[];
 V.innerHTML=`<div class="les">${sampleBanner()}
 <div class="crumb"><a href="#${X.prac}">← ${X.name} practice plan</a></div>
 <h1>${s.name}</h1><p class="dom">${X.name} · ${DOM[s.d]} · ${chip(status(id,R))}</p>
 ${dq.length?`<div class="you"><h4>On your diagnostic: ${dq.filter(x=>x.ok).length} of ${dq.length} correct</h4><ul>${dq.map(x=>`<li>Question ${x.i+1}: ${x.ok?"correct":`<b>missed</b>, likely error: ${esc(x.err).toLowerCase()}`}</li>`).join("")}</ul></div>`:""}
 <section><h2>The concept</h2><p>${s.intro}</p><ul class="keys">${s.keys.map(k=>`<li>${k}</li>`).join("")}</ul></section>
 <section><h2>Worked example</h2><div class="ex" id="ex"></div></section>
 <section><h2>Common traps</h2><ul class="traps">${s.traps.map(t=>`<li>${t}</li>`).join("")}</ul></section>
 <section id="practice-now"><h2>Practice to mastery</h2><p class="sub">Keep answering until your mastery score reaches 100. Ten correct in a row from zero gets you there. A miss costs points, more of them as you near 100, so you'll need extra correct answers to climb back.</p><div id="mp"></div></section>
 </div>`;
 renderEx(id);renderMP(id);
}
function renderEx(id){const s=SKM[id],ps=PS[id],el=document.getElementById("ex");if(!el)return;
 el.innerHTML=`<div class="p">${s.ex.p}</div><ol>${s.ex.steps.slice(0,ps.step).map(t=>`<li>${t}</li>`).join("")}</ol>
 ${ps.step>=s.ex.steps.length?`<div class="answ">Answer: ${s.ex.a}</div>`:`<div class="ctl"><button type="button" class="pri" data-act="step">Show next step</button><button type="button" data-act="allsteps">Show all steps</button></div>`}`}
function shuffleItem(it){if(it.t==="spr"||!it.c)return it;const o=sh([0,1,2,3]);return{...it,c:o.map(i=>it.c[i]),a:o.indexOf(it.a)}}
function verbalItem(id,score,recent){
 const s=SKM[id],max=score<30?1:score<70?2:3,gen=(window.VGEN||{})[id];
 const fresh=s.prac.filter(q=>!recent.includes(q.q));
 let pool=fresh.filter(q=>q.l<=max);if(!pool.length)pool=fresh;
 if(gen&&(!pool.length||Math.random()<.65)){const ts=gen.filter(t=>t[0]<=max).length?gen.filter(t=>t[0]<=max):gen;
  for(let i=0;i<40;i++){const it=ts[Math.floor(Math.random()*ts.length)][1]();if(it&&!recent.includes(it.q))return it}}
 if(!pool.length)pool=s.prac.filter(q=>q.q!==recent[0]);
 return shuffleItem(pool[Math.floor(Math.random()*pool.length)]);
}
function nextItem(id){const s=SKM[id],ps=PS[id];let it=null;
 if(s.sec==="v")it=verbalItem(id,msc(id),ps.recent);
 else{const fixed=s.prac.filter(q=>!ps.recent.includes(q.q));
  if(fixed.length&&Math.random()<.2)it={...fixed[Math.floor(Math.random()*fixed.length)]};
  else it=window.genProblem(id,msc(id),ps.recent);
  if(!it)it={...s.prac[Math.floor(Math.random()*s.prac.length)]}}
 ps.recent=[it.q,...ps.recent].slice(0,s.sec==="v"?Math.min(12,Math.max(3,s.prac.length-2)):12);ps.cur=it;ps.pick=undefined;ps.res=null;ps.shown=Date.now()}
function renderMP(id){
 const el=document.getElementById("mp");if(!el)return;
 const ps=PS[id],p=S.prac[id]||{score:0,n:0,c:0,streak:0,time:0,mastered:false},sc=p.score;
 const won=p.mastered&&sc>=100&&!ps.cont&&!ps.res;
 if(!won&&!ps.cur)nextItem(id);
 const nx=nextUp(id);
 let body;
 if(won)body=`<div class="won"><h3>Skill mastered</h3><p>You reached a mastery score of 100${p.mN?` in ${p.mN} questions`:""}. It stays marked as mastered on your progress page.</p><div class="acts">${nx?`<a class="btn pri" href="#skill-${nx.s.id}">Next: ${nx.s.name}</a>`:`<a class="btn pri" href="#progress">See your progress</a>`}<button type="button" data-act="cont">Keep practicing</button></div></div>`;
 else{const q=ps.cur,r=ps.res;
  body=`<div class="pq">${q.t==="spr"?'<div class="n">Type your answer</div>':""}<div class="qt">${q.q}</div>${qBody(q,"mq",ps.pick,{lock:!!r})}
  ${r?(r.ok?`<div class="fb okb"><strong class="ok">Correct!</strong>${r.justMastered?" That's 100: skill mastered.":""}<p class="why">${q.e}</p></div>`
   :`<div class="fb"><strong class="bad">Sorry, that's incorrect.</strong> You answered ${ansText(q,ps.pick)}. The correct answer is ${keyText(q)}.<p>${q.e}</p></div>`)
   +`<div class="row2"><button type="button" class="pri" data-act="nextq" id="nextq">${r.justMastered?"Continue":"Next question"}</button></div>`
  :`<div class="row2"><button type="button" class="pri" data-act="submitq">Submit</button><span class="hint" id="hint"></span></div>`}</div>`}
 el.innerHTML=`<div class="mast"><div class="mtop"><div class="msv"><small>Mastery score</small><b>${sc}</b>${ps.delta?`<em class="${ps.delta>0?"up":"dn"}">${ps.delta>0?"+":"−"}${Math.abs(ps.delta)}</em>`:""}${sc>=90&&sc<100?`<span class="cz-l">Challenge zone</span>`:""}</div>
 <div class="mst"><span><b>${p.n}</b> answered</span><span><b>${p.streak}</b> in a row</span><span><b>${mins(p.time)}</b> practicing</span></div></div>
 <div class="mbar" role="progressbar" aria-label="Mastery score" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${sc}"><span class="cz"></span><i style="width:${sc}%"></i></div>
 <div class="mlab"><span>0</span><span>90</span><span>100</span></div></div>${body}`;
}
function dayLog(id){const p=S.prac[id],today=new Date().toDateString();
 const e=S.log.find(l=>l.k===id&&!l.m&&new Date(l.d).toDateString()===today);
 const t=c=>`Practiced ${SKM[id].name}: ${c} question${c>1?"s":""}, mastery score ${p.score}`;
 if(e){e.q=(e.q||0)+1;e.d=Date.now();e.t=t(e.q);S.log=[e,...S.log.filter(x=>x!==e)]}else{S.log.unshift({d:Date.now(),k:id,q:1,t:t(1)});S.log=S.log.slice(0,40)}}
function submitQ(id){const ps=PS[id],q=ps.cur;
 if(ps.pick===undefined||ps.pick===""){const h=document.getElementById("hint");if(h)h.textContent="Choose or type an answer first.";return}
 const r=check(q,ps.pick),p=pr(id),before=p.score;
 p.n++;p.time=(p.time||0)+Math.min(Date.now()-(ps.shown||Date.now()),180000);
 if(r.ok){p.c++;p.streak++;p.score=Math.min(100,p.score+gain(p.score))}else{p.streak=0;p.score=Math.max(0,p.score-pen(p.score))}
 ps.delta=p.score-before;ps.res=r;
 if(p.score>=100&&!p.mastered){p.mastered=true;p.mAt=Date.now();p.mN=p.n;r.justMastered=true;ps.cont=false;S.log.unshift({d:Date.now(),k:id,m:1,t:`Mastered ${SKM[id].name} in ${p.n} questions`})}
 else dayLog(id);
 save();renderMP(id);document.getElementById("nextq")?.focus({preventScroll:true});
 document.getElementById("mp").scrollIntoView({block:"nearest"});
}

/* ---------- PROGRESS ---------- */
function progress(){
 const ps=Object.values(S.prac);
 const pn=ps.reduce((a,x)=>a+(x.n||0),0),pc=ps.reduce((a,x)=>a+(x.c||0),0),pt=ps.reduce((a,x)=>a+(x.time||0),0);
 const nm=SK.filter(s=>mastered(s.id)).length;
 const mR=latest("m"),vR=latest("v");
 if(!mR&&!vR&&!pn){V.innerHTML=`<div class="prog"><h1>Your progress</h1><div class="empty"><h2>Nothing to track yet</h2><p>Your scores, skill mastery and activity will appear here after you take a diagnostic or practice a skill.</p><div class="acts"><a class="btn pri" href="#diagnostic">Choose a diagnostic</a><button type="button" data-act="sample">Load a sample student</button></div></div>${backup()}</div>`;return}
 const secBlock=sec=>{const X=SEC[sec],R=latest(sec),P=plan(sec,R),A=atts(sec);
  const domM=Object.keys(X.DOM).map(d=>{const ss=X.SK.filter(s=>s.d===d);const dg=R?R.dom.find(x=>x.d===d):null;return{d,n:X.DOM[d],m:ss.filter(s=>mastered(s.id)).length,t:ss.length,dg,avg:Math.round(ss.reduce((a,s)=>a+msc(s.id),0)/ss.length)}});
  return`<h2 class="sec">${X.name}</h2>
  ${A.length?`<h3 class="h">Diagnostic scores</h3><div class="hist">${A.map(a=>{const t=report(a).tot;return`<div class="row"><span>${dstr(a.date)}</span><div class="tr"><i style="width:${t/X.n*100}%;background:var(--co)"></i></div><b>${t}/${X.n}</b></div>`}).join("")}</div>`:`<p class="sub">No ${X.lname} diagnostic yet. <a href="#${X.test}">Take it</a></p>`}
  <h3 class="h">By domain</h3>
  ${domM.map(x=>`<div class="row"><span>${x.n}</span><div class="tr"><i style="width:${x.avg}%;background:${x.avg>=100?"var(--ok)":"var(--co)"}"></i></div><b>${x.m}/${x.t}</b></div><p class="note" style="margin:-2px 0 8px">${x.m} of ${x.t} skills mastered · average mastery score ${x.avg}${x.dg?` · diagnostic ${x.dg.c}/${x.dg.t}`:""}</p>`).join("")}
  <h3 class="h">Every skill</h3>
  <table class="sk stack"><thead><tr><th>Skill</th><th>Domain</th><th>Diagnostic</th><th>Mastery score</th><th>Questions</th><th>Status</th></tr></thead><tbody>
  ${P.map(x=>{const t=R?R.sk[x.s.id]:null,p=S.prac[x.s.id],sc=msc(x.s.id);return`<tr><td><a href="#skill-${x.s.id}">${x.s.name}</a></td><td>${DOM[x.s.d]}</td><td>${t?`${t[0]}/${t[1]}`:"—"}</td><td style="white-space:nowrap"><span class="mini"><i style="width:${sc}%;background:${sc>=100?"var(--ok)":"var(--co)"}"></i></span>${sc}</td><td>${p?p.n:0}</td><td>${chip(x.st)}</td></tr>`}).join("")}
  </tbody></table>`};
 V.innerHTML=`<div class="prog">${sampleBanner()}<h1>Your progress</h1>
 <div class="kpis">
 <div class="kpi"><small>Rough total</small><b>${mR&&vR?mR.est+vR.est:"—"}</b><span>${mR&&vR?`of 1600 · ${mR.lo+vR.lo}–${mR.hi+vR.hi}`:"Take both diagnostics"}</span></div>
 <div class="kpi"><small>Math diagnostic</small><b>${mR?mR.tot+"/50":"—"}</b><span>${mR?`${mR.lo}–${mR.hi} rough range`:"Not taken yet"}</span></div>
 <div class="kpi"><small>Reading and Writing diagnostic</small><b>${vR?vR.tot+"/54":"—"}</b><span>${vR?`${vR.lo}–${vR.hi} rough range`:"Not taken yet"}</span></div>
 <div class="kpi"><small>Skills mastered</small><b>${nm}/${SK.length}</b><span>${mastCount("m")} math · ${mastCount("v")} reading and writing</span></div>
 <div class="kpi"><small>Practice questions</small><b>${pn}</b><span>${pn?`${Math.round(pc/pn*100)}% correct`:"None yet"}</span></div>
 <div class="kpi"><small>Time practicing</small><b>${mins(pt).replace(" min","")}<span style="font-size:18px"> min</span></b><span>${S.attempts.length} diagnostic${S.attempts.length===1?"":"s"} taken</span></div></div>
 ${secBlock("m")}${secBlock("v")}
 <h3 class="h">Recent activity</h3>
 ${S.log.length?`<ul class="log">${S.log.slice(0,12).map(l=>`<li><time>${dstr(l.d)}</time><span>${esc(l.t)}</span></li>`).join("")}</ul>`:`<p class="sub">No activity yet.</p>`}
 ${backup()}</div>`;
}
function backup(){return`<h3 class="h">Save or move your progress</h3><p class="sub">Progress lives in this browser. Copy the code to keep a backup or to continue on another device, then paste it here there.</p>
 <div class="acts"><button type="button" data-act="copy">Copy progress code</button><button type="button" data-act="restore">Restore from code</button><button type="button" data-act="clearall" style="border-color:var(--bad);color:var(--bad)">Reset all progress</button></div>
 <textarea id="code" aria-label="Progress code" placeholder="Paste a progress code here, then choose Restore from code" style="margin-top:10px"></textarea><p class="note" id="cmsg"></p>`}

/* ---------- sample student ---------- */
function wrongPick(q){const ks=Object.keys(q.w||{});if(q.t==="spr")return ks[0]??"0";return ks.length?+ks[0]:(q.a+1)%4}
function ansWith(D,miss){const a={};D.forEach(q=>{a[q.id]=miss.includes(q.id)?wrongPick(q):(q.t==="spr"?String(q.a):q.a)});return a}
function loadSample(){
 const now=Date.now();
 const m2=["d41","d17","d34","d18","d33","d29","d50","d16","d31","d45","d44","d48","d13","d49","d26","d40"];
 const m1=m2.concat(["d43","d42","d36","d24","d22","d47","d30"]);
 const v1=["v4","v6","v8","v13","v15","v22","v25","v30","v31","v34","v37","v38","v45","v47","v50","v52","v3","v10","v11","v29","v33","v44","v46","v51"];
 S={sample:true,draft:null,vdraft:null,attempts:[{sec:"m",date:now-21*DAY,ans:ansWith(SEC.m.DIAG,m1),dur:88*60000},{sec:"v",date:now-14*DAY,ans:ansWith(SEC.v.DIAG,v1),dur:66*60000},{sec:"m",date:now-3*DAY,ans:ansWith(SEC.m.DIAG,m2),dur:79*60000}],
 prac:{trig:{score:100,n:13,c:12,streak:6,mastered:true,mAt:now-DAY,mN:13,time:13*68000},circ:{score:100,n:10,c:10,streak:10,mastered:true,mAt:now-DAY+36e5,mN:10,time:10*74000},expo:{score:63,n:9,c:7,streak:3,mastered:false,time:9*81000},data:{score:42,n:5,c:4,streak:3,mastered:false,time:5*60000},bnd:{score:100,n:12,c:11,streak:7,mastered:true,mAt:now-2*DAY,mN:12,time:12*55000},wic:{score:53,n:7,c:5,streak:4,mastered:false,time:7*70000}},
 log:[{d:now-36e5,k:"data",q:5,t:"Practiced Data: center, spread and scatterplots: 5 questions, mastery score 42"},{d:now-DAY+36e5,k:"circ",m:1,t:"Mastered Circles in 10 questions"},{d:now-DAY,k:"expo",q:9,t:"Practiced Exponential functions and models: 9 questions, mastery score 63"},{d:now-DAY-36e5,k:"trig",m:1,t:"Mastered Right triangles and trigonometry in 13 questions"},{d:now-2*DAY,k:"bnd",m:1,t:"Mastered Boundaries: punctuation between clauses and phrases in 12 questions"},{d:now-3*DAY,t:"Took the math diagnostic: 34/50"},{d:now-14*DAY,t:"Took the reading and writing diagnostic: 30/54"},{d:now-21*DAY,t:"Took the math diagnostic: 27/50"}]};
 save();
}

/* ---------- router ---------- */
const TESTS={"math-test":"m","rw-test":"v"},RESS={"math-results":"m","rw-results":"v","results":"m"};
function secOf(){const h=location.hash.slice(1);return TESTS[h]||null}
function route(){
 let h=location.hash.slice(1)||"home";
 const r=h.startsWith("skill-")||h.startsWith("practice")?"practice":(TESTS[h]||RESS[h]||h==="diagnostic")?"diagnostic":h;
 document.querySelectorAll(".nav a").forEach(a=>a.dataset.r===r?a.setAttribute("aria-current","page"):a.removeAttribute("aria-current"));
 clearInterval(timer);
 if(h==="home")home();else if(h==="diagnostic"){const m=!!S.draft,v=!!S.vdraft;if(m!==v)diag(m?"m":"v");else chooser()}
 else if(TESTS[h])diag(TESTS[h]);else if(RESS[h])results(RESS[h]);
 else if(h==="practice")practice("m");else if(h==="practice-rw")practice("v");
 else if(h.startsWith("skill-"))lesson(h.slice(6));else if(h==="progress")progress();else home();
}
function go(h){if(location.hash==="#"+h)route();else location.hash=h;window.scrollTo(0,0)}
window.addEventListener("hashchange",()=>{route();window.scrollTo(0,0)});
/* With one diagnostic in progress, #diagnostic shows it; keep the clock and buttons working there too. */
const curSec=()=>{const h=location.hash.slice(1);if(TESTS[h])return TESTS[h];if(h==="diagnostic"){const m=!!S.draft,v=!!S.vdraft;if(m!==v)return m?"m":"v"}return null};

/* ---------- events ---------- */
V.addEventListener("change",e=>{
 const t=e.target,h=location.hash.slice(1),sec=curSec(),d=sec&&draft(sec);
 if(d){const q=SEC[sec].DIAG[d.idx];
  if(t.name==="dq"){d.ans[q.id]=+t.value;save();refreshNav(sec)}
  if(t.dataset.act==="flag"){d.flag[q.id]=t.checked;save();refreshNav(sec)}}
 if(h.startsWith("skill-")&&t.name==="mq"){PS[h.slice(6)].pick=+t.value}
});
V.addEventListener("input",e=>{
 const t=e.target,h=location.hash.slice(1);if(!t.dataset.spr)return;const v=t.value.trim();const sec=curSec(),d=sec&&draft(sec);
 if(d){const q=SEC[sec].DIAG[d.idx];if(v==="")delete d.ans[q.id];else d.ans[q.id]=v;save();refreshNav(sec)}
 if(h.startsWith("skill-")&&t.dataset.spr==="mq"){PS[h.slice(6)].pick=v}
});
V.addEventListener("keydown",e=>{if(e.key==="Enter"&&e.target.dataset.spr){const h=location.hash.slice(1),sec=curSec(),d=sec&&draft(sec);if(d&&d.idx<SEC[sec].n-1){d.idx++;save();diag(sec);focusQ()}else if(h.startsWith("skill-")&&PS[h.slice(6)]&&!PS[h.slice(6)].res){e.preventDefault();submitQ(h.slice(6))}}});
document.addEventListener("keydown",e=>{const h=location.hash.slice(1);if(e.key!=="Enter"||!h.startsWith("skill-"))return;const ps=PS[h.slice(6)];if(!ps)return;
 if(ps.res&&e.target.tagName!=="BUTTON"&&e.target.tagName!=="A"){e.preventDefault();document.getElementById("nextq")?.click()}
 else if(!ps.res&&e.target.name==="mq"){e.preventDefault();submitQ(h.slice(6))}});
function refreshNav(sec){const d=draft(sec);if(!d)return;const D=SEC[sec].DIAG;V.querySelectorAll(".ng button").forEach((b,j)=>{const x=D[j];b.classList.toggle("a",d.ans[x.id]!==undefined);b.classList.toggle("f",!!d.flag[x.id])});const h=V.querySelector(".side h3");if(h)h.textContent=`Questions · ${Object.keys(d.ans).length} of ${SEC[sec].n} answered`}
function focusQ(){const el=V.querySelector(".card input");if(el&&el.type!=="checkbox")el.focus({preventScroll:true});V.querySelector(".dhead")?.scrollIntoView({block:"nearest"})}
V.addEventListener("click",e=>{
 const b=e.target.closest("button");if(!b)return;
 const a=b.dataset.act,h=location.hash.slice(1),sec=curSec(),d=sec&&draft(sec);
 if(b.dataset.go!==undefined&&d){d.idx=+b.dataset.go;confirmOpen=false;save();diag(sec);focusQ();return}
 switch(a){
  case"start":if(sec){setDraft(sec,{ans:{},flag:{},idx:0,start:Date.now()});confirmOpen=false;save();diag(sec)}break;
  case"next":d.idx++;save();diag(sec);focusQ();break;
  case"prev":d.idx--;save();diag(sec);focusQ();break;
  case"review":confirmOpen=true;diag(sec);break;
  case"cancel":confirmOpen=false;diag(sec);break;
  case"quit":if(b.dataset.sure){setDraft(sec,null);save();go("home")}else{b.dataset.sure=1;b.textContent="Tap again to discard your answers"}break;
  case"submit":{const at={sec,date:Date.now(),ans:d.ans,dur:Date.now()-d.start};S.attempts.push(at);setDraft(sec,null);confirmOpen=false;
   logIt(`Took the ${SEC[sec].lname} diagnostic: ${report(at).tot}/${SEC[sec].n}`);save();go(SEC[sec].res);break}
  case"step":PS[h.slice(6)].step++;renderEx(h.slice(6));break;
  case"allsteps":PS[h.slice(6)].step=99;renderEx(h.slice(6));break;
  case"submitq":submitQ(h.slice(6));break;
  case"nextq":{const id=h.slice(6),ps=PS[id];ps.res=null;ps.delta=0;ps.cur=null;renderMP(id);const f=V.querySelector("#mp input:not([disabled])");if(f)f.focus({preventScroll:true});document.getElementById("mp").scrollIntoView({block:"nearest"});break}
  case"cont":{const id=h.slice(6);PS[id].cont=true;PS[id].cur=null;renderMP(id);break}
  case"sample":loadSample();route();break;
  case"clearall":if(b.dataset.sure){S=blank();save();for(const k in PS)delete PS[k];go("home")}else{b.dataset.sure=1;b.textContent=S.sample?"Tap again to clear the sample":"Tap again to erase everything"}break;
  case"copy":{const code=btoa(unescape(encodeURIComponent(JSON.stringify(S))));const ta=document.getElementById("code");ta.value=code;ta.select();
   const m=document.getElementById("cmsg");try{navigator.clipboard.writeText(code).then(()=>m.textContent="Copied. Keep it somewhere safe.",()=>m.textContent="Select the code above and copy it.")}catch(err){m.textContent="Select the code above and copy it."}break}
  case"restore":{const m=document.getElementById("cmsg");try{const o=JSON.parse(decodeURIComponent(escape(atob(document.getElementById("code").value.trim()))));if(!Array.isArray(o.attempts))throw 0;S={...blank(),...o};fix();save();m.textContent="Progress restored.";route()}catch(err){m.textContent="That code couldn't be read. Check that it was copied completely."}break}
 }
});
route();
}
