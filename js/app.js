const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const menu=$('#menuBtn'),side=$('#sidebar');if(menu&&side){menu.addEventListener('click',()=>{const o=side.classList.toggle('open');menu.setAttribute('aria-expanded',String(o));menu.textContent=o?'✕ Close':'☰ Menu'});document.addEventListener('click',e=>{if(innerWidth<=780&&side.classList.contains('open')&&!side.contains(e.target)&&!menu.contains(e.target)){side.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.textContent='☰ Menu'}})}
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
const pageMap={universe:'universe.html',home:'index.html',dashboard:'dashboard.html',projects:'projects.html',roadmap:'roadmap.html',now:'now.html',gallery:'gallery.html',milestones:'milestones.html',updates:'updates.html','idea lab':'lab.html',lab:'lab.html',playground:'playground.html',journal:'journal.html',learning:'learning.html',resources:'resources.html',principles:'principles.html',faq:'faq.html',about:'about.html',pa:'pa.html',assistant:'pa.html',vault:'vault.html',terminal:'terminal.html',contact:'contact.html',settings:'settings.html'};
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

// P.A. assistant — online AI when configured, transparent offline fallback.
const paChat=$('#paChat'),paInput=$('#paInput');
const paHistory=[];
const PA_IDENTITY = {
 creator: 'I was created by PruthvikGana.',
 owner: 'My owner is Pruthvik Gowda M.',
 purpose: 'I work for Pruthvik and help visitors of PRUTHVIKGANA.COM.'
};
function localPaReply(q){
 const s=q.toLowerCase();
 const identity=[];
 if(/who (made|created|built) you|your creator|who is your creator/.test(s))identity.push(PA_IDENTITY.creator);
 if(/who (is )?(your )?owner|who owns you/.test(s))identity.push(PA_IDENTITY.owner);
 if(/who do you work for|whom do you work for|who are you working for|your purpose|what is your purpose/.test(s))identity.push(PA_IDENTITY.purpose);
 if(identity.length)return identity.join(' ');
 if(/^remember\s*:/i.test(q)){const note=q.replace(/^remember\s*:/i,'').trim();try{localStorage.setItem('pga25_pa_notes',note)}catch{}return note?'Saved that note on this device.':'Add a note after remember:.'}
 if(/what do you remember/.test(s)){let note='';try{note=localStorage.getItem('pga25_pa_notes')||''}catch{}return note?'Your saved local note: '+note:'I do not have a saved note on this device yet.'}
 if(/forget memory|clear memory/.test(s)){try{localStorage.removeItem('pga25_pa_notes')}catch{}return 'Your saved local note has been cleared from this browser.'}
 return null;
}
function addPaMessage(who,text){
 if(!paChat)return null;
 const d=document.createElement('div');d.className='pa-message '+who;
 const b=document.createElement('b');b.textContent=who==='user'?'YOU':'P.A.';
 const p=document.createElement('p');p.textContent=text;d.append(b,p);paChat.appendChild(d);paChat.scrollTop=paChat.scrollHeight;return p;
}
async function paReply(q){
 const local=localPaReply(q);if(local)return local;
 const endpoint=(window.PA_CONFIG&&window.PA_CONFIG.endpoint||'').trim();
 if(!endpoint)return 'P.A. is currently in offline mode. The AI backend has not been connected yet. I can still identify my creator, owner and purpose, and handle saved notes. Once the secure backend endpoint is configured, I can answer general questions.';
 try{
  const response=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({messages:[...paHistory,{role:'user',content:q}].slice(-10)})});
  const data=await response.json().catch(()=>({}));
  if(!response.ok)throw new Error(data.error||`Backend returned ${response.status}`);
  if(typeof data.reply!=='string'||!data.reply.trim())throw new Error('The AI returned an empty answer.');
  return data.reply.trim();
 }catch(err){
  console.warn('P.A. backend unavailable:',err);
  return 'I could not reach my AI service right now. Please check the backend connection and try again. Your message has not been saved to a server.';
 }
}
async function sendPa(q){
 const text=q.trim();if(!text)return;
 addPaMessage('user',text);
 const placeholder=addPaMessage('bot','Thinking…');
 const answer=await paReply(text);
 if(placeholder)placeholder.textContent=answer;
 // Keep a short in-memory conversation; it is cleared when the page is reloaded.
 if(!/^(remember\s*:|what do you remember|forget memory|clear memory)/i.test(text)){
  paHistory.push({role:'user',content:text},{role:'assistant',content:answer});
  if(paHistory.length>12)paHistory.splice(0,paHistory.length-12);
 }
}
$('#paForm')?.addEventListener('submit',e=>{e.preventDefault();const q=paInput.value;paInput.value='';sendPa(q);paInput.focus()});
$$('[data-pa]').forEach(b=>b.addEventListener('click',()=>sendPa(b.dataset.pa)));
$('#paClear')?.addEventListener('click',()=>{paChat.innerHTML='';paHistory.length=0;addPaMessage('bot','Chat cleared. I was created by PruthvikGana, owned by Pruthvik Gowda M, and I work for Pruthvik and visitors of PRUTHVIKGANA.COM. What would you like to ask?')});
if(paInput&&sessionStorage.getItem('pa_prefill')){paInput.value=sessionStorage.getItem('pa_prefill');sessionStorage.removeItem('pa_prefill');paInput.focus()}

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
 // P.A. notes are stored locally; never represented as real AI memory.
 const memory=$id('paMemory'),status=$id('paMemoryStatus');
 if(memory){memory.value=safeGet('pga25_pa_notes','');$id('savePaMemory')?.addEventListener('click',()=>{safeSet('pga25_pa_notes',memory.value.trim());if(status)status.textContent='Saved on this device.'});$id('clearPaMemory')?.addEventListener('click',()=>{memory.value='';safeSet('pga25_pa_notes','');if(status)status.textContent='Local notes cleared.'})}
 // P.A. recognises note-memory commands, but still uses prepared local responses.
 const oldReply=window.paReply;
 const paBox=$id('paInput');
 if(paBox){const form=$id('paForm');form?.addEventListener('submit',()=>{const q=paBox.value.trim();if(/^remember\s*:/i.test(q)){safeSet('pga25_pa_notes',q.replace(/^remember\s*:/i,'').trim());setTimeout(()=>{if(status)status.textContent='Saved on this device.'},0)}if(/what do you remember/i.test(q)){const note=safeGet('pga25_pa_notes','');setTimeout(()=>{const chat=$id('paChat');if(chat&&note){const d=document.createElement('div');d.className='pa-message bot';d.innerHTML='<b>P.A.</b><p></p>';d.querySelector('p').textContent='Your saved local note: '+note;chat.appendChild(d)}},0)}},{capture:true})}
 // Keyboard shortcut for the quick navigator works on mobile keyboards too.
 document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();$id('commandLaunch')?.click()}});
})();
