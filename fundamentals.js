// Guided fundamentals. Written-answer checks use transparent, local concept rubrics.
(() => {
const lessons = [
 ['AI and machine learning',0,'AI is the broad field of building systems that perform tasks associated with intelligence. Machine learning is one way to build such systems from data.',
  'How are AI and machine learning related?',['ML is one approach within AI','All AI must use ML','ML is a type of database'],0,['(^|[^a-z])ai([^a-z]|$)|artificial intelligence','machine learning|(^|[^a-z])ml([^a-z]|$)','subset|approach|part|within|type|one way|learn.*data'],
  'Machine learning is one approach to AI. It learns patterns from data, while some AI systems use explicit rules.'],
 ['Training and inference',0,'Training adjusts a model using examples. Inference uses a trained model to make a prediction on new input.',
  'A deployed model predicts a defect. What is it doing?',['Training','Inference','Labeling the training set'],1,['train|learn|adjust','infer|predict|use.*model|new (data|input)'],
  'Training adjusts model parameters from examples. Inference uses the trained parameters to predict on new inputs.'],
 ['Supervised learning',0,'Supervised learning uses examples paired with a target, such as a ticket and its correct category.',
  'Which example is supervised learning?',['Grouping unlabeled tickets','Learning from tickets with category labels','Sorting filenames'],1,['label|target|correct answer','example|data|input','learn|predict|train'],
  'Supervised learning trains on inputs paired with labels or targets to learn how to predict the target for new inputs.'],
 ['Train and test sets',0,'Keep some examples aside to measure how well a model works on data it has not learned from.',
  'Why keep a test set separate?',['To estimate performance on unseen data','To make the model memorize it','To replace all training data'],0,['test|held.out','unseen|new|not.*train|generaliz','evaluat|performance|measure|estimate'],
  'A held-out test set estimates performance on unseen data. Avoid using it to tune the model.'],
 ['Overfitting',0,'An overfit model learns details and noise in the training data that do not generalize well.',
  'Which result suggests overfitting?',['Good training and poor validation performance','Poor training and poor validation performance','Identical file sizes'],0,['train','validat|test|unseen|new','poor|worse|gap|noise|memor|generaliz'],
  'An overfit model performs well on training examples but poorly on new or validation examples because it learned noise.'],
 ['Neural networks',0,'A neural network combines layers of units. Training adjusts weights so its outputs better match the task.',
  'What changes during typical neural network training?',['Weights','The meaning of every input','The number of users'],0,['layer|unit|neuron|network','weight|parameter','train|adjust|learn|updat'],
  'Layers transform inputs using weights and other parameters. Training adjusts those weights to reduce a loss.'],
 ['LLMs and tokens',0,'A language model processes tokens, which can be words, word pieces or punctuation.',
  'Is a token always one word?',['Yes','No, it can be a word piece or punctuation','Only in Python'],1,['token','word|piece|punctuation|fragment','model|text|process|unit'],
  'A token is a unit of text the model processes. It may be a word, part of a word or punctuation.'],
 ['Context windows',0,'A context window limits how many tokens a model can consider in a request and response.',
  'What does the context window limit?',['Tokens available at once','Total users forever','Training examples in a database'],0,['token','limit|window|maximum|bound','input|output|request|response|context'],
  'The context window bounds the tokens available to the model at once, including input and generated output within model limits.'],
 ['Attention',1,'Attention lets a model combine information from different token positions using learned relevance scores.',
  'What does attention help a transformer do?',['Combine relevant information across tokens','Store every document exactly','Encrypt the prompt'],0,['token|position','relevan|weight|score|relat|attend','combin|inform|weigh|context'],
  'Attention scores relationships between token positions and uses weights to combine their information. Causal attention masks future positions.'],
 ['Embeddings',1,'An embedding represents an item as a vector. Similar meanings can have nearby vectors in a suitable embedding space.',
  'How can embeddings help search?',['Compare vector similarity','Guarantee every answer is true','Replace access controls'],0,['vector|embedding','similar|distance|near|cosine','search|retriev|document|query|meaning'],
  'Represent queries and documents as vectors and rank them by similarity. Evaluate whether the retrieved items are relevant.'],
 ['RAG',1,'Retrieval augmented generation fetches relevant information and provides it as context to a model.',
  'What does retrieval add to generation?',['Relevant external context','A guarantee of correctness','A new model weight'],0,['retriev|fetch|search','context|document|evidence|information','generat|model|answer'],
  'RAG retrieves relevant external information and includes it in the model context to help ground the answer. Retrieval and generation can still fail.'],
 ['Hallucinations',1,'A model can produce plausible statements that lack support. Check important claims against evidence.',
  'What helps detect an unsupported answer?',['Compare it with reliable evidence','Trust confident wording','Increase temperature alone'],0,['evidence|source|document|ground','check|compar|verif|support|cit','answer|claim|output'],
  'Check claims against reliable sources or retrieved evidence. Evaluate unsupported answers and allow the system to abstain.'],
 ['Evaluation metrics',1,'Accuracy is the fraction correct. Precision and recall help when positive cases are rare.',
  'Which metric measures the fraction of actual positives found?',['Recall','Precision','Latency'],0,['recall','actual|true|positive|miss','found|detect|identif|fraction|ratio'],
  'Recall is the fraction of actual positives found, or true positives divided by all actual positives. Precision is true positives divided by predicted positives.'],
 ['Python for data',1,'A dictionary maps keys to values. It can count categories while reading records.',
  'Which Python structure maps keys to values?',['Dictionary','List','Set'],0,['dict|mapping|map','key','value'],
  'A dictionary maps hashable keys to values. For counts, use counts.get(key, 0) + 1.'],
 ['Prompting',1,'A prompt supplies instructions and context. Clear goals and examples can make outputs easier to evaluate.',
  'How should you compare two prompts?',['Use the same representative test cases','Judge one favorite example','Change the test set each time'],0,['same|consistent|held.out|representative','test|case|example|dataset','evaluat|scor|quality|metric|compare'],
  'Compare both prompts on the same representative cases using a defined quality rubric, and inspect failures.'],
 ['Production safety',2,'An AI service needs access controls, monitoring and limits on actions.',
  'Where should document access be checked in RAG?',['Before content enters model context','Only after the answer is shown','Only in the UI'],0,['authoriz|permission|access','before|retriev|filter|enforc','document|context|tenant|model'],
  'Enforce document permissions during retrieval before content reaches the model. Test that one tenant cannot access another tenant’s data.'],
 ['Agent workflows',2,'An agent can choose tools and actions. Predictable tasks often work well with a fixed workflow.',
  'When is a fixed workflow a good choice?',['When steps are predictable','Whenever a tool exists','Only when no tests exist'],0,['fixed|workflow','predictab|determin|known|repeat','step|process|task'],
  'Use a fixed workflow when steps are predictable. Use bounded agent decisions when the next action must adapt, with approval for consequential actions.'],
 ['Reliability',2,'Production services need timeouts, bounded retries and monitoring to handle partial failures.',
  'What should a client do when a provider is slow?',['Use timeouts and bounded retries where safe','Retry forever','Ignore failures'],0,['timeout|time.out','retry|retries|backoff','limit|bound|safe|monitor'],
  'Set timeouts and bounded retries with backoff for safe transient failures. Monitor latency and provide a clear failure path.']
];
const hints = [
 ['what AI covers','what machine learning means','how the two are related'],
 ['what changes during training','what prediction does with a trained model'],
 ['the labels or targets','the input examples','what the model learns'],
 ['the held-out test set','unseen examples','how performance is measured'],
 ['training performance','validation performance','the gap between them'],
 ['layers and units','weights or parameters','how training changes them'],
 ['what a token is','word pieces or punctuation','how text is processed'],
 ['tokens','the window limit','input and output'],
 ['token positions','relevance scores or weights','combining information'],
 ['vectors','similarity or distance','searching documents'],
 ['retrieving information','document context','generating an answer'],
 ['reliable evidence','checking claims','unsupported answers'],
 ['recall','actual positives','how many are found'],
 ['a dictionary','keys','values'],
 ['the same test cases','representative examples','evaluation criteria'],
 ['authorization','before model context','document access'],
 ['fixed workflows','predictable steps','the task being performed'],
 ['timeouts','bounded retries','safe limits or monitoring']
];
const analogies = [
 'Think of AI as a toolbox and ML as one tool inside it.',
 'Practice for the driving test is training. Driving to work is inference.',
 'It is like learning with flashcards that include the answers.',
 'A surprise quiz works best when you have not seen its questions.',
 'Memorizing the practice quiz can make the final exam a surprise.',
 'Layers pass transformed information along, like stations on an assembly line.',
 'A word can arrive at the model in several small parcels.',
 'The context window is a desk with limited space.',
 'Attention helps a word look around for useful context.',
 'Embeddings give ideas coordinates on a meaning map.',
 'RAG lets the model consult a bookshelf before answering.',
 'A confident answer still needs its receipts.',
 'Recall asks how many real defects your detector caught.',
 'A dictionary is a labeled drawer for each key.',
 'Give both prompts the same exam.',
 'Check the ticket before letting a document backstage.',
 'A recipe is a workflow. An agent can choose the next step.',
 'A timeout stops one slow call from holding the whole queue hostage.'
];
const refs = [
 'https://developers.google.com/machine-learning/intro-to-ml/what-is-ml',
 'https://developers.google.com/machine-learning/crash-course/linear-regression/training-and-loss',
 'https://developers.google.com/machine-learning/intro-to-ml/supervised',
 'https://scikit-learn.org/stable/modules/cross_validation.html',
 'https://scikit-learn.org/stable/auto_examples/model_selection/plot_underfitting_overfitting.html',
 'https://docs.pytorch.org/tutorials/beginner/basics/buildmodel_tutorial.html',
 'https://platform.openai.com/tokenizer',
 'https://platform.openai.com/docs/guides/conversation-state',
 'https://huggingface.co/learn/llm-course/chapter1/4',
 'https://platform.openai.com/docs/guides/embeddings',
 'https://platform.openai.com/docs/guides/retrieval',
 'https://platform.openai.com/docs/guides/evals',
 'https://scikit-learn.org/stable/modules/model_evaluation.html',
 'https://docs.python.org/3/tutorial/datastructures.html',
 'https://platform.openai.com/docs/guides/evals',
 'https://docs.aws.amazon.com/wellarchitected/latest/security-pillar/welcome.html',
 'https://www.anthropic.com/research/building-effective-agents',
 'https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/welcome.html'
];
const key='ai-fundamentals-practice-v2';
let state={records:{},current:null,streak:0,lastDay:'',points:0};
try{Object.assign(state,JSON.parse(localStorage.getItem(key)||'{}'))}catch{}
const day=()=>{let d=new Date();return [d.getFullYear(),d.getMonth()+1,d.getDate()].join('-')};
const today=()=>new Date().toDateString();
const save=()=>{try{localStorage.setItem(key,JSON.stringify(state))}catch{message('Storage is unavailable. Progress may be lost.')}};
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const dlg=document.createElement('dialog');
dlg.id='fundamentals-practice';
dlg.setAttribute('aria-label','AI fundamentals practice');
dlg.style.cssText='width:min(620px,94vw);max-height:90vh;overflow:auto;border:1px solid #b5c9d3;border-radius:20px;padding:22px;background:#fff;color:#173047;box-sizing:border-box;font:16px/1.5 system-ui';
document.body.append(dlg);
const previous = Array.from(document.querySelectorAll('button')).find(b=>b.textContent==='Daily study plan');
if(previous){previous.id='balanced-plan-launch';previous.style.display='none'}
const launch=document.createElement('button');
launch.textContent='Practice AI';
launch.style.cssText='position:fixed;bottom:68px;right:16px;z-index:20;background:#12675f;color:white;border:0;border-radius:24px;padding:12px 18px;font:600 15px system-ui;box-shadow:0 2px 10px #0003;cursor:pointer';
document.body.append(launch);
const button=(a,t,extra='')=>'<button type="button" data-fund="'+a+'" '+extra+' style="margin:4px;padding:10px 14px;border:1px solid #a5bbc5;border-radius:10px;background:#e5f3ef;color:#173b36;font:inherit;cursor:pointer">'+esc(t)+'</button>';
const message=t=>{let e=dlg.querySelector('#fund-message');if(e)e.textContent=t};
let view='practice';
const tierName=['Start here','Build understanding','Apply in production'];
function nextId(){
 const mastered=lessons.filter((_,i)=>state.records[i]?.mastered).length;
 const level=mastered>=12?2:mastered>=6?1:0;
 const pool=lessons.map((l,i)=>i).filter(i=>lessons[i][1]<=level);
 const due=pool.filter(i=>state.records[i]?.review && state.records[i].day!==day());
 return due[0] ?? pool.find(i=>!state.records[i]?.mastered) ?? pool.slice().sort((a,b)=>(state.records[a]?.last||0)-(state.records[b]?.last||0))[0];
}
function setCurrent(i){state.current={id:i,mode:'choice',phase:'try',draft:'',selected:null,feedback:'',hint:false};save()}
function finish(assisted){
 let c=state.current,r=state.records[c.id]||{},d=day();
 state.records[c.id]={mastered:!assisted,review:assisted,last:Date.now(),day:d};
 if(!assisted){if(r.day!==d)state.points++;if(state.lastDay!==d){let prev=new Date();prev.setDate(prev.getDate()-1);state.streak=state.lastDay===(prev.getFullYear()+'-'+(prev.getMonth()+1)+'-'+prev.getDate())?state.streak+1:1;state.lastDay=d}}
 c.phase=assisted?'solved':'correct';save();render();
}
function checkText(){
 let c=state.current,l=lessons[c.id],v=c.draft.toLowerCase().trim();
 if(v.length<16){c.feedback='Add a little more detail in your own words, then check again.';return}
 const missing=l[6].map((p,i)=>new RegExp(p,'i').test(v)?-1:i).filter(i=>i>=0);
 if(!missing.length){finish(false);return}
 c.feedback='Some key ideas are still missing. Try explaining '+hints[c.id].filter((_,i)=>missing.includes(i)).join('; ')+'.';
}
function render(){
 let c=state.current, mastered=lessons.filter((_,i)=>state.records[i]?.mastered).length;
 let h='<div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><h2 style="margin:0">AI practice</h2>'+button('close','Close')+'</div>'+
 '<p style="margin:8px 0;color:#426474">One small question at a time · '+state.points+' points · '+state.streak+' day streak</p>'+
 '<progress max="'+lessons.length+'" value="'+mastered+'" style="width:100%"></progress><p>'+mastered+' of '+lessons.length+' concepts understood</p>'+
 '<div>'+button('practice','Practice')+button('path','Learning path')+button('review','Review')+'</div><p id="fund-message" role="status" aria-live="polite"></p>';
 if(view==='path'){
  h+='<h3>Learning path</h3>'+tierName.map((n,level)=>'<h4>'+esc(n)+'</h4>'+lessons.map((l,i)=>l[1]===level?'<p>'+button('lesson',l[0]+(state.records[i]?.mastered?' ✓':''),'data-id="'+i+'"')+'</p>':'').join('')).join('');
  h+='<p>'+button('broader','Open broader 70/20/10 plan')+'</p>';
 }else if(view==='review'){
  let ids=lessons.map((_,i)=>i).filter(i=>state.records[i]?.review);
  h+='<h3>Review queue</h3><p>Try these again whenever you are ready.</p>'+(ids.length?ids.map(i=>'<p>'+button('lesson',lessons[i][0],'data-id="'+i+'"')+'</p>').join(''):'<p>No flagged concepts yet. Keep practicing!</p>');
 }else{
  if(!c){setCurrent(nextId());c=state.current}
  let l=lessons[c.id];
  h+='<p style="color:#12675f;font-weight:600">'+esc(tierName[l[1]])+'</p><h3 style="margin:4px 0">'+esc(l[0])+'</h3><p>'+esc(l[2])+'</p><details><summary>Think of it this way</summary><p>'+esc(analogies[c.id])+'</p></details><p><a target="_blank" rel="noopener noreferrer" href="'+esc(refs[c.id])+'">Official reference</a></p>'+
   '<div>'+button('choice','Quick choice')+button('text','Own words')+'</div><h4>'+esc(c.mode==='choice'?l[3]:'Explain '+l[0]+' in your own words.')+'</h4>';
  if(c.phase==='try'){
   if(c.mode==='choice')h+=l[4].map((v,i)=>({v,i})).sort((a,b)=>((a.i+c.id)%3)-((b.i+c.id)%3)).map(({v,i})=>button('pick',v,'data-id="'+i+'" style="display:block"')).join('');
   else h+='<label for="fund-answer">Explain '+esc(l[0])+' in your own words</label><textarea id="fund-answer" placeholder="Explain it as if teaching a colleague" style="width:100%;min-height:100px;box-sizing:border-box;font:inherit">'+esc(c.draft)+'</textarea>'+button('check','Check my answer');
   if(c.feedback)h+='<p role="status" style="padding:10px;background:#fff3d8;border-radius:8px">'+esc(c.feedback)+'</p>';
   h+=button('hint','Give me a hint')+(c.hint?'<p>Hint · '+esc(hints[c.id].join('; '))+'. Think about how these ideas connect.</p>':'')+button('solution','Show explanation');
  }else{
   h+='<p style="padding:12px;background:#e5f3ef;border-radius:10px"><strong>'+(c.phase==='correct'?'✓ Nice work! Key ideas found.':'Study note · Try this again later.')+'</strong></p><p>'+esc(l[7])+'</p>';
   if(c.mode==='text')h+='<p><small>Written checks look for key terms. Review the explanation for accuracy and context.</small></p>';
   h+=button('next','Next question')+button('retry','Try again');
  }
 }
 dlg.innerHTML=h;
}
launch.onclick=()=>{view='practice';render();dlg.showModal()};
dlg.addEventListener('input',e=>{if(e.target.id==='fund-answer'&&state.current){state.current.draft=e.target.value;save()}});
dlg.addEventListener('click',e=>{
 let b=e.target.closest('[data-fund]');if(!b)return;
 let a=b.dataset.fund,c=state.current,l=c?lessons[c.id]:null;
 if(a==='close'){dlg.close();return}
 if(['practice','path','review'].includes(a)){view=a;render();return}
 if(a==='broader'){dlg.close();document.getElementById('balanced-plan-launch').click();return}
 if(a==='lesson'){setCurrent(Number(b.dataset.id));view='practice';render();return}
 if(!c)return;
 if(a==='next'){setCurrent(nextId());render();return}
 if(a==='retry'){setCurrent(c.id);render();return}
 if(a==='choice'||a==='text'){c.mode=a;c.phase='try';c.feedback='';c.hint=false;save();render();return}
 if(a==='hint'){c.hint=true;save();render();return}
 if(a==='solution'){finish(true);return}
 if(a==='pick'){c.selected=Number(b.dataset.id);if(c.selected===l[5])finish(false);else{c.feedback='Good try. '+l[2]+' Try another option.';c.hint=true;save();render()}return}
 if(a==='check'){checkText();save();render()}
});
})();
