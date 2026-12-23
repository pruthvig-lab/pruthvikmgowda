const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const menu=$('#menuBtn'),side=$('#sidebar');if(menu&&side){const closeMenu=()=>{side.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.textContent='☰ Menu'};menu.addEventListener('click',()=>{const open=side.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.textContent=open?'✕ Close':'☰ Menu'});side.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));document.addEventListener('click',e=>{if(window.innerWidth<=900&&side.classList.contains('open')&&!side.contains(e.target)&&!menu.contains(e.target))closeMenu()});document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});window.addEventListener('resize',()=>{if(window.innerWidth>900)closeMenu()})}
const y=$('[data-year]');if(y)y.textContent=new Date().getFullYear();const clock=$('#clock');function tick(){if(clock)clock.textContent=new Intl.DateTimeFormat(undefined,{hour:'2-digit',minute:'2-digit'}).format(new Date())}tick();setInterval(tick,30000);
const modal=$('#commandModal'),launch=$('#commandLaunch'),search=$('#commandSearch');function close(){modal?.classList.remove('open')}function open(){modal?.classList.add('open');search?.focus()}launch?.addEventListener('click',open);$('#closeCommand')?.addEventListener('click',close);modal?.addEventListener('click',e=>{if(e.target===modal)close()});document.addEventListener('keydown',e=>{if(e.key==='Escape')close();if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();open()}});search?.addEventListener('input',()=>$$('#commandLinks a').forEach(a=>a.hidden=!a.textContent.toLowerCase().includes(search.value.toLowerCase())));
const focus={world:'Improving the city environment, greenery and the overall sense of place.',characters:'Working toward reliable character and animation loading instead of placeholder models.',mobile:'Prioritising touch-friendly controls, performance and testing on mobile devices.'};$$('[data-focus]').forEach(b=>b.addEventListener('click',()=>{$$('[data-focus]').forEach(x=>x.classList.toggle('active',x===b));$('#focusOutput').textContent=focus[b.dataset.focus]}));
const toast=$('#toast');function notify(t){if(!toast)return;toast.textContent=t;toast.classList.add('show');setTimeout(()=>toast.classList.remove('show'),1700)}
$('#makeBrief')?.addEventListener('click',()=>{const t=$('#ideaTitle').value.trim(),p=$('#ideaProblem').value.trim(),o=$('#briefOutput');if(!t||!p){o.textContent='Add an idea title and explain what it should help someone do.';return}o.textContent=`PROJECT BRIEF\n\nName: ${t}\nGoal: ${p}\nFirst build: ${$('#ideaScope').value}\n\nFirst steps:\n1. Define one player-facing outcome.\n2. Build the smallest useful version.\n3. Test it on the target device.\n4. Record bugs and improve before expanding.`});
$('#clearBrief')?.addEventListener('click',()=>{$('#ideaTitle').value='';$('#ideaProblem').value='';$('#briefOutput').textContent='Your project brief will appear here.'});
$('#copyBrief')?.addEventListener('click',async()=>{try{await navigator.clipboard.writeText($('#briefOutput').textContent);notify('Brief copied')}catch{notify('Clipboard unavailable')}});
$('#terminalForm')?.addEventListener('submit',e=>{e.preventDefault();const input=$('#terminalInput'),out=$('#terminalOutput'),cmd=input.value.trim().toLowerCase();if(!cmd)return;const line=document.createElement('p');line.textContent='visitor@portfolio:~$ '+cmd;out.insertBefore(line,e.currentTarget);const ans={help:'Commands: help, about, projects, skills, roadmap, clear',about:'Pruthvik Gowda M — young game developer and creator of SKYLINE ROLEPLAY.',projects:'SKYLINE ROLEPLAY — mobile open-world roleplay project, in development.',skills:'Learning: Godot, game development, HTML, CSS, JavaScript and design.',roadmap:'Core foundation → world quality → characters → gameplay → later online systems.'};if(cmd==='clear'){[...out.children].forEach(n=>{if(n!==e.currentTarget)n.remove()})}else{const r=document.createElement('p');r.textContent=ans[cmd]||'Unknown demo command. Type help.';out.insertBefore(r,e.currentTarget)}input.value=''});
$('#prepareMessage')?.addEventListener('click',async()=>{const msg=$('#contactMessage').value.trim(),out=$('#contactStatus');if(!msg){out.textContent='Please write a message first.';return}const draft=`Topic: ${$('#contactTopic').value}\nFrom: ${$('#contactName').value.trim()||'Visitor'}\n\n${msg}`;try{await navigator.clipboard.writeText(draft);out.textContent='Message prepared and copied. It has not been sent.'}catch{out.textContent=draft}});
function motion(on){document.body.classList.toggle('reduce-motion',on);const b=$('#motionToggle');if(b){b.setAttribute('aria-pressed',String(on));b.textContent=on?'ON':'OFF'}}$('#motionToggle')?.addEventListener('click',()=>motion($('#motionToggle').getAttribute('aria-pressed')!=='true'));$('#glowToggle')?.addEventListener('click',()=>{const b=$('#glowToggle'),on=b.getAttribute('aria-pressed')!=='true';document.body.classList.toggle('no-glow',on);b.setAttribute('aria-pressed',String(on));b.textContent=on?'OFF':'ON'});$('#resetSettings')?.addEventListener('click',()=>{motion(false);document.body.classList.remove('no-glow');const b=$('#glowToggle');if(b){b.setAttribute('aria-pressed','false');b.textContent='ON'}notify('Preferences reset')});

