// Balanced daily practice, using the studio's existing questions and exercises.
(() => {
const refs={
 llm:'https://huggingface.co/docs/transformers/main/en/index',
 ml:'https://docs.pytorch.org/tutorials/beginner/basics/intro.html',
 python:'https://docs.python.org/3/tutorial/',
 rag:'https://platform.openai.com/docs/guides/retrieval',
 system:'https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html',
 cloud:'https://docs.aws.amazon.com/sagemaker/latest/dg/',
 lead:'https://www.anthropic.com/research/building-effective-agents'
};
const repos=['openai/openai-python','huggingface/transformers','pytorch/pytorch','anthropics/anthropic-sdk-python','langchain-ai/langgraph','aws/aws-cdk'];
const key='balanced-study-v1', day=()=>new Date().toLocaleDateString();
let state={session:null,history:[],ratings:{},releases:[],checked:0,minutes:90};
state.releases=[{"repo":"openai/openai-python","tag":"v3.74.1","date":"2026-12-18T21:48:54Z"},{"repo":"huggingface/transformers","tag":"v5.27.1","date":"2026-12-11T15:38:15Z"},{"repo":"pytorch/pytorch","tag":"v2.16.0","date":"2026-12-17T17:10:21Z"},{"repo":"anthropics/anthropic-sdk-python","tag":"v2.23.0","date":"2026-12-18T18:43:12Z"},{"repo":"langchain-ai/langgraph","tag":"1.3.5","date":"2026-12-18T16:12:26Z"},{"repo":"aws/aws-cdk","tag":"v2.279.0","date":"2026-12-11T16:33:07Z"}];
try{Object.assign(state,JSON.parse(localStorage.getItem(key)||'{}'))}catch{}
const save=()=>{try{localStorage.setItem(key,JSON.stringify(state))}catch{message('Storage unavailable. Progress may be lost.')}};
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const dlg=document.createElement('dialog');
dlg.style.cssText='width:min(720px,94vw);max-height:90vh;overflow:auto;border:1px solid #94a3b8;border-radius:16px;padding:20px;background:white;color:#172938;box-sizing:border-box;font:15px/1.5 system-ui';
document.body.append(dlg);
const launch=document.createElement('button');
launch.textContent='Daily study plan';
launch.style.cssText='position:fixed;bottom:68px;right:16px;z-index:20;background:#173b59;color:white;border:0;border-radius:24px;padding:12px 18px;font:600 15px system-ui;box-shadow:0 2px 10px #0003;cursor:pointer';
document.body.append(launch);
const btn=(a,t,extra='')=>'<button type="button" data-study="'+a+'" '+extra+' style="margin:4px;padding:9px 12px;border:1px solid #94a3b8;border-radius:8px;background:#e5f3ef;color:#173b36;cursor:pointer">'+esc(t)+'</button>';
const link=(u,t)=>'<a target="_blank" rel="noopener noreferrer" href="'+esc(u)+'">'+esc(t)+'</a>';
const msg=t=>{let p=dlg.querySelector('#study-msg');if(p)p.textContent=t};
let view='session',checking=false,status='';
function candidates(ids,kind){
 return ids.flatMap(id=>{
  let t=TOPICS.find(t=>t.id===id);
  return kind==='foundation'?t.questions.map((q,i)=>({id:id+'-q'+i,kind,topic:id,i})):[{id:id+'-design',kind,topic:id}];
 }).sort((a,b)=>{
  const rank=c=>{let r=state.ratings[c.id];return r?.weak?0:!r?1:2};
  return rank(a)-rank(b)||(state.ratings[a.id]?.last||0)-(state.ratings[b.id]?.last||0);
 });
}
function start(){
 let cards=[...candidates(['python','ml','llm','rag'],'foundation').slice(0,7),...candidates(['system','cloud','lead'],'production').slice(0,2)];
 let release=state.releases.length?state.releases[state.history.length%state.releases.length]:null;
 cards.push({id:'emerging-'+(release?release.repo+'-'+release.tag:'agents'),kind:'emerging',release});
 state.session={date:day(),cards,index:0,attempts:{},notes:{},revealed:{},warm:{},done:false};save();
}
function render(){
 let s=state.session,h='<h2 style="margin:0">Daily study plan</h2><p>70% foundations · 20% production & architecture · 10% emerging</p>'+
 btn('close','Close')+btn('session','Session')+btn('review','Weak areas')+btn('sources','Sources')+'<p id="study-msg" role="status">'+esc(status)+'</p>';
 if(view==='sources'){
  h+='<h3>Official references</h3>'+Object.entries(refs).map(([k,u])=>'<p>'+link(u,k)+'</p>').join('')+
  '<h4>Release publishers</h4>'+repos.map(r=>'<p>'+link('https://github.com/'+r+'/releases',r)+'</p>').join('')+btn('refresh','Refresh releases');
 }else if(view==='review'){
  let weak=Object.entries(state.ratings).filter(([,r])=>r.weak);
  h+='<h3>Weak areas</h3>'+(weak.length?weak.map(([id])=>'<p>'+esc(id)+' '+btn('resolve','Mark understood','data-id="'+esc(id)+'"')+'</p>').join(''):'<p>No flagged areas yet.</p>');
 }else if(!s||s.done){
  h+='<h3>'+(s?'Session complete':'Start today’s session')+'</h3><p>Seven foundation checks, two production scenarios and one emerging technology review.</p>'+
  '<label>Daily time <select id="study-minutes">'+[60,90,120].map(n=>'<option '+(n===state.minutes?'selected':'')+'>'+n+'</option>').join('')+'</select></label>'+btn('start',s?'Start another session':'Start session');
 }else{
  let i=s.index,c=s.cards[i],t=c.topic?TOPICS.find(t=>t.id===c.topic):null;
  let label=c.kind==='foundation'?'Foundation':c.kind==='production'?'Production & architecture':'Emerging technology';
  h+='<p><b>'+esc(label)+'</b> · Activity '+(i+1)+' of 10</p><progress value="'+i+'" max="10" style="width:100%"></progress>'+
  '<p>Time guide '+Math.round(state.minutes*.7)+' min foundations · '+Math.round(state.minutes*.2)+' min production · '+Math.round(state.minutes*.1)+' min emerging</p>';
  let question,answer,task,solution;
  if(c.kind==='foundation'){
   let q=t.questions[c.i];question=q[0];answer=q[3];task=t.code.prompt;solution=t.code.solution+'\n'+t.code.explain;
   h+='<h3>'+esc(t.name)+'</h3><p>'+esc(t.analogy)+'</p><p>'+link(refs[t.id],'Official reference')+'</p><h4>Warm-up</h4>'+
   q[1].map((v,n)=>btn('warm',v,'data-choice="'+n+'"')).join('')+
   (s.warm[i]!==undefined?'<p>'+(s.warm[i]===q[2]?'Correct':'Try again')+'</p>':'');
  }else if(c.kind==='production'){
   question=t.interview;answer=t.answer;task='Sketch a design or test for this scenario. Include one failure mode and a trade-off.';solution=t.answer;
   h+='<h3>'+esc(t.name)+'</h3><p>'+esc(t.summary)+'</p><p>'+link(refs[t.id],'Official reference')+'</p>';
  }else{
   let r=c.release;question=r?'What changed in this release and how would you validate an upgrade?':'When should you prefer a fixed AI workflow?';
   answer=r?'Identify a change in the linked notes, check compatibility and test representative workloads before rollout. Keep a rollback path.':'Prefer fixed steps when the process is predictable. Use bounded agents for variable decisions and review consequential actions.';
   task='Write a short adoption plan with a test, a risk and a rollback step.';solution=answer;
   h+='<h3>'+esc(r?r.repo+' · '+r.tag:'Agent workflows')+'</h3><p>'+(r?'Official release dated '+esc(r.date.slice(0,10)):'Review agent workflow design.')+'</p><p>'+link(r?'https://github.com/'+r.repo+'/releases/tag/'+encodeURIComponent(r.tag):'https://www.anthropic.com/research/building-effective-agents','Read official source')+'</p>';
  }
  h+='<h4>Interview question</h4><p>'+esc(question)+'</p><textarea id="study-attempt" placeholder="Write your attempt" style="width:100%;box-sizing:border-box;min-height:70px">'+esc(s.attempts[i])+'</textarea>';
  if(!s.revealed[i])h+=btn('hint','Hint')+btn('reveal','Reveal answer')+(s.hint===i?'<p>Explain the mechanism, give an example and mention a trade-off.</p>':'');
  else h+='<h4>Worked answer</h4><p>'+esc(answer)+'</p><h4>Practical exercise</h4><p>'+esc(task)+'</p><textarea id="study-notes" placeholder="Code or design notes" style="width:100%;box-sizing:border-box;min-height:70px">'+esc(s.notes[i])+'</textarea><details><summary>Worked approach</summary><pre style="white-space:pre-wrap">'+esc(solution)+'</pre></details>'+btn('ok','Understood')+btn('weak','Needs review');
 }
 dlg.innerHTML=h;
}
async function refresh(){
 if(checking)return;checking=true;status='Checking official releases…';render();let results=[];
 await Promise.all(repos.map(async repo=>{
  let ctl=new AbortController(),timer=setTimeout(()=>ctl.abort(),10000);
  try{let r=await fetch('https://api.github.com/repos/'+repo+'/releases/latest',{signal:ctl.signal,credentials:'omit'});
  if(!r.ok)return;let j=await r.json();if(typeof j.tag_name==='string'&&j.published_at&&!j.draft&&!j.prerelease)results.push({repo,tag:j.tag_name,date:j.published_at});
  }catch{}finally{clearTimeout(timer)}
 }));
 let m=new Map(state.releases.map(r=>[r.repo,r]));results.forEach(r=>m.set(r.repo,r));
 state.releases=repos.map(r=>m.get(r)).filter(Boolean);if(results.length)state.checked=Date.now();save();
 status=results.length?'Checked '+results.length+' of '+repos.length+' official repositories.':'Release check unavailable. Using saved references.';
 checking=false;if(view==='sources')render();else msg(status);
}
launch.onclick=()=>{render();dlg.showModal();if(!state.checked||Date.now()-state.checked>86400000)refresh()};
dlg.addEventListener('change',e=>{if(e.target.id==='study-minutes'){state.minutes=Number(e.target.value);save()}});
dlg.addEventListener('input',e=>{let s=state.session;if(!s)return;if(e.target.id==='study-attempt')s.attempts[s.index]=e.target.value;if(e.target.id==='study-notes')s.notes[s.index]=e.target.value;save()});
dlg.addEventListener('click',e=>{
 let b=e.target.closest('[data-study]');if(!b)return;let a=b.dataset.study,s=state.session,c=s?.cards[s.index],i=s?.index;
 if(a==='close'){dlg.close();return}
 if(['session','review','sources'].includes(a)){view=a;render();return}
 if(a==='refresh'){refresh();return}
 if(a==='resolve'&&state.ratings[b.dataset.id]){state.ratings[b.dataset.id].weak=false;save();render();return}
 if(a==='start'){if(!s||s.done){start();view='session';render()}return}
 if(!c)return;
 if(a==='warm'){s.warm[i]=Number(b.dataset.choice);save();render();return}
 if(a==='hint'){s.hint=i;save();render();return}
 if(a==='reveal'){if(!String(s.attempts[i]||'').trim()){msg('Write a short attempt first.');return}s.revealed[i]=true;save();render();return}
 if((a==='ok'||a==='weak')&&s.revealed[i]){
  if(!String(s.notes[i]||'').trim()){msg('Add a brief practical approach or test first.');return}
  state.ratings[c.id]={weak:a==='weak',last:Date.now()};s.index++;
  if(s.index===s.cards.length){s.done=true;state.history.push({date:s.date,ids:s.cards.map(x=>x.id)});state.history=state.history.slice(-200)}
  save();render();
 }
});
})();
