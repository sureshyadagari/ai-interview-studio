const paths={
 spark:'<path d="M12 2l2.1 7.9L22 12l-7.9 2.1L12 22l-2.1-7.9L2 12l7.9-2.1z"/>',
 home:'<path d="M3 10l9-7 9 7v10H6V10"/><path d="M9 20v-7h6v7"/>',
 play:'<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M10 8l6 4-6 4z"/>',
 layers:'<path d="M12 3L2 8l10 5 10-5-10-5zM2 12l10 5 10-5M2 16l10 5 10-5"/>',
 chart:'<path d="M4 20h16M7 16v-5M12 16V5M17 16V8"/>',
 review:'<path d="M4 11a8 8 0 1 1 2 7M4 4v7h7"/><path d="M12 8v5l3 2"/>',
 settings:'<path d="M4 7h16M4 17h16"/><circle cx="9" cy="7" r="3" fill="currentColor"/><circle cx="15" cy="17" r="3" fill="currentColor"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 book:'<path d="M12 6c-3-3-7-3-10-2v14c4-1 7 0 10 3 3-3 6-4 10-3V4c-3-1-7-1-10 2zM12 6v15"/>',
 code:'<path d="M8 6l-6 6 6 6M16 6l6 6-6 6M14 3l-4 18"/>',
 network:'<rect x="9" y="2" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="16" y="16" width="6" height="6" rx="1"/><path d="M12 8v4H5v4M12 12h7v4"/>',
 cloud:'<path d="M7 19a5 5 0 1 1 0-10 7 7 0 0 1 13 3 4 4 0 0 1-1 7z"/>',
 people:'<circle cx="9" cy="8" r="4"/><path d="M2 21v-2a7 7 0 0 1 14 0v2M17 5a4 4 0 0 1 0 8M18 15a6 6 0 0 1 4 6"/>',
 search:'<circle cx="10" cy="10" r="7"/><path d="M15 15l6 6"/>',
 list:'<rect x="4" y="3" width="16" height="18" rx="3"/><path d="M8 8h8M8 12h8M8 16h5"/>',
 check:'<path d="M4 12l5 5L20 6"/>',
 chev:'<path d="M9 5l7 7-7 7"/>',
 target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>'
};
function ico(id,cls='ico'){return '<svg aria-hidden="true" class="'+cls+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+(paths[id]||paths.spark)+'</svg>'}
function art(){
 let grid='',lines='',dots='',rings=''; const cx=193,cy=136,r=91;
 for(let x=0;x<400;x+=22) grid+='<path d="M'+x+' 0v280"/>';
 for(let y=0;y<280;y+=22) grid+='<path d="M0 '+y+'h400"/>';
 const points=[];
 for(let j=1;j<9;j++){let lat=-Math.PI/2+j*Math.PI/9;for(let i=0;i<14;i++){let lon=i*2*Math.PI/14+(j%2)*.12;let x=Math.cos(lat)*Math.cos(lon), y=Math.sin(lat), z=Math.cos(lat)*Math.sin(lon);let a=.32;let xx=x*Math.cos(a)-y*Math.sin(a), yy=x*Math.sin(a)+y*Math.cos(a);points.push([cx+r*xx,cy+r*yy,z]);}}
 for(let i=0;i<points.length;i++){let p=points[i];for(let k=i+1;k<points.length;k++){let q=points[k],d=Math.hypot(p[0]-q[0],p[1]-q[1]);if(d<33&&d>9&&p[2]>-.15&&q[2]>-.15)lines+='<path d="M'+p[0].toFixed(1)+' '+p[1].toFixed(1)+'L'+q[0].toFixed(1)+' '+q[1].toFixed(1)+'"/>';}if(p[2]>-.15&&i%2===0)dots+='<circle cx="'+p[0].toFixed(1)+'" cy="'+p[1].toFixed(1)+'" r="'+(i%5===0?2.8:1.7)+'"/>';}
 for(let rr of [104,117,130])rings+='<circle cx="'+cx+'" cy="'+cy+'" r="'+rr+'"/>';
 return '<svg class="hero-art" aria-hidden="true" viewBox="0 0 390 280" preserveAspectRatio="xMidYMid slice"><defs><radialGradient id="glow"><stop stop-color="#64d5a4" stop-opacity=".22"/><stop offset="1" stop-color="#64d5a4" stop-opacity="0"/></radialGradient><linearGradient id="fade"><stop stop-color="white" stop-opacity="0"/><stop offset=".45" stop-color="white" stop-opacity=".8"/><stop offset="1" stop-color="white" stop-opacity=".4"/></linearGradient><mask id="gridmask"><rect width="390" height="280" fill="url(#fade)"/></mask></defs><circle cx="193" cy="136" r="136" fill="url(#glow)"/><g stroke="#73baa8" stroke-width=".6" opacity=".25" mask="url(#gridmask)">'+grid+'</g><g fill="none" stroke="#86d7bc" stroke-width=".8" opacity=".28">'+rings+'</g><g transform="rotate(-24 193 136)" fill="none" stroke="#98e3c0" opacity=".5"><ellipse cx="193" cy="136" rx="133" ry="39"/><ellipse cx="193" cy="136" rx="117" ry="57"/></g><g stroke="#8de4b7" stroke-width=".85" fill="none" opacity=".74">'+lines+'</g><g fill="#b1f4cb">'+dots+'<circle cx="83" cy="185" r="3"/><circle cx="304" cy="87" r="3"/><circle cx="197" cy="19" r="2.5"/></g><g stroke="#a8ebca" opacity=".7"><path d="M323 41v12m-6-6h12M55 101v8m-4-4h8"/></g></svg>';
}
const KEY='ai-interview-studio-offline-v1';
const defaults={settings:{level:'Foundational',minutes:90},sessions:[],active:null};
let state;try{state=JSON.parse(localStorage.getItem(KEY))||structuredClone(defaults)}catch{state=structuredClone(defaults)}
if(!state.settings||!Array.isArray(state.sessions))state=structuredClone(defaults);
function save(){try{localStorage.setItem(KEY,JSON.stringify(state))}catch{storageWarning=true}}
let storageWarning=false;
function day(){return new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Kolkata',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date())}
function dateLabel(){return new Intl.DateTimeFormat('en-IN',{timeZone:'Asia/Kolkata',weekday:'short',day:'numeric',month:'short'}).format(new Date())}
function topic(id){return TOPICS.find(t=>t.id===id)||TOPICS[0]}
function active(){return state.sessions.find(s=>s.id===state.active)}
function done(s){return !!s&&Object.keys(s.answers).length===3&&s.learned&&s.codeAttempt&&s.interviewAttempt}
function newSession(t){
 let last=state.sessions.filter(done).at(-1);
 if(state.settings.adaptive&&last&&last.id!==state.lastAdaptiveFrom){
  let levels=['Foundational','Intermediate','Advanced'];
  if(Object.values(last.answers).every(a=>a.correct))state.settings.level=levels[Math.min(2,levels.indexOf(state.settings.level)+1)];
  state.lastAdaptiveFrom=last.id;
 }
 let s={id:Date.now().toString(36)+Math.random().toString(36).slice(2,7),date:day(),topic:t.id,variant:state.sessions.filter(x=>x.topic===t.id).length%2,level:state.settings.level,minutes:state.settings.minutes,answers:{},learned:false,codeAttempt:false,interviewAttempt:false,code:t.code.starter,reflection:'',hints:{},revealed:{},checked:false};state.sessions.push(s);state.active=s.id;save();return s}
function ensure(){let s=active();if(s&&!done(s))return s;if(s&&s.date===day())return s;let next=s?TOPICS[(TOPICS.findIndex(t=>t.id===s.topic)+1)%TOPICS.length]:TOPICS[0];return newSession(next)}
function countSteps(s){return [Object.keys(s.answers).length===3,s.learned,s.codeAttempt,s.interviewAttempt].filter(Boolean).length}
const navItems=[['today','Today','home'],['practice','Practice session','play'],['library','Topic library','layers'],['progress','Progress','chart'],['review','Weak-area review','review'],['settings','Settings','settings']];
const stages=[['Warm-up questions','Check your understanding','list'],['Concept lesson','Build the mental model','book'],['Coding exercise','Practice with Python','code'],['Architect interview','Explain your decisions','people']];
let page='today',stage=0,question=0,filter='All',message='';
function esc(v){return String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function times(s){let m=s.minutes||90;return m===60?[10,15,25,10]:m===120?[15,25,45,35]:[10,20,35,25]}
function shell(){
 let name=navItems.find(n=>n[0]===page)[1];
 document.getElementById('app').innerHTML='<div class="shell"><aside class="sidebar"><div class="brand"><div class="brandmark">'+ico('spark')+'</div><div><div class="brandname">AI Interview Studio</div><div class="brandsub">Practice workspace</div></div></div><div class="navlabel">Workspace</div><nav class="nav" aria-label="Main navigation">'+navItems.map(([id,label,icon])=>'<button data-nav="'+id+'" class="'+(page===id?'active':'')+'" '+(page===id?'aria-current="page"':'')+'>'+ico(icon)+label+'</button>').join('')+'</nav><div class="sidebottom">'+ico('target')+'<p><strong>Career focus</strong></p><p>AI Architect · Technical Manager</p><p>16+ years in engineering</p></div></aside><main class="main"><header class="topbar"><div class="crumb">Workspace <span>/</span> <b>'+name+'</b></div><div class="topright"><span class="date">'+dateLabel()+'</span><span class="avatar" aria-label="Practice workspace">AI</span></div></header>'+(message?'<div class="feedback" role="status">'+esc(message)+'</div>':'')+({today,practice,library,progress,review,settings}[page])()+(storageWarning?'<p class="notice danger">Browser storage is unavailable. Progress will last only until this page closes.</p>':'')+'</main></div>';
}
function heading(kicker,title,desc){return '<div class="pageheading"><div class="eyebrow">'+kicker+'</div><h1>'+title+'</h1><p>'+desc+'</p></div>'}
function today(){
 let s=ensure(),t=topic(s.topic),n=countSteps(s),completed=state.sessions.filter(done).length;
 let focus=[...new Set(state.sessions.flatMap(x=>Object.entries(x.answers).filter(([,a])=>!a.correct).map(()=>x.topic)).concat(['llm','python','system']))].slice(0,3);
 return heading('Daily practice','Your interview workspace','A focused session for your transition into AI and architecture leadership.')+
 '<section class="hero">'+art()+'<div class="hero-content"><div class="hero-tag"><i></i> '+(done(s)?'Session completed':'Today’s session')+'</div><h2>'+esc(t.name)+'</h2><p>'+esc(t.summary)+'</p><div class="hero-actions"><button class="primary" data-action="start">'+ico(done(s)?'check':'play')+(done(s)?'Review session':n?'Resume session':'Start session')+'</button><span class="duration">'+ico('clock')+' '+s.minutes+' min · '+s.level+'</span></div></div></section>'+
 '<div class="section-grid"><section class="panel"><div class="panel-head"><div><h2>Session roadmap</h2><p>Four steps in today’s practice</p></div><span class="pill">'+n+' / 4 done</span></div><div class="steps">'+stages.map(([title,desc,icon],i)=>'<button class="step" data-stage="'+i+'"><span class="step-icon">'+ico(icon)+'</span><span class="steptext"><strong>'+title+'</strong><small>'+desc+'</small></span><span class="step-time">'+times(s)[i]+' min</span>'+ico('chev','chev')+'</button>').join('')+'</div></section>'+
 '<div class="stack"><section class="panel"><div class="panel-head"><div><h2>Session progress</h2><p>Today’s roadmap</p></div></div><div class="progress-body"><div class="progress-line"><span class="big-number">'+n*25+'%</span></div><div class="track"><i style="width:'+n*25+'%"></i></div><div class="progress-line"><span>'+n+' of 4 steps completed</span></div><button class="linkbtn" data-nav="progress">View progress</button></div></section>'+
 '<section class="panel"><div class="panel-head"><div><h2>Focus areas</h2><p>'+(state.sessions.some(x=>Object.values(x.answers).some(a=>!a.correct))?'Based on answers and core goals':'Recommended starting points')+'</p></div></div><div class="focus-body">'+focus.map(id=>{let a=topic(id);return '<div class="focusrow"><span class="topic-icon">'+ico(a.icon)+'</span><span>'+esc(a.name)+'<small>'+esc(a.area)+'</small></span><button data-topicview="'+id+'" aria-label="View '+esc(a.name)+'">'+ico('chev','chev')+'</button></div>'}).join('')+'</div></section></div></div>'+(done(s)?'<div class="toolbar"><button class="primary" data-action="next">Start next session</button></div>':'');
}
function practice(){
 let s=ensure(),t=topicFor(s);
 let html=heading('Guided practice',t.name,s.level+' · '+s.minutes+' minutes · '+t.area);
 html+='<div class="session-tabs">'+stages.map(([name],i)=>'<button class="'+(stage===i?'active':'')+'" data-stage="'+i+'">'+(i+1)+'. '+name+'</button>').join('')+'</div><section class="panel content-panel">';
 if(stage===0){
  let qs=questionsFor(t,s.level);
  html+='<div class="eyebrow">Warm-up</div><h2>Multiple-choice questions</h2><p>Choose an answer to see the explanation.</p>';
  qs.forEach(([q,opts,correct,why],i)=>{let a=s.answers[i];html+='<div class="question"><div class="muted-label">Question '+(i+1)+' of '+qs.length+'</div><h3>'+esc(q)+'</h3>'+opts.map((o,j)=>'<button class="option '+(a?(j===correct?'correct':j===a.choice?'wrong':''):'')+'" data-answer="'+i+','+j+'" '+(a?'disabled':'')+'>'+String.fromCharCode(65+j)+'. '+esc(o)+'</button>').join('')+(a?'<div class="feedback '+(a.correct?'':'bad')+'"><b>'+(a.correct?'Correct':'Review this answer')+'</b> · '+esc(why)+'</div>':'')+'</div>'});
  if(Object.keys(s.answers).length===3)html+='<button class="primary" data-stage="1">Continue to lesson</button>';
 }
 if(stage===1){
 html+='<div class="eyebrow">Concept lesson</div><h2>Understand the idea</h2><p>'+esc(t.analogy)+'</p><div class="muted-label">How it works</div><p>'+esc(t.detail)+'</p><div class="muted-label">Connect to your experience</div><p>'+esc(PRACTICE_NOTES[t.id])+'</p><div class="muted-label">Practice task</div><p>Explain the concept aloud in two minutes. Sketch your example, then identify one limitation and how you would test it.</p><div class="toolbar"><button class="primary" data-action="learn">Mark lesson complete</button></div>';
 }
 if(stage===2){
 html+='<div class="eyebrow">Python exercise</div><h2>'+esc(t.code.title)+'</h2><p>'+esc(t.code.prompt)+'</p><div class="muted-label">Expected results</div><pre class="codebox">'+esc(t.code.tests)+'</pre><label class="muted-label" for="editor">Your Python attempt</label><textarea id="editor" class="editor" spellcheck="false">'+esc(s.code)+'</textarea><div class="toolbar"><button class="secondary" data-hint="code">Show hint</button><button class="primary" data-action="code-attempt">Save attempt</button></div>';
 if(s.hints.code)html+='<div class="feedback">'+esc(t.code.hint)+'</div>';
 if(s.codeAttempt)html+='<div class="toolbar"><button class="secondary" data-reveal="code">'+(s.revealed.code?'Hide solution':'Show worked solution')+'</button></div>';
 if(s.revealed.code&&s.codeAttempt)html+='<div class="muted-label">Worked solution</div><pre class="codebox">'+esc(t.code.solution)+'</pre><p>'+esc(t.code.explain)+'</p><p class="notice">Compare your attempt with the solution and expected results. Copy the tests below into your Python environment to verify your code.</p><pre class="codebox">'+esc(testsFor(s))+'</pre><button class="secondary" data-action="copy-tests">Copy tests</button><div class="toolbar"><button class="secondary" data-action="code-check">'+(s.checked?'Marked as understood':'Mark as understood')+'</button></div>';
 if(s.codeAttempt)html+='<button class="primary" data-stage="3">Continue to interview</button>';
 }
 if(stage===3){
 let extra={Foundational:'Start with the problem, your approach and one trade-off.',Intermediate:'Include failure modes, evaluation and operational trade-offs.',Advanced:'Discuss scale, security, cost, SLOs and alternatives under changing constraints.'}[s.level];
 html+='<div class="eyebrow">Architect interview</div><h2>Practice your answer</h2><p><b>'+esc(t.interview)+'</b></p><p>'+esc(extra)+'</p><label class="muted-label" for="reflection">Your response or speaking notes</label><textarea class="editor" id="reflection">'+esc(s.reflection)+'</textarea><div class="toolbar"><button class="primary" data-action="interview-attempt">Save attempt</button></div>';
 if(s.interviewAttempt)html+='<button class="secondary" data-reveal="interview">'+(s.revealed.interview?'Hide sample answer':'Show sample answer')+'</button>';
 if(s.revealed.interview&&s.interviewAttempt)html+='<div class="feedback">'+esc(t.answer)+'</div>';
 if(done(s))html+='<div class="toolbar"><button class="primary" data-action="finish">Finish session</button></div>';
 }
 if(done(s)&&stage!==3)html+='<div class="toolbar"><button class="secondary" data-action="finish">Return to today</button></div>';
 return html+'</section>';
}
let selected=null;
function library(){
 if(selected){let t=topic(selected);return heading('Topic library',esc(t.name),esc(t.area))+'<section class="panel content-panel"><div class="topic-icon">'+ico(t.icon)+'</div><h2 style="margin-top:12px">What you will practice</h2><p>'+esc(t.summary)+'</p><p>'+esc(t.analogy)+'</p><div class="toolbar"><button class="primary" data-launch="'+t.id+'">Practice this topic</button><button class="secondary" data-action="back-library">All topics</button></div></section>'}
 let areas=['All','AI / ML','Generative AI','Python','Architecture','Cloud','Leadership'];
 return heading('Learning paths','Topic library','Choose a subject for your next structured session.')+'<div class="chips">'+areas.map(a=>'<button class="chip '+(a===filter?'active':'')+'" data-filter="'+esc(a)+'">'+esc(a)+'</button>').join('')+'</div><div class="topic-grid">'+TOPICS.filter(t=>filter==='All'||t.area===filter).map(t=>'<section class="panel topic-card"><div class="topic-icon">'+ico(t.icon)+'</div><span class="eyebrow">'+esc(t.area)+'</span><h3>'+esc(t.name)+'</h3><p>'+esc(t.summary)+'</p><button class="secondary" data-topicview="'+t.id+'">Explore topic</button></section>').join('')+'</div>';
}
function progress(){
 let completed=state.sessions.filter(done), answers=state.sessions.flatMap(s=>Object.values(s.answers)),right=answers.filter(a=>a.correct).length;
 let metrics=[[completed.length,'Sessions completed'],[answers.length?Math.round(100*right/answers.length)+'%':'—','Warm-up accuracy'],[new Set(completed.map(s=>s.date)).size,'Days completed']];
 return heading('Practice analytics','Progress','Track your sessions and topic-level results on this browser.')+'<div class="metric-grid">'+metrics.map(([v,l])=>'<div class="panel metric"><strong>'+v+'</strong><span>'+l+'</span></div>').join('')+'</div><section class="panel content-panel"><h2>Results by topic</h2>'+TOPICS.map(t=>{let a=state.sessions.filter(s=>s.topic===t.id).flatMap(s=>Object.values(s.answers)),c=a.filter(x=>x.correct).length;return '<div class="table-row"><span>'+esc(t.name)+'</span><span class="pill">'+(a.length?c+' / '+a.length+' correct':'Not started')+'</span></div>'}).join('')+'</section><section class="panel content-panel"><h2>Session history</h2>'+(state.sessions.some(s=>countSteps(s)||Object.keys(s.answers).length)?state.sessions.filter(s=>countSteps(s)||Object.keys(s.answers).length).slice().reverse().map(s=>'<div class="table-row"><span><b>'+esc(topic(s.topic).name)+'</b><br><small>'+esc(s.date)+' · '+esc(s.level)+'</small></span><button class="linkbtn" data-resume="'+s.id+'">'+(done(s)?'Review':'Resume')+'</button></div>').join(''):'<div class="empty">Your session history will appear here after you start practicing.</div>')+'</section>';
}
function weakItems(){
 let map=new Map();
 for(let s of state.sessions){let t=topic(s.topic), qs=questionsFor(t,s.level);for(let [i,a] of Object.entries(s.answers)){if(!a.correct){let q=qs[+i];if(q&&!map.has(t.id+q[0]))map.set(t.id+q[0],{t,q,key:t.id+q[0]})}}}
 return [...map.values()];
}
function review(){
 let items=weakItems();
 return heading('Targeted practice','Weak-area review','Revisit missed questions and explain the reasoning in your own words.')+(items.length?items.map(({t,q,key},i)=>{let resolved=state.reviewed?.[key], choice=reviewChoices[i];return '<section class="panel content-panel"><div class="eyebrow">'+esc(t.name)+'</div><h2>'+esc(q[0])+'</h2>'+q[1].map((o,j)=>'<button class="option '+(choice!==undefined?(j===q[2]?'correct':j===choice?'wrong':''):'')+'" data-review="'+i+','+j+'" '+(choice!==undefined?'disabled':'')+'>'+String.fromCharCode(65+j)+'. '+esc(o)+'</button>').join('')+(choice!==undefined?'<div class="feedback">'+esc(q[3])+'</div>':'')+(resolved?'<p class="notice">Reviewed successfully</p>':'')+'</section>'}).join(''):'<section class="panel content-panel"><h2>No missed questions yet</h2><p class="empty">Questions you miss in a warm-up will appear here for review.</p><button class="primary" data-nav="today">Go to today</button></section>');
}
let reviewChoices={};
function settings(){
 let v=state.settings;
 return heading('Preferences','Practice settings','Adjust the pace and difficulty of future sessions.')+'<section class="panel content-panel"><h2>Session preferences</h2><div class="field"><label for="level">Difficulty for new sessions</label><select id="level">'+['Foundational','Intermediate','Advanced'].map(l=>'<option '+(v.level===l?'selected':'')+'>'+l+'</option>').join('')+'</select></div><div class="field"><label for="minutes">Daily practice time</label><select id="minutes">'+[60,90,120].map(m=>'<option value="'+m+'" '+(v.minutes===m?'selected':'')+'>'+m+' minutes</option>').join('')+'</select></div><div class="field"><label><input type="checkbox" id="adaptive" '+(v.adaptive?'checked':'')+'> Suggest a higher difficulty after strong results</label></div><p class="notice">Changes apply to new sessions. Existing attempts and their difficulty remain available in your history.</p><button class="primary" data-action="save-settings">Save preferences</button></section><section class="panel content-panel"><h2>Learning profile</h2><p>16+ years in C/C++, Python, Linux, AWS and distributed systems. Career goals include AI architecture and technical management.</p><p class="notice">Progress is stored locally in this browser. Clearing browser data removes it.</p></section>'+transferPanel();
}
function go(p){page=p;message='';if(p==='library')selected=null;if(p==='review')reviewChoices={};shell();window.scrollTo(0,0)}
function openStage(i){stage=i;page='practice';message='';shell();window.scrollTo(0,0)}
function launch(id){
 let current=active();
 if(current&&!done(current)&&current.topic===id){openStage(0);return}
 if(current&&!done(current)&&countSteps(current)+Object.keys(current.answers).length>0){
  if(!confirm('Switch topics? Your current session will be saved in Progress so you can resume it later.'))return;
 }
 newSession(topic(id));openStage(0);
}
document.addEventListener('click',e=>{
 let b=e.target.closest('button');if(!b||b.disabled)return;
 const d=b.dataset,s=active();
 if(d.nav){go(d.nav);return}
 if(d.transfer){handleTransfer(d.transfer);return}
 if(d.topicview){selected=d.topicview;page='library';message='';shell();window.scrollTo(0,0);return}
 if(d.filter){filter=d.filter;selected=null;shell();return}
 if(d.launch){launch(d.launch);return}
 if(d.resume){state.active=d.resume;save();openStage(0);return}
 if(d.stage!==undefined){openStage(+d.stage);return}
 if(d.answer!==undefined&&s){let [i,j]=d.answer.split(',').map(Number),q=questionsFor(topic(s.topic),s.level)[i];if(!s.answers[i]){s.answers[i]={choice:j,correct:j===q[2]};save();shell()}return}
 if(d.hint&&s){s.hints[d.hint]=!s.hints[d.hint];save();shell();return}
 if(d.reveal&&s){s.revealed[d.reveal]=!s.revealed[d.reveal];save();shell();return}
 if(d.review!==undefined){let [i,j]=d.review.split(',').map(Number),item=weakItems()[i];reviewChoices[i]=j;if(j===item.q[2]){state.reviewed=state.reviewed||{};state.reviewed[item.key]=true;save()}shell();return}
 switch(d.action){
 case 'start':ensure();openStage(0);return;
 case 'learn':s.learned=true;save();openStage(2);return;
 case 'code-attempt':
  if(!s.code.trim()||s.code.trim()===topicFor(s).code.starter.trim()){message='Write an attempt before viewing the solution.';shell();return}
  s.codeAttempt=true;save();message='Attempt saved. You can now compare the worked solution.';shell();return;
 case 'code-check':s.checked=!s.checked;save();shell();return;
 case 'interview-attempt':
  if(!s.reflection.trim()){message='Add a few notes before viewing the sample answer.';shell();return}
  s.interviewAttempt=true;save();message='Interview attempt saved.';shell();return;
 case 'finish':go('today');return;
 case 'next':
  if(!done(s))return;
  newSession(TOPICS[(TOPICS.findIndex(t=>t.id===s.topic)+1)%TOPICS.length]);openStage(0);return;
 case 'copy-tests':
  if(navigator.clipboard)navigator.clipboard.writeText(testsFor(s)).then(()=>{message='Tests copied.';shell()}).catch(()=>{message='Select and copy the tests shown below the solution.';shell()});
  else{message='Select and copy the tests shown below the solution.';shell()}return;
 case 'back-library':selected=null;shell();return;
 case 'save-settings':
  state.settings={level:document.getElementById('level').value,minutes:+document.getElementById('minutes').value,adaptive:document.getElementById('adaptive').checked};save();message='Preferences saved for new sessions.';shell();return;
 }
});
document.addEventListener('input',e=>{
 let s=active();if(!s)return;
 if(e.target.id==='editor'){s.code=e.target.value;s.codeAttempt=false;s.checked=false;s.revealed.code=false;save()}
 if(e.target.id==='reflection'){s.reflection=e.target.value;s.interviewAttempt=false;s.revealed.interview=false;save()}
});
document.addEventListener('keydown',e=>{
 if(e.target.id==='editor'&&e.key==='Tab'){e.preventDefault();let el=e.target,a=el.selectionStart,b=el.selectionEnd;el.setRangeText('    ',a,b,'end');el.dispatchEvent(new Event('input',{bubbles:true}))}
});
initializePortable();
shell();