// Ultimate Edition 2.0 playground tools
const ca=$('#colorA'),cb=$('#colorB'),gp=$('#gradientPreview');
function paintGradient(){if(ca&&cb&&gp)gp.style.background=`linear-gradient(120deg,${ca.value},${cb.value})`}
ca?.addEventListener('input',paintGradient);cb?.addEventListener('input',paintGradient);
$('#randomGradient')?.addEventListener('click',()=>{const rnd=()=>`#${Math.floor(Math.random()*16777215).toString(16).padStart(6,'0')}`;ca.value=rnd();cb.value=rnd();paintGradient()});
let count=0;$('#counterAdd')?.addEventListener('click',()=>{$('#counterValue').textContent=String(++count)});$('#counterReset')?.addEventListener('click',()=>{count=0;$('#counterValue').textContent='0'});
let focusRemaining=300,focusInterval=null;function drawFocus(){const el=$('#focusTime');if(el)el.textContent=`${String(Math.floor(focusRemaining/60)).padStart(2,'0')}:${String(focusRemaining%60).padStart(2,'0')}`}
$('#focusStart')?.addEventListener('click',()=>{const b=$('#focusStart');if(focusInterval){clearInterval(focusInterval);focusInterval=null;b.textContent='Resume';return}b.textContent='Pause';focusInterval=setInterval(()=>{if(focusRemaining>0){focusRemaining--;drawFocus()}else{clearInterval(focusInterval);focusInterval=null;b.textContent='Start';notify('Focus session complete')}} ,1000)});
$('#focusReset')?.addEventListener('click',()=>{if(focusInterval)clearInterval(focusInterval);focusInterval=null;focusRemaining=300;drawFocus();const b=$('#focusStart');if(b)b.textContent='Start'});

