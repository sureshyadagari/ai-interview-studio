(() => {
const topics = [
['Python functions','python','function'],['Python collections','python','dictionary'],
['Python iterators','python','generator'],['ML evaluation','machine-learning','evaluation'],
['Model training','scikit-learn',''],['Neural networks','pytorch',''],
['LLM fundamentals','large-language-model',''],['Prompt engineering','large-language-model','prompt'],
['Vector search','vector-database',''],['RAG','retrieval-augmented-generation',''],
['FastAPI','fastapi',''],['AWS storage','amazon-s3',''],['Python async','python','asyncio'],
['Transformers','pytorch','transformer'],['LLM APIs','openai-api',''],['LangChain','langchain',''],
['Agents','langgraph',''],['Model deployment','amazon-sagemaker',''],['Docker','docker',''],
['Microservices','microservices',''],['PostgreSQL','postgresql',''],['Redis','redis',''],
['Kubernetes','kubernetes',''],['Distributed systems','distributed-system',''],
['Model optimization','pytorch','quantization'],['Data pipelines','pandas',''],
['Architecture decisions','design-patterns','architecture'],['Technical leadership','project-management','']
];
const key='interview-live-v1';
let s={done:[],seen:[],history:[],level:'Follow path',session:null};
try { Object.assign(s,JSON.parse(localStorage.getItem(key)||'{}')); } catch {}
const save=()=>{try{localStorage.setItem(key,JSON.stringify(s))}catch{status('Storage unavailable. Progress will last only this visit.')}};
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const plain=x=>{let d=new DOMParser().parseFromString(String(x||'').replace(/<\/(p|pre|li)>/gi,'\n'),'text/html');return d.body.textContent.trim().slice(0,4000)};
const level=i=>i<12?'Foundational':i<22?'Intermediate':'Advanced';
const next=()=>{let a=topics.map((_,i)=>i).filter(i=>s.level==='Follow path'||level(i)===s.level);return a.find(i=>!s.done.includes(i))??a[0]??0};
const dialog=document.createElement('dialog');
dialog.style.cssText='width:min(680px,94vw);max-height:90vh;overflow:auto;border:1px solid #94a3b8;border-radius:16px;padding:20px;background:#fff;color:#172938;box-sizing:border-box';
document.body.append(dialog);
const launch=document.createElement('button');
launch.textContent='Live questions';
launch.style.cssText='position:fixed;bottom:16px;right:16px;z-index:20;background:#12675f;color:white;border:0;border-radius:24px;padding:12px 18px;font:600 15px system-ui;box-shadow:0 2px 10px #0003;cursor:pointer';
document.body.append(launch);
const status=m=>{let p=dialog.querySelector('#live-status');if(p)p.textContent=m};
const btn=(a,t)=>'<button type="button" data-action="'+a+'" style="margin:4px;padding:9px 12px;border:1px solid #94a3b8;border-radius:8px;background:#e5f3ef;color:#173b36;cursor:pointer">'+esc(t)+'</button>';
const field=(id,v,placeholder)=>'<textarea id="'+id+'" placeholder="'+placeholder+'" style="width:100%;min-height:85px;box-sizing:border-box;border:1px solid #94a3b8;border-radius:8px;padding:10px;font:inherit">'+esc(v)+'</textarea>';
const source=c=>'<p><a target="_blank" rel="noopener noreferrer" href="https://stackoverflow.com/a/'+Number(c.aid)+'">Stack Overflow answer</a> · '+(Number(c.authorId)>0?'<a target="_blank" rel="noopener noreferrer" href="https://stackoverflow.com/users/'+Number(c.authorId)+'">'+esc(c.author)+'</a>':esc(c.author))+' · <a target="_blank" rel="noopener noreferrer" href="https://stackoverflow.com/help/licensing">License</a></p>';
let view='session',busy=false;
function render(){
let h='<div style="font:15px/1.5 system-ui"><h2 style="margin:0">Live interview practice</h2>'+btn('close','Close')+btn('session','Session')+btn('topics','Topics')+btn('review','Weak review')+'<p id="live-status" role="status"></p>';
if(busy){dialog.innerHTML=h+'<p>Fetching questions…</p></div>';return}
if(view==='topics'){
h+='<h3>Learning path</h3><p>'+s.done.length+' of '+topics.length+' topics completed</p><label>Difficulty <select id="live-level">'+['Follow path','Foundational','Intermediate','Advanced'].map(l=>'<option '+(s.level===l?'selected':'')+'>'+l+'</option>').join('')+'</select></label><p><select id="live-topic" style="max-width:100%">'+topics.map((t,i)=>'<option value="'+i+'" '+(i===next()?'selected':'')+'>'+esc(level(i)+' · '+t[0]+(s.done.includes(i)?' ✓':''))+'</option>').join('')+'</select></p>'+btn('choose','Fetch topic questions')+'<p><input id="live-search" placeholder="Search another topic" maxlength="70"></p>'+btn('search','Search online');
}else if(view==='review'){
let cards=s.history.concat(s.session?[s.session]:[]).flatMap(x=>x.cards).filter(c=>c.flag);
h+='<h3>Questions to review</h3>'+(cards.length?cards.map(c=>'<details><summary>'+esc(c.title)+'</summary><p>'+esc(c.answer)+'</p>'+source(c)+'</details>').join(''):'<p>No flagged questions yet.</p>');
}else{
let x=s.session,c=x?.cards[x.i];
if(!x||x.complete){
h+='<h3>Next topic · '+esc(topics[next()][0])+'</h3><p>Attempt up to three questions and a practical task. Plan 60–120 minutes.</p>'+btn('next','Fetch fresh questions')+btn('topics','Choose topic');
}else if(c){
h+='<p>'+esc(x.name)+' · Question '+(x.i+1)+' of '+x.cards.length+'</p><h3>'+esc(c.title)+'</h3><details><summary>Question context</summary><p style="white-space:pre-wrap">'+esc(c.context)+'</p></details><p>Write your explanation in your own words.</p>'+field('live-attempt',c.attempt,'Your attempt');
if(!c.revealed)h+=btn('hint','Hint')+btn('reveal','Reveal answer')+(c.hint?'<p>Identify the inputs, the mechanism and one practical trade-off.</p>':'');
else h+='<h4>Community answer excerpt</h4><p style="white-space:pre-wrap">'+esc(c.answer)+'</p>'+source(c)+btn('refresh','Refresh answer')+btn('ok','Understood')+btn('flag','Needs review');
}else{
h+='<h3>Practical task</h3><p>For '+esc(x.name)+', sketch a small implementation or architecture. Include one test, an edge case and a trade-off.</p>'+field('live-task',x.notes,'Code or design notes')+'<details><summary>Suggested approach</summary><p>Define the input and expected output, choose a simple baseline, test a failure case and explain your trade-off.</p></details>'+btn('complete','Complete topic');
}
}
dialog.innerHTML=h+'</div>';
}
async function api(path,params={}){
let u=new URL('https://api.stackexchange.com/2.3/'+path);
Object.entries({...params,site:'stackoverflow'}).forEach(([k,v])=>{if(v)u.searchParams.set(k,v)});
let ctl=new AbortController(),timer=setTimeout(()=>ctl.abort(),15000);
let r,j;try{r=await fetch(u,{signal:ctl.signal});j=await r.json()}finally{clearTimeout(timer)}
if(j.backoff)s.wait=Date.now()+j.backoff*1000;
if(!r.ok||j.error_id)throw Error(j.error_message||'Service unavailable');
return j.items||[];
}
async function pull(i,custom=''){
if(busy)return;
if(s.wait>Date.now()){status('Please wait before fetching again.');return}
busy=true;render();
try{
let [name,tag,q]=custom?[custom,'',custom]:topics[i];
let page=1+(s.history.length+(s.session?1:0))%5;
let qs=await api('search/advanced',{tagged:tag,q,accepted:'true',sort:'activity',pagesize:50,page,filter:'withbody'});
qs=qs.filter(v=>v.accepted_answer_id&&v.score>0&&!s.seen.includes(v.question_id)).slice(0,3);
if(!qs.length)throw Error('No new questions found. Choose another topic or try again.');
let ans=await api('answers/'+qs.map(v=>v.accepted_answer_id).join(';'),{filter:'withbody',pagesize:100});
let cards=qs.flatMap(v=>{let a=ans.find(a=>a.answer_id===v.accepted_answer_id);return a?[{id:v.question_id,aid:a.answer_id,title:plain(v.title),context:plain(v.body).slice(0,1800),answer:plain(a.body),author:plain(a.owner?.display_name),authorId:a.owner?.user_id||0,attempt:''}]:[]});
if(!cards.length)throw Error('Answers unavailable. Try again.');
if(s.session)s.history.push(s.session);
s.session={i:0,topic:custom?-1:i,name,cards,notes:'',complete:false};
s.seen.push(...cards.map(c=>c.id));s.seen=s.seen.slice(-1500);s.history=s.history.slice(-100);save();view='session';
}catch(e){busy=false;render();status(e.message||'Check your internet connection.');return}
busy=false;render();
}
launch.onclick=()=>{render();dialog.showModal()};
dialog.addEventListener('input',e=>{let x=s.session;if(!x)return;if(e.target.id==='live-attempt'&&x.cards[x.i])x.cards[x.i].attempt=e.target.value;if(e.target.id==='live-task')x.notes=e.target.value;save()});
dialog.addEventListener('change',e=>{if(e.target.id==='live-level'){s.level=e.target.value;save();render()}});
dialog.addEventListener('click',async e=>{
let b=e.target.closest('[data-action]');if(!b)return;
let a=b.dataset.action,x=s.session,c=x?.cards[x.i];
if(a==='close'){dialog.close();return}
if(['session','topics','review'].includes(a)){view=a;render();return}
if(['next','choose','search'].includes(a)){
let i=a==='choose'?Number(dialog.querySelector('#live-topic').value):next();
let custom=a==='search'?dialog.querySelector('#live-search').value.trim():'';
if(a==='search'&&!custom){status('Enter a topic first.');return}
if(x&&!x.complete&&!confirm('Archive the current session and start another?'))return;
pull(i,custom);return;
}
if(a==='hint'&&c){c.hint=true;save();render()}
if(a==='reveal'&&c){if(!c.attempt.trim()){status('Write an attempt first.');return}c.revealed=true;save();render()}
if((a==='ok'||a==='flag')&&c&&c.revealed){c.flag=a==='flag';x.i++;save();render()}
if(a==='complete'&&x&&!c){if(!x.notes.trim()){status('Add practical notes first.');return}x.complete=true;if(x.topic>=0&&!s.done.includes(x.topic))s.done.push(x.topic);save();render()}
if(a==='refresh'&&c){try{let q=(await api('questions/'+c.id))[0];if(!q?.accepted_answer_id)throw Error('No accepted answer');let v=(await api('answers/'+q.accepted_answer_id,{filter:'withbody'}))[0];if(!v)throw Error('Answer unavailable');c.aid=v.answer_id;c.answer=plain(v.body);c.author=plain(v.owner?.display_name);c.authorId=v.owner?.user_id||0;save();render();status('Answer refreshed.')}catch(e){status(e.message)}}
});
})();
