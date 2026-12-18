const SYNC_KEY='ai-studio-pair-v1';
let pairToken='',syncStatus='',installPrompt=null;
function initializePortable(){
 try{
  const params=new URLSearchParams(location.hash.slice(1));
  if(params.has('pair')){
   pairToken=params.get('pair')||'';
   localStorage.setItem(SYNC_KEY,pairToken);
   history.replaceState(null,'',location.pathname+location.search);
   syncStatus='Paired with the local server. Use Settings to transfer progress.';
  }else pairToken=localStorage.getItem(SYNC_KEY)||'';
 }catch{}
 if('serviceWorker' in navigator && location.protocol!=='file:' && window.isSecureContext){
  navigator.serviceWorker.register('./sw.js').catch(()=>{});
 }
 window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installPrompt=e});
}
function validProgress(x){
 if(!x||!x.settings||!['Foundational','Intermediate','Advanced'].includes(x.settings.level)||![60,90,120].includes(x.settings.minutes)||!Array.isArray(x.sessions)||x.sessions.length>5000)return false;
 return x.sessions.every(s=>s&&typeof s.id==='string'&&/^[a-z0-9]+$/.test(s.id)&&TOPICS.some(t=>t.id===s.topic)&&s.answers&&typeof s.answers==='object'&&Object.entries(s.answers).every(([k,a])=>['0','1','2'].includes(k)&&a&&typeof a.correct==='boolean'&&Number.isInteger(a.choice)&&a.choice>=0&&a.choice<4)&&typeof s.code==='string'&&typeof s.reflection==='string'&&s.hints&&s.revealed&&['Foundational','Intermediate','Advanced'].includes(s.level)&&[60,90,120].includes(s.minutes)&&typeof s.date==='string')&&(!x.active||x.sessions.some(s=>s.id===x.active));
}
function transferPanel(){
 return '<section class="panel content-panel"><h2>Devices and backups</h2><p>Export your progress on one device and import it on the other. Import replaces the progress in this browser.</p><div class="toolbar"><button class="secondary" data-transfer="export">Export progress</button><button class="secondary" data-transfer="import">Import progress</button><input class="sr" id="import-progress" type="file" accept=".json,application/json" aria-label="Import progress file"></div><p class="notice">Keep backups private. They contain your code and interview notes.</p></section><section class="panel content-panel"><h2>Install on your phone</h2><p>On iPhone, open this site in Safari, then Share → Add to Home Screen. On Android, use Chrome’s Install app option.</p><button class="secondary" data-transfer="install">Install app</button><p class="notice">Open the installed app once while online. Test with airplane mode before relying on offline access.</p></section>';
}
function transferNotice(msg){message=msg;shell()}
function exportProgress(){
 const blob=new Blob([JSON.stringify({format:'ai-studio-progress',version:1,progress:state},null,2)],{type:'application/json'});
 const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='ai-studio-progress-'+day()+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),2000);
}
async function readImport(file){
 if(!file)return;
 try{
  if(file.size>10000000)throw Error('File is too large.');
  const obj=JSON.parse(await file.text());
  if(obj.format!=='ai-studio-progress'||obj.version!==1||!validProgress(obj.progress))throw Error('This is not a valid AI Studio backup.');
  if(!confirm('Replace progress in this browser with the imported backup? Export your current progress first if you need it.'))return;
  state=obj.progress;save();transferNotice('Progress imported.');
 }catch(e){transferNotice(e.message||'Could not import this file.')}
}
async function serverRequest(method,body){
 const res=await fetch('./api/progress',{method,headers:{'Authorization':'Bearer '+pairToken,'Content-Type':'application/json'},...(body?{body:JSON.stringify(body)}:{}),cache:'no-store'});
 if(!res.ok)throw Error(res.status===409?'The shared copy changed. Please try again.':'Local server unavailable or pairing expired.');
 return res.json();
}
async function handleTransfer(action){
 if(action==='export'){exportProgress();return}
 if(action==='import'){document.getElementById('import-progress').click();return}
 if(action==='install'){
  if(installPrompt){await installPrompt.prompt();installPrompt=null}
  else transferNotice('On iPhone use Safari → Share → Add to Home Screen. On Android use Chrome → Install app. This requires HTTPS or localhost.');
  return;
 }
 if(action==='unpair'){
  if(confirm('Remove this browser’s pairing? Your local progress will remain.')){
   pairToken='';localStorage.removeItem(SYNC_KEY);transferNotice('Browser unpaired.');
  }return;
 }
 if(action==='upload'||action==='download'){
  try{
   const remote=await serverRequest('GET');
   if(action==='upload'){
    if(!confirm(remote.progress?'Replace the shared server copy with this browser’s progress?':'Upload this browser’s progress to the local server?'))return;
    await serverRequest('PUT',{revision:remote.revision,progress:state});
    transferNotice('Shared copy updated. Download it on your other device.');
   }else{
    if(!remote.progress){transferNotice('The server has no shared progress yet. Upload from your first device.');return}
    if(!validProgress(remote.progress))throw Error('Invalid shared progress.');
    if(!confirm('Replace this browser’s progress with the shared copy?'))return;
    state=remote.progress;save();transferNotice('Shared progress downloaded.');
   }
  }catch(e){transferNotice(e.message||'Could not reach the local server.')}
 }
}
document.addEventListener('change',e=>{if(e.target.id==='import-progress')readImport(e.target.files[0])});