// Edition 2.1: portfolio terminal sandbox
const terminalOut=$('#terminalOutput'),terminalInput=$('#terminalInput');
const pageMap={studio:'studio.html','creator studio':'studio.html',universe:'universe.html',home:'index.html',dashboard:'dashboard.html',projects:'projects.html',roadmap:'roadmap.html',now:'now.html',gallery:'gallery.html',milestones:'milestones.html',updates:'updates.html','idea lab':'lab.html',lab:'lab.html',playground:'playground.html',journal:'journal.html',learning:'learning.html',resources:'resources.html',principles:'principles.html',faq:'faq.html',about:'about.html',pa:'pa.html',assistant:'pa.html',vault:'vault.html',terminal:'terminal.html',contact:'contact.html',settings:'settings.html',launchpad:'launchpad.html',experience:'experience.html','case study':'case-study.html',timeline:'timeline.html',achievements:'achievements.html',observatory:'observatory.html',archive:'archive.html','design principles':'principles-lab.html',community:'community.html','field notes':'field-notes.html'};
function termLine(text,cls=''){if(!terminalOut)return;const p=document.createElement('p');p.textContent=text;if(cls)p.className=cls;terminalOut.appendChild(p);terminalOut.scrollTop=terminalOut.scrollHeight}
function runTerminal(raw){const cmd=raw.trim();if(!cmd)return;termLine('visitor@portfolio:~$ '+cmd,'term-command');const parts=cmd.split(/\s+/),key=(parts[0]||'').toLowerCase(),arg=parts.slice(1).join(' ').toLowerCase();
if(key==='help'){termLine('AVAILABLE COMMANDS');termLine('help                 Show this list');termLine('clear                Clear terminal output');termLine('about                About the creator');termLine('projects             Show featured project');termLine('skills               Show learning areas');termLine('roadmap              Show development priorities');termLine('status               Show portfolio status');termLine('time                 Show local browser time');termLine('open <page>          Open a portfolio page');termLine('ask <question>       Open P.A. Bot with your question');termLine('theme dark           Apply the default dark theme');}
else if(key==='clear'){terminalOut.innerHTML='';termLine('Terminal cleared. Type help to continue.')}
else if(key==='about'){termLine('Pruthvik Gowda M — young game developer and creator of SKYLINE ROLEPLAY.')}
else if(key==='projects'){termLine('SKYLINE ROLEPLAY — mobile-first open-world roleplay game project. Status: IN DEVELOPMENT.')}
else if(key==='skills'){termLine('Learning areas: Godot, game development, HTML, CSS, JavaScript, responsive design and debugging.')}
else if(key==='roadmap'){termLine('Priorities: stable core → city environment → character loading → gameplay → consider online systems later.')}
else if(key==='status'){termLine('Portfolio: loaded in browser. P.A.: local mode. Terminal: sandbox mode. External server connection: not configured.')}
else if(key==='time'){termLine(new Date().toLocaleString())}
else if(key==='theme'&&arg==='dark'){document.body.classList.remove('no-glow');termLine('Default dark portfolio theme active.')}
else if(key==='open'){if(pageMap[arg]){termLine('Opening '+arg+' ...');location.href=pageMap[arg]}else termLine('Unknown page. Try: open projects, open dashboard, open pa.')}
else if(key==='ask'){if(arg){sessionStorage.setItem('pa_prefill',cmd.slice(4));location.href='pa.html'}else location.href='pa.html'}
else termLine('Unknown command. Type help to see supported commands.')}
$('#terminalForm')?.addEventListener('submit',e=>{e.preventDefault();runTerminal(terminalInput.value);terminalInput.value='';terminalInput.focus()});
$$('[data-terminal]').forEach(b=>b.addEventListener('click',()=>{runTerminal(b.dataset.terminal);terminalInput?.focus()}));
$('#terminalClearTop')?.addEventListener('click',()=>{terminalOut.innerHTML='';termLine('Terminal cleared. Type help to continue.')});

