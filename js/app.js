(() => {
const clock=document.getElementById('clock');
function tick(){if(clock)clock.textContent=new Intl.DateTimeFormat(undefined,{hour:'2-digit',minute:'2-digit',second:'2-digit'}).format(new Date())}
tick();setInterval(tick,1000);
const side=document.getElementById('sidebar'),menu=document.getElementById('menuBtn');
if(menu&&side){menu.onclick=()=>side.classList.toggle('open');document.addEventListener('click',e=>{if(innerWidth<701&&side.classList.contains('open')&&!side.contains(e.target)&&!menu.contains(e.target))side.classList.remove('open')})}
const drive=document.getElementById('driveBtn');
if(drive)drive.onclick=()=>{drive.disabled=true;drive.textContent='CONNECTING...';const s=document.getElementById('driveStatus');if(s)s.textContent='Granting access for a permitted user by Pruthvik Gowda...';setTimeout(()=>location.href='https://drive.google.com/drive/folders/1MFC_ylmxAJYZfHXBTwfefOljXfZl_bll',1300)};
const form=document.getElementById('terminalForm'),input=document.getElementById('command'),out=document.getElementById('output');
if(form)form.onsubmit=e=>{e.preventDefault();let c=input.value.trim().toLowerCase();if(!c)return;let line=document.createElement('p');line.textContent='guest@pruthvikgana:~$ '+c;out.append(line);let answers={help:'Commands: help, about, status, projects, clear',about:'PRUTHVIKGANA.COM — personal portal by Pruthvik Gowda.',status:'SYSTEM ONLINE :: MODULES READY.',projects:'SKYLINE ROLEPLAY · PRUTHVIKGANA.COM'};if(c==='clear')out.innerHTML='';else{let r=document.createElement('p');r.textContent=answers[c]||'Command not found. Type help.';out.append(r)}input.value=''};
const reduce=document.getElementById('reduceMotion');if(reduce){reduce.checked=localStorage.getItem('pg-reduce-motion')==='true';document.body.classList.toggle('reduce-motion',reduce.checked);reduce.onchange=()=>{document.body.classList.toggle('reduce-motion',reduce.checked);localStorage.setItem('pg-reduce-motion',String(reduce.checked))}}
})();