// P.A. V5.1 — persistent local conversations, voice input and connected AI.
(()=>{
 const $=id=>document.getElementById(id),chat=$('paChat'),input=$('paInput'); if(!chat||!input)return;
 const KEY='pga_v51_pa_conversations',ACTIVE='pga_v51_pa_active',NOTES='pga25_pa_notes';
 const read=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},write=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}},readText=(k,d='')=>{try{return localStorage.getItem(k)||d}catch{return d}},writeText=(k,v)=>{try{localStorage.setItem(k,v);return true}catch{return false}};
 const id=()=>`pa_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,6)}`,fresh=()=>({id:id(),title:'New conversation',updated:Date.now(),messages:[]});
 let conversations=read(KEY,[]);if(!Array.isArray(conversations))conversations=[];if(!conversations.length)conversations=[fresh()];let activeId=readText(ACTIVE,conversations[0].id);if(!conversations.some(c=>c.id===activeId))activeId=conversations[0].id;let busy=false;
 const current=()=>conversations.find(c=>c.id===activeId)||conversations[0],persist=()=>{write(KEY,conversations);writeText(ACTIVE,activeId)};
 function message(role,content){const el=document.createElement('article');el.className='pa-message '+role;const b=document.createElement('b');b.textContent=role==='user'?'YOU':'P.A.';const p=document.createElement('p');p.textContent=content;el.append(b,p);if(role==='bot'){const actions=document.createElement('div');actions.className='pa-message-actions';const copy=document.createElement('button');copy.type='button';copy.textContent='Copy';copy.onclick=async()=>{try{await navigator.clipboard.writeText(content);copy.textContent='Copied'}catch{copy.textContent='Select text to copy'}};const speak=document.createElement('button');speak.type='button';speak.textContent='Speak';speak.onclick=()=>{if(!('speechSynthesis'in window)){speak.textContent='Unavailable';return}speechSynthesis.cancel();const utterance=new SpeechSynthesisUtterance(content);utterance.lang='en-IN';utterance.rate=1;speechSynthesis.speak(utterance);speak.textContent='Speaking…';utterance.onend=()=>speak.textContent='Speak';utterance.onerror=()=>speak.textContent='Speak'};actions.append(copy,speak);el.append(actions)}chat.append(el);return p}
 function drawList(){const list=$('paConversations');list.innerHTML='';[...conversations].sort((a,b)=>b.updated-a.updated).forEach(c=>{const row=document.createElement('div');row.className='pa-conversation'+(c.id===activeId?' active':'');const open=document.createElement('button');open.type='button';open.className='pa-conversation-open';open.textContent=c.title;open.onclick=()=>{activeId=c.id;persist();draw()};const del=document.createElement('button');del.type='button';del.className='pa-conversation-delete';del.textContent='×';del.title='Delete conversation';del.onclick=()=>{if(!confirm('Delete this conversation from this browser?'))return;conversations=conversations.filter(x=>x.id!==c.id);if(!conversations.length)conversations=[fresh()];if(activeId===c.id)activeId=conversations[0].id;persist();draw()};row.append(open,del);list.append(row)})}
 function draw(){const c=current();chat.innerHTML='';if(!c.messages.length){const empty=document.createElement('div');empty.className='pa-empty-state';empty.innerHTML='<span>✧</span><b>Your next idea starts here.</b><small>Ask P.A. anything you want help understanding.</small>';chat.append(empty)}else c.messages.forEach(m=>message(m.role==='user'?'user':'bot',m.content));$('paChatTitle').textContent=c.title;$('paChatSubtitle').textContent=c.messages.length?`${c.messages.length} messages · saved on this device`:'Ask a question or choose a prompt below';drawList();chat.scrollTop=chat.scrollHeight}
 function newChat(){const c=fresh();conversations.push(c);activeId=c.id;persist();draw();input.focus()}
 function local(q){const s=q.toLowerCase();if(/who (made|created|built) you|your creator|who is your creator/.test(s))return'I was created by PruthvikGana.';if(/who (is )?(your )?owner|who owns you/.test(s))return'My owner is Pruthvik Gowda M.';if(/who do you work for|whom do you work for|who are you working for|your purpose|what is your purpose/.test(s))return'I work for Pruthvik and help visitors of PRUTHVIKGANA.COM.';if(/^remember\s*:/i.test(q)){const n=q.replace(/^remember\s*:/i,'').trim();writeText(NOTES,n);return n?'Saved your note on this device.':'Write a note after remember:.'}if(/what do you remember/.test(s)){const n=readText(NOTES);return n?'Your saved note: '+n:'There are no saved notes on this device yet.'}if(/forget memory|clear memory/.test(s)){localStorage.removeItem(NOTES);return'Your saved local note has been cleared from this browser.'}return null}
 async function answer(q){const fallback=local(q);if(fallback)return fallback;const endpoint=(window.PA_CONFIG?.endpoint||'').trim();if(!endpoint)return'The AI service is not configured. I can still answer creator identity questions and manage local notes.';const messages=current().messages.slice(-10);const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),45000);try{const r=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({messages}),signal:controller.signal});const data=await r.json().catch(()=>({}));if(!r.ok)throw new Error(data.error||`Service returned ${r.status}`);if(typeof data.reply!=='string'||!data.reply.trim())throw new Error('The AI returned an empty response.');return data.reply.trim()}catch(e){console.warn('P.A. request failed:',e);return e.name==='AbortError'?'P.A. took too long to respond. Please try again.':`I cannot reach the AI service right now. ${e.message||'Please try again later.'}`}finally{clearTimeout(timer)}}
 async function send(q){q=q.trim();if(!q||busy)return;const c=current();c.messages.push({role:'user',content:q});if(c.title==='New conversation')c.title=q.slice(0,34);c.updated=Date.now();persist();draw();busy=true;$('paSend').disabled=true;$('paTypingStatus').textContent='P.A. is thinking…';const pending=message('bot','Thinking…');const result=await answer(q);pending.textContent=result;c.messages.push({role:'assistant',content:result});c.updated=Date.now();persist();busy=false;$('paSend').disabled=false;$('paTypingStatus').textContent='';draw()}
 $('paForm').addEventListener('submit',e=>{e.preventDefault();const q=input.value;input.value='';send(q);input.focus()});document.querySelectorAll('[data-pa]').forEach(b=>b.addEventListener('click',()=>send(b.dataset.pa)));
 $('paNewChat')?.addEventListener('click',newChat);$('paNewChatMini')?.addEventListener('click',newChat);$('paClear')?.addEventListener('click',()=>{const c=current();c.messages=[];c.title='New conversation';c.updated=Date.now();persist();draw()});
 $('paExport')?.addEventListener('click',()=>{const c=current(),txt=c.messages.map(m=>`${m.role==='user'?'YOU':'P.A.'}\n${m.content}`).join('\n\n');if(!txt){$('paTypingStatus').textContent='Nothing to export yet.';return}const url=URL.createObjectURL(new Blob([c.title+'\n\n'+txt],{type:'text/plain'}));const a=document.createElement('a');a.href=url;a.download='pa-conversation.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)});
 const mem=$('paMemory'),status=$('paMemoryStatus');if(mem){mem.value=readText(NOTES);$('savePaMemory')?.addEventListener('click',()=>{writeText(NOTES,mem.value.trim());status.textContent='Saved on this device.'});$('clearPaMemory')?.addEventListener('click',()=>{mem.value='';localStorage.removeItem(NOTES);status.textContent='Local notes cleared.'})}
 const voice=$('paVoice'),voiceStatus=$('paVoiceStatus'),Speech=window.SpeechRecognition||window.webkitSpeechRecognition;if(voice){if(!Speech){voice.disabled=true;voice.title='Voice input is not supported by this browser';voiceStatus.textContent='VOICE INPUT NOT SUPPORTED · TYPE YOUR MESSAGE'}else voice.addEventListener('click',()=>{const rec=new Speech();rec.lang='en-IN';rec.interimResults=false;voice.classList.add('listening');voiceStatus.textContent='Listening…';rec.onresult=e=>{input.value=(input.value+' '+e.results[0][0].transcript).trim();input.focus()};rec.onerror=()=>voiceStatus.textContent='Voice input unavailable. Please type.';rec.onend=()=>{voice.classList.remove('listening');if(voiceStatus.textContent==='Listening…')voiceStatus.textContent='ENTER to send · VOICE INPUT OPTIONAL'};rec.start()})}
 draw();if(sessionStorage.getItem('pa_prefill')){input.value=sessionStorage.getItem('pa_prefill');sessionStorage.removeItem('pa_prefill');input.focus()}
})();

// Edition 2.2: floating Nexus hologram controls
document.addEventListener('DOMContentLoaded',()=>{const orb=document.getElementById('holoOrb'),panel=document.getElementById('holoPanel'),close=document.getElementById('holoClose');if(orb&&panel){orb.addEventListener('click',()=>panel.classList.toggle('open'));close?.addEventListener('click',()=>panel.classList.remove('open'));document.addEventListener('keydown',e=>{if(e.key==='Escape')panel.classList.remove('open')});}});


// ULTIMATE EDITION 2.5 — persistent, local-only workspace enhancements.
(()=>{
 const $id=id=>document.getElementById(id);
 const safeGet=(k,d='')=>{try{return localStorage.getItem(k)??d}catch{return d}};
 const safeSet=(k,v)=>{try{localStorage.setItem(k,v)}catch{}}
 // Progress indicator.
 const bar=document.createElement('div');bar.className='world-progress';bar.setAttribute('aria-hidden','true');document.body.appendChild(bar);
 const updateProgress=()=>{const max=document.documentElement.scrollHeight-innerHeight;bar.style.width=(max>0?Math.min(100,scrollY/max*100):0)+'%'};
 addEventListener('scroll',updateProgress,{passive:true});addEventListener('resize',updateProgress);updateProgress();
 // Local display preferences survive refreshes on this browser.
 const prefs={motion:safeGet('pga25_motion','off'),glow:safeGet('pga25_glow','on'),focus:safeGet('pga25_focus','off'),large:safeGet('pga25_large','off'),contrast:safeGet('pga25_contrast','off')};
 const apply=()=>{document.body.classList.toggle('reduce-motion',prefs.motion==='on');document.body.classList.toggle('pga-ambient-off',prefs.glow==='off');document.body.classList.toggle('pga-focus',prefs.focus==='on');document.body.classList.toggle('pga-large',prefs.large==='on');document.body.classList.toggle('pga-high-contrast',prefs.contrast==='on')};apply();
 const setPref=(k,v)=>{prefs[k]=v;safeSet('pga25_'+k,v);apply();};
 const stamp=document.createElement('div');stamp.className='creator-stamp';stamp.textContent='CREATED BY PRUTHVIKGANA · PRUTHVIKGANA.COM';const content=document.querySelector('.content');const footer=content?.querySelector('footer');if(content){if(footer)content.insertBefore(stamp,footer);else content.appendChild(stamp)}
 // Universal bottom dock.
 const dock=document.createElement('nav');dock.className='pga-dock';dock.setAttribute('aria-label','Quick workspace dock');dock.innerHTML='<a href="index.html" aria-label="Home">⌂</a><a href="projects.html" aria-label="Projects">◈</a><a href="universe.html" aria-label="Creator Universe">✧</a><a href="pa.html" aria-label="P.A. assistant">P.A.</a><button type="button" id="dockSearch" aria-label="Open quick navigation">⌕</button>';
 document.body.appendChild(dock);$id('dockSearch')?.addEventListener('click',()=>$id('commandLaunch')?.click());
 // Existing settings page now reflects saved settings.
 const syncSwitch=(id,key,onText='ON',offText='OFF')=>{const b=$id(id);if(!b)return;const on=prefs[key]==='on';b.setAttribute('aria-pressed',String(on));b.textContent=on?onText:offText;b.addEventListener('click',()=>{setPref(key,prefs[key]==='on'?'off':'on');syncSwitch(id,key,onText,offText)},{once:true})};
 syncSwitch('motionToggle','motion');syncSwitch('glowToggle','glow','ON','OFF');syncSwitch('largeTextToggle','large');syncSwitch('contrastToggle','contrast');
 $id('resetSettings')?.addEventListener('click',()=>{setPref('motion','off');setPref('glow','on');setPref('focus','off');setPref('large','off');setPref('contrast','off');location.reload()});
 $id('universeAmbient')?.addEventListener('click',()=>setPref('glow',prefs.glow==='on'?'off':'on'));
 $id('universeFocus')?.addEventListener('click',()=>setPref('focus',prefs.focus==='on'?'off':'on'));
 $id('universeTop')?.addEventListener('click',()=>scrollTo({top:0,behavior:prefs.motion==='on'?'auto':'smooth'}));
 // Keyboard shortcut for the quick navigator works on mobile keyboards too.
 document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();$id('commandLaunch')?.click()}});
})();

// ===== V3.0 Creator Studio: local-only task board and session review =====
(()=>{
 const $id=id=>document.getElementById(id);
 const read=(key,fallback)=>{try{const v=localStorage.getItem(key);return v===null?fallback:v}catch{return fallback}};
 const write=(key,value)=>{try{localStorage.setItem(key,value);return true}catch{return false}};
 const form=$id('studioTaskForm'),input=$id('studioTaskInput'),list=$id('studioTaskList');
 if(form&&input&&list){
  const key='pga30_studio_tasks';let tasks=[];
  try{const parsed=JSON.parse(read(key,'[]'));if(Array.isArray(parsed))tasks=parsed.filter(t=>t&&typeof t.text==='string').slice(0,100)}catch{}
  const save=()=>write(key,JSON.stringify(tasks));
  const render=()=>{
   list.replaceChildren();
   const done=tasks.filter(t=>t.done).length;
   const count=$id('studioTaskCount'),progress=$id('studioTaskProgress');
   if(count)count.textContent=`${tasks.length} ${tasks.length===1?'task':'tasks'}`;
   if(progress)progress.textContent=`${done} completed`;
   if(!tasks.length){const p=document.createElement('p');p.className='studio-empty';p.textContent='Your task board is clear. Add your first task above.';list.append(p);return;}
   tasks.forEach((task,index)=>{
    const row=document.createElement('div');row.className='studio-task'+(task.done?' done':'');
    const check=document.createElement('input');check.type='checkbox';check.checked=!!task.done;check.setAttribute('aria-label','Mark task complete');
    check.addEventListener('change',()=>{tasks[index].done=check.checked;save();render()});
    const label=document.createElement('span');label.textContent=task.text;
    const del=document.createElement('button');del.type='button';del.textContent='×';del.setAttribute('aria-label','Delete task');del.addEventListener('click',()=>{tasks.splice(index,1);save();render()});
    row.append(check,label,del);list.append(row);
   });
  };
  form.addEventListener('submit',e=>{e.preventDefault();const text=input.value.trim();if(!text)return;if(tasks.length>=100){const c=$id('studioTaskCount');if(c)c.textContent='Task limit reached';return;}tasks.push({text,done:false});save();render();input.value='';input.focus()});
  $id('studioClearDone')?.addEventListener('click',()=>{tasks=tasks.filter(t=>!t.done);save();render()});render();
 }
 const review=$id('studioReview'),status=$id('studioReviewStatus');
 if(review){review.value=read('pga30_studio_review','');if(review.value&&status)status.textContent='Saved on this device.';
  $id('studioSaveReview')?.addEventListener('click',()=>{const ok=write('pga30_studio_review',review.value);if(status)status.textContent=ok?'Review saved on this device.':'Storage is unavailable in this browser.'});
  $id('studioClearReview')?.addEventListener('click',()=>{review.value='';try{localStorage.removeItem('pga30_studio_review')}catch{}if(status)status.textContent='Review cleared.'});
 }
})();





// V5.0 — subtle pointer-based dimensional cards; touch devices keep static accessible layouts.
(()=>{const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;const fine=window.matchMedia('(pointer:fine)').matches;if(reduce||!fine)return;document.querySelectorAll('[data-tilt]').forEach(el=>{let rect;const move=e=>{rect=rect||el.getBoundingClientRect();const x=(e.clientX-rect.left)/rect.width-.5;const y=(e.clientY-rect.top)/rect.height-.5;el.style.transform=`perspective(1100px) rotateX(${(-y*4).toFixed(2)}deg) rotateY(${(x*5).toFixed(2)}deg) translateY(-2px)`};const reset=()=>{rect=null;el.style.transform=''};el.addEventListener('pointermove',move);el.addEventListener('pointerleave',reset);el.addEventListener('pointercancel',reset)})})();


// V5.5 — unified navigation, searchable page index and accessible mobile workspace.
(()=>{
 const side=document.getElementById('sidebar');
 const nav=side?.querySelector('nav');
 if(!nav) return;
 const links=[...nav.querySelectorAll(':scope > a')];
 const groups=[
  ['START HERE', ['index.html','dashboard.html','about.html','contact.html']],
  ['PROJECTS', ['projects.html','skyline.html','case-study.html','roadmap.html','timeline.html','milestones.html','achievements.html','updates.html','now.html']],
  ['CREATOR WORKSPACE', ['studio.html','lab.html','playground.html','journal.html','journal-room.html','field-notes.html','learning.html','principles-lab.html']],
  ['DISCOVER', ['gallery.html','launchpad.html','experience.html','universe.html','observatory.html','archive.html','community.html','concierge.html','atelier.html','garage.html','channel.html']],
  ['TOOLS & SUPPORT', ['pa.html','vault.html','terminal.html','resources.html','faq.html','principles.html','settings.html']]
 ];
 const current=location.pathname.split('/').pop()||'index.html';
 const fragment=document.createDocumentFragment();
 const searchWrap=document.createElement('div');searchWrap.className='pga55-nav-search';
 const search=document.createElement('input');search.type='search';search.placeholder='Find a destination…';search.setAttribute('aria-label','Filter navigation links');search.autocomplete='off';searchWrap.append(search);fragment.append(searchWrap);
 const byHref=new Map(links.map(a=>[a.getAttribute('href'),a]));
 groups.forEach(([label,hrefs],i)=>{
  const section=document.createElement('section');section.className='pga55-nav-group';
  const heading=document.createElement('button');heading.type='button';heading.className='pga55-nav-heading';heading.setAttribute('aria-expanded',String(i===0||hrefs.includes(current)));heading.innerHTML=`<span>${label}</span><span aria-hidden="true">⌄</span>`;
  const list=document.createElement('div');list.className='pga55-nav-items';list.hidden=!(i===0||hrefs.includes(current));
  hrefs.forEach(href=>{const a=byHref.get(href);if(a){a.classList.toggle('active',href===current);list.append(a);byHref.delete(href)}});
  heading.addEventListener('click',()=>{const open=heading.getAttribute('aria-expanded')!=='true';heading.setAttribute('aria-expanded',String(open));list.hidden=!open});
  section.append(heading,list);fragment.append(section);
 });
 if(byHref.size){const section=document.createElement('section');section.className='pga55-nav-group';const heading=document.createElement('button');heading.type='button';heading.className='pga55-nav-heading';heading.textContent='MORE';heading.setAttribute('aria-expanded','false');const list=document.createElement('div');list.className='pga55-nav-items';list.hidden=true;for(const a of byHref.values())list.append(a);heading.addEventListener('click',()=>{const open=heading.getAttribute('aria-expanded')!=='true';heading.setAttribute('aria-expanded',String(open));list.hidden=!open});section.append(heading,list);fragment.append(section)}
 nav.replaceChildren(fragment);
 search.addEventListener('input',()=>{const q=search.value.trim().toLowerCase();nav.querySelectorAll('.pga55-nav-group').forEach(group=>{let visible=0;group.querySelectorAll('.pga55-nav-items a').forEach(a=>{const show=!q||a.textContent.toLowerCase().includes(q);a.hidden=!show;if(show)visible++});group.hidden=visible===0;if(q){group.querySelector('.pga55-nav-items').hidden=false;group.querySelector('.pga55-nav-heading').setAttribute('aria-expanded','true')}})});
 // Build one consistent command palette from the actual page navigation on every page.
 let modal=document.getElementById('commandModal');
 if(!modal){modal=document.createElement('div');modal.id='commandModal';modal.className='command-modal';modal.setAttribute('role','dialog');modal.setAttribute('aria-modal','true');modal.setAttribute('aria-label','Quick navigation');modal.innerHTML='<div class="command-inner"><div class="modal-top"><b>QUICK NAVIGATION</b><button type="button" id="closeCommand" aria-label="Close quick navigation">×</button></div><input class="field" id="commandSearch" type="search" placeholder="Search all destinations…"><div id="commandLinks"></div><small>ESC to close · CTRL/CMD + K to open</small></div>';document.body.append(modal)}
 const linksBox=modal.querySelector('#commandLinks');
 if(linksBox){linksBox.replaceChildren();links.forEach(a=>{const copy=document.createElement('a');copy.href=a.getAttribute('href');copy.innerHTML=`<span aria-hidden="true">${a.querySelector('span')?.textContent||'↗'}</span>${a.textContent.trim()}<b aria-hidden="true">↗</b>`;linksBox.append(copy)})}
 const input=modal.querySelector('#commandSearch');
 const closeBtn=modal.querySelector('#closeCommand');
 const open=()=>{modal.classList.add('open');if(input){input.value='';linksBox?.querySelectorAll('a').forEach(a=>a.hidden=false);setTimeout(()=>input.focus(),30)}};
 const close=()=>modal.classList.remove('open');
 let launcher=document.getElementById('commandLaunch');
 if(!launcher){launcher=document.createElement('button');launcher.type='button';launcher.id='commandLaunch';launcher.className='pga55-quick';launcher.textContent='⌕ Quick jump';document.querySelector('.topbar')?.append(launcher)}
 launcher.addEventListener('click',open);closeBtn?.addEventListener('click',close);modal.addEventListener('click',e=>{if(e.target===modal)close()});
 input?.addEventListener('input',()=>{const q=input.value.trim().toLowerCase();linksBox?.querySelectorAll('a').forEach(a=>a.hidden=!a.textContent.toLowerCase().includes(q))});
 document.addEventListener('keydown',e=>{if(e.key==='Escape')close();if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();open()}});
 // Keep the dock search useful on every page, including pages without the legacy palette.
 document.getElementById('dockSearch')?.addEventListener('click',open);
 // Record page visits locally for browser history only; never transmit this data.
 try{const key='pga55_recent_pages';let recent=JSON.parse(localStorage.getItem(key)||'[]');if(!Array.isArray(recent))recent=[];recent=[current,...recent.filter(x=>x!==current)].slice(0,5);localStorage.setItem(key,JSON.stringify(recent))}catch{}
})();
