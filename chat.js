/* Friends chat. Sign in with Google, share your code, add friends, and chat in a room named with both first names. Messages stay until someone deletes the conversation.
   Loaded by index.html when /chat is opened. Upload it next to index.html. */
(function(){
'use strict';
const HOUR=36e5,MAXG=5,GMAX=20;
const CSS=`
.ch{max-width:760px;margin:0 auto;padding:6px 0 48px;font:16px/1.55 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;color:var(--tx)}
.ch *{box-sizing:border-box}
.ch .chk{font:700 13px system-ui,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:var(--ac);margin:18px 0 0}
.ch h1{font:700 40px/1.08 Georgia,"Times New Roman",serif;margin:6px 0 10px;letter-spacing:-.01em}
.ch .chd{font:20px/1.4 Georgia,serif;color:var(--mu);margin:0 0 22px}
.ch h2{font:700 22px Georgia,serif;margin:30px 0 4px;padding-top:12px;border-top:1px solid var(--ln)}
.ch h2 small{font:600 14px system-ui,sans-serif;color:var(--mu);margin-left:8px}
.ch button,.ch select,.ch textarea,.ch input{font:inherit}
.chcall{margin:10px 0}.cin{display:flex;align-items:center;gap:10px;flex-wrap:wrap;padding:10px 12px;border:1px solid var(--ln);border-radius:10px}.cin>span:nth-child(2){flex:1;min-width:140px}.cdot{width:11px;height:11px;border-radius:50%;background:#c58a00;flex:none}.cdot.on{background:#1b7f3b}.cdot.ring{background:#c70000;animation:cpulse 1s infinite}@keyframes cpulse{50%{transform:scale(1.6);opacity:.5}}
.chcodeb{border-top:1px solid var(--ln);margin-top:14px}.chcin{display:flex;gap:8px;margin-top:10px}.chcin input{flex:1;min-width:0;padding:10px 12px;border:1px solid var(--ln);border-radius:8px;background:var(--bg);color:var(--tx);font-size:16px}.chcodebox{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:0 0 10px}.chcodebox b{font:700 19px ui-monospace,Menlo,monospace;word-break:break-all}
.chb{display:inline-flex;align-items:center;justify-content:center;gap:6px;background:var(--nv);color:#fff;border:1px solid var(--nv);border-radius:999px;padding:11px 22px;font:700 15px system-ui,sans-serif;cursor:pointer;text-decoration:none}
.chb:hover{background:#ffd900;border-color:#ffd900;color:#052962}
.chb:disabled{opacity:.45;cursor:default;background:var(--nv);color:#fff}
.chb.g{background:transparent;color:var(--tx);border-color:var(--ln);padding:8px 16px;font-size:14px}
.chb.g:hover{border-color:var(--tx);background:transparent;color:var(--tx)}
.chb.r{background:transparent;color:var(--ac);border-color:var(--ac);padding:8px 16px;font-size:14px}
.chb.r:hover{background:var(--ac);color:#fff}
.chgrid{display:grid;grid-template-columns:1fr 1fr;gap:16px}
@media(max-width:620px){.chgrid{grid-template-columns:1fr}.ch h1{font-size:32px}}
.chcard{border-top:4px solid var(--nv);padding:12px 0 6px}
.chcard.gr{border-top-color:#ffd900}
.chcard h3{font:700 22px/1.15 Georgia,serif;margin:0 0 6px}
.chcard p{margin:0 0 12px;color:var(--mu);font-size:15px}
.chcard input{width:100%;padding:10px 12px;margin:0 0 10px;border:1px solid var(--ln);border-radius:4px;background:var(--bg);color:var(--tx)}
.chrow{display:flex;align-items:center;gap:12px;padding:12px 0;border-bottom:1px solid var(--ln)}
.chrow .t{flex:1;min-width:0}.chrow b{display:block;font:700 17px Georgia,serif;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.chrow span{font-size:13px;color:var(--mu)}
.chbadge{font:700 11px system-ui,sans-serif;letter-spacing:.06em;text-transform:uppercase;border:1px solid var(--ln);padding:3px 7px;border-radius:3px;color:var(--mu)}
.chnote{border-left:4px solid var(--ac);padding:8px 12px;margin:14px 0;background:color-mix(in srgb,var(--ac) 7%,var(--bg));font-size:15px}
.chst{display:flex;align-items:center;gap:8px;font:600 14px system-ui,sans-serif;color:var(--mu);margin:6px 0}
.chst i{width:10px;height:10px;border-radius:50%;background:#999;display:inline-block}.chst.on i{background:#2e9e5b}.chst.wait i{background:#e5a100}
.chbox{border:1px solid var(--ln);border-top:4px solid var(--nv);padding:14px;margin:12px 0}
.chbox input{width:100%;padding:10px;border:1px solid var(--ln);border-radius:4px;background:var(--bg);color:var(--tx);font:14px ui-monospace,monospace}
.chlog{height:min(54vh,480px);overflow-y:auto;border:1px solid var(--ln);padding:12px;display:flex;flex-direction:column;gap:8px;background:color-mix(in srgb,var(--tx) 3%,var(--bg))}
.chlog .e{margin:auto;color:var(--mu);text-align:center;font-size:15px;max-width:340px}
.chm{max-width:84%;padding:9px 12px;border-radius:12px;word-wrap:break-word;overflow-wrap:anywhere;white-space:pre-wrap}
.chm.mn{align-self:flex-end;background:var(--nv);color:#fff;border-bottom-right-radius:3px}
.chm.th{align-self:flex-start;border:1px solid var(--ln);background:var(--bg);border-bottom-left-radius:3px}
.chm .w{display:block;font:700 12px system-ui,sans-serif;color:var(--ac);margin-bottom:2px}
.chm small{display:block;font:12px system-ui,sans-serif;opacity:.75;margin-top:3px;white-space:normal}
.chc{display:flex;gap:8px;margin-top:10px;align-items:flex-end}
.chc textarea{flex:1;min-height:46px;max-height:130px;resize:none;padding:11px;border:1px solid var(--ln);border-radius:8px;background:var(--bg);color:var(--tx)}
.chn{font:13px/1.45 system-ui,sans-serif;color:var(--mu);margin:10px 0}
.chq{border-bottom:1px solid var(--ln);padding:10px 0}.chq summary{cursor:pointer;font-weight:700}.chq p{margin:8px 0 0;color:var(--mu)}
.chl{padding-left:20px}.chl li{margin:7px 0}
.chbar{display:flex;gap:10px;align-items:center;justify-content:space-between;flex-wrap:wrap}
.chs{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0}
.chwho{display:flex;gap:10px;align-items:center;justify-content:space-between;flex-wrap:wrap;border-bottom:1px solid var(--ln);padding:8px 0;margin-bottom:6px;font-size:14px;color:var(--mu)}.chwho b{color:var(--tx)}.chwho code{font:600 13px ui-monospace,monospace;background:color-mix(in srgb,var(--tx) 7%,var(--bg));padding:2px 6px;border-radius:3px}
.chgate{max-width:460px;border-top:4px solid #ffd900;padding-top:14px}#ch-g{min-height:48px;margin:16px 0}
.ch [hidden]{display:none!important}
.chmy{display:flex;flex-wrap:wrap;align-items:center;gap:10px;border-top:4px solid #ffd900;padding:12px 0 6px;margin:6px 0 14px}.chmy b{font:700 28px ui-monospace,Menlo,monospace;letter-spacing:.04em}.chmy span{flex-basis:100%;color:var(--mu);font-size:14px}
.chadd{display:flex;gap:8px;margin:10px 0}.chadd input{flex:1;min-width:0;padding:11px 12px;border:1px solid var(--ln);border-radius:4px;background:var(--bg);color:var(--tx);font:700 16px ui-monospace,Menlo,monospace;text-transform:uppercase}.chadd input::placeholder{text-transform:none;font-weight:400}
.chrow .t i{font-style:normal;font-size:13px;color:var(--mu);display:block}.chok{border-left:4px solid #2e9e5b;padding:8px 12px;margin:14px 0;font-size:15px}
.chi{flex:none;width:44px;height:44px;border-radius:50%;border:1px solid var(--ln);background:var(--bg);color:var(--tx);display:inline-flex;align-items:center;justify-content:center;cursor:pointer;padding:0}
.chi:hover{background:#ffd900;border-color:#ffd900;color:#052962}.chi svg{width:20px;height:20px}
.chrec{display:flex;align-items:center;gap:10px;margin-top:10px;padding:8px 12px;border:1px solid var(--ac);border-radius:999px;color:var(--ac);font:700 14px system-ui,sans-serif}
.chrec i{width:10px;height:10px;border-radius:50%;background:var(--ac);animation:chp 1s infinite}@keyframes chp{50%{opacity:.25}}
.chrec .tm{flex:1}.chrec button{border-radius:999px;padding:7px 14px;font:700 13px system-ui,sans-serif;cursor:pointer;border:1px solid var(--ac);background:transparent;color:var(--ac)}.chrec button.go{background:var(--ac);color:#fff}
.chf{display:flex;flex-direction:column;gap:6px;min-width:190px}
.chf .fn{font-weight:700;overflow-wrap:anywhere}.chf .fs{font:12px system-ui,sans-serif;opacity:.8}
.chf button{align-self:flex-start;border-radius:999px;padding:7px 14px;font:700 13px system-ui,sans-serif;cursor:pointer;border:1px solid currentColor;background:transparent;color:inherit}
.chf audio{width:100%;max-width:260px;height:36px}.chf img{max-width:100%;max-height:260px;border-radius:6px;display:block}
.chnick{display:flex;gap:8px;align-items:center;margin:8px 0;font-size:14px;color:var(--mu)}.chnick input{flex:1;padding:7px 10px;border:1px solid var(--ln);border-radius:4px;background:var(--bg);color:var(--tx)}
`;
const SH={fb:'<path d="M13.5 22v-8h2.7l.5-3.3h-3.2V8.6c0-.9.3-1.6 1.7-1.6h1.6V4.1C16.4 4 15.5 4 14.4 4 12 4 10.3 5.5 10.3 8.2v2.5H7.5V14h2.8v8z"/>',x:'<path d="M18.2 3h3.1l-6.8 7.8L22.5 21h-6.3l-4.9-6.4L5.6 21H2.5l7.3-8.3L2 3h6.4l4.4 5.9zm-1.1 16.2h1.7L7.3 4.7H5.5z"/>',wa:'<path d="M12 2a10 10 0 0 0-8.6 15L2 22l5.2-1.4A10 10 0 1 0 12 2zm5.2 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.2-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.8 0-1.3.7-2 1-2.3.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 1.9c.1.1.1.3 0 .5l-.3.5-.4.4c-.1.1-.3.3-.1.5.2.3.7 1.2 1.5 1.9 1 .9 1.9 1.2 2.2 1.3.3.1.4.1.6-.1l.8-1c.2-.2.3-.2.5-.1l1.8.9c.2.1.4.2.4.3.1.2.1.8-.1 1.5z"/>'};
const B64=u=>{let s='';u=new Uint8Array(u);for(let i=0;i<u.length;i++)s+=String.fromCharCode(u[i]);return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')};
const UB64=t=>{t=t.replace(/-/g,'+').replace(/_/g,'/');while(t.length%4)t+='=';const s=atob(t),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return u};
const rid=n=>B64(crypto.getRandomValues(new Uint8Array(n)));
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const ls={get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}},del(k){try{localStorage.removeItem(k)}catch(e){}}};
const nameEnc=n=>B64(new TextEncoder().encode(n.slice(0,40)));
const nameDec=t=>{try{return new TextDecoder().decode(UB64(t))}catch(e){return 'Group'}};
function parseHash(){
 const h=location.hash||'';let m=h.match(/^#([A-Za-z0-9_-]{16,64})\.([A-Za-z0-9_-]{43})$/);if(m)return{k:'p',room:m[1],key:m[2]};
 m=h.match(/^#g:([A-Za-z0-9_-]{16,64})\.([A-Za-z0-9_-]{43})(?:\.([A-Za-z0-9_-]*))?$/);if(m)return{k:'g',room:m[1],key:m[2],name:m[3]?nameDec(m[3]):'Group'};return null}
const hashOf=e=>e.k==='g'?'#g:'+e.r+'.'+e.key+'.'+nameEnc(e.n||'Group'):'#'+e.r+'.'+e.key;
/* ---- Chat code: thesujankhadka + 10 letters and numbers. The room and the secret key are both made from the code in the browser, so the code never goes to the server. ---- */
const CP='thesujankhadka',CA='abcdefghjkmnpqrstuvwxyz23456789';
function codeNew(){let o='';while(o.length<10){const r=crypto.getRandomValues(new Uint8Array(16));for(const n of r){if(n<248&&o.length<10)o+=CA[n%31]}}return CP+'-'+o.slice(0,5)+'-'+o.slice(5)}
function codeNorm(t){t=String(t||'').toLowerCase().replace(/[^a-z0-9]/g,'');if(t.slice(0,CP.length)!==CP)return null;const r=t.slice(CP.length);if(r.length!==10||![...r].every(c=>CA.includes(c)))return null;return CP+'-'+r.slice(0,5)+'-'+r.slice(5)}
async function codeKeys(c){const b=await crypto.subtle.importKey('raw',new TextEncoder().encode(c),'PBKDF2',false,['deriveBits']);const o=new Uint8Array(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:new TextEncoder().encode('sk-chat-code-v1'),iterations:300000},b,384));return{room:B64(o.slice(0,16)),key:B64(o.slice(16))}}
function chats(){const now=Date.now();const a=ls.get('sk_chats',[]).filter(e=>e&&e.r&&e.key);ls.set('sk_chats',a);return a}
function saveChat(e){const a=chats().filter(x=>x.r!==e.r);a.unshift(e);ls.set('sk_chats',a)}
function dropChat(r){ls.set('sk_chats',chats().filter(x=>x.r!==r));ls.del('skm_'+r);ls.del('sk_code_'+r)}
let S=null,tick=0;
function dispose(){if(hubT){clearInterval(hubT);hubT=0}try{callEnd(1)}catch(e){}RING=null;if(S){if(S.rec){try{S.rec.rc.stop();S.rec.st.getTracks().forEach(t=>t.stop())}catch(e){}clearInterval(S.rec.tm)}for(const m of S.msgs.values())if(m.url)URL.revokeObjectURL(m.url);S.stop=true;try{S.ws&&S.ws.close()}catch(e){}}S=null;if(tick){clearInterval(tick);tick=0}}
function left(ms){const s=Math.max(0,Math.ceil(ms/1000));if(s>=3600)return Math.ceil(s/3600)+' h';if(s>=60)return Math.ceil(s/60)+' min';return s+' s'}
function days(ms){const d=Math.max(0,Math.ceil(ms/864e5));return d+(d===1?' day':' days')}

window.chatPg=function(){
 document.title='Chat with friends — The Sujan Khadka';
 if(!document.getElementById('chat-css')){const s=document.createElement('style');s.id='chat-css';s.textContent=CSS;document.head.appendChild(s)}
 return '<div class="ch" id="ch"></div>'};
const CFG={loaded:false,gid:''};
let MEM=null; // the sign-in is also kept in memory and sessionStorage, so it still works when a browser blocks saved site data
const keepSess=u=>{MEM=u;ls.set('sk_cu',u);try{sessionStorage.setItem('sk_cu',JSON.stringify(u))}catch(e){}};
const dropSess=()=>{MEM=null;ls.del('sk_cu');try{sessionStorage.removeItem('sk_cu')}catch(e){}};
const sess=()=>{let u=ls.get('sk_cu',null)||MEM;if(!u){try{u=JSON.parse(sessionStorage.getItem('sk_cu'))}catch(e){}}if(u&&u.token&&u.exp>Date.now())return u;if(u)dropSess();return null};
let FR=null,hubT=0;
async function fapi(a,x){const u=sess();if(!u)return{error:'auth'};try{const r=await fetch('/api/friends',{method:'POST',headers:{'content-type':'application/json',authorization:'Bearer '+u.token},body:JSON.stringify(Object.assign({a},x||{}))});const j=await r.json().catch(()=>({}));if(r.status===401){dropSess();return{error:'auth'}}if(!r.ok)return{error:j.error||'Something went wrong. Try again.'};return j}catch(e){return{error:'No connection. Try again.'}}}
function loadGis(){return new Promise((ok,no)=>{if(window.google&&google.accounts&&google.accounts.id)return ok();const s=document.createElement('script');s.src='https://accounts.google.com/gsi/client';s.async=true;s.onload=()=>ok();s.onerror=()=>no();document.head.appendChild(s)})}
async function gate(root,msg){
 root.innerHTML=`<div class="chk">Chat</div><h1>Sign in to chat</h1><p class="chd">Sign in with your Google account to get your chat code and chat with friends.</p>
 <div class="chgate"><b>Why sign in?</b><ol class="chl"><li>You get your own chat code to share with friends.</li><li>Your friends and chats follow you to every phone and computer.</li><li>Rude or abusive people cannot hide behind a fresh browser.</li></ol>
 ${msg?'<div class="chnote">'+esc(msg)+'</div>':''}<div id="ch-g"><span class="chn">Loading Google sign-in…</span></div>
 <details class="chn"><summary>Google opens but I come back here?</summary><p class="chn">Allow pop-ups and cookies for this site. In Brave, tap the lion icon and turn Shields off for this site, then try again. Using Chrome also works. Make sure you are not in a private window.</p></details>
 <p class="chn">We keep your first name and a scrambled ID made from your account. We never show or store your email.</p></div>`;
 try{await loadGis();google.accounts.id.initialize({client_id:CFG.gid,callback:onCred,ux_mode:'popup'});$('ch-g').textContent='';google.accounts.id.renderButton($('ch-g'),{theme:'outline',size:'large',shape:'pill',text:'continue_with',width:280})}
 catch(e){const g=$('ch-g');if(g)g.innerHTML='<div class="chnote">Google sign-in could not load. Check your connection and refresh.</div>'}
}
async function onCred(r){
 const g0=$('ch-g');if(g0)g0.innerHTML='<span class="chn">Signing you in…</span>';
 try{const x=await fetch('/api/chat-login',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({credential:r.credential})});const j=await x.json().catch(()=>({}));
  if(!x.ok||!j.token){const root=$('ch');if(root)gate(root,j.error||'Sign-in failed ('+x.status+'). Please try again.');return}
  keepSess({token:j.token,uid:j.uid,name:j.name,exp:j.exp});
  if($('ch'))route();else location.href='/chat'}
 catch(e){const root=$('ch');if(root)gate(root,'Sign-in could not be completed. Check your connection and try again.')}
}
window.chatInit=function(){
 window.onhashchange=()=>{if($('ch'))route()};
 route();
};
async function route(){
 dispose();const root=$('ch');if(!root)return;
 if(!CFG.loaded){try{const j=await (await fetch('/api/chat-config')).json();CFG.gid=j.gid||''}catch(e){}CFG.loaded=true;if(!$('ch'))return}
 if(!CFG.gid){root.innerHTML='<div class="chk">Chat</div><h1>Chat is not available</h1><p class="chd">Sign-in is not set up yet. Please try again later.</p>';return}
 if(!sess()){gate(root);return}
 const m=(location.hash||'').match(/^#f:(u[0-9a-f]{24})$/);
 if(m){friendRoom(root,m[1]);return}
 const old=parseHash();if(old){history.replaceState(null,'','/chat');hub(root,'Link and code chats have been replaced by friends. Add your friend with their code below.');return}
 hub(root);
}
/* ---------------- hub ---------------- */
function who(){const u=sess();return u?`<div class="chwho"><span>Signed in${u.name?' as <b>'+esc(u.name)+'</b>':''}${FR&&FR.code?' · Your code <code>'+esc(FR.code)+'</code>':''}</span><button class="chb g" id="ch-out" type="button">Sign out</button></div>`:''}
async function hub(root,notice,ok){
 const first=!FR;
 if(first)root.innerHTML='<div class="chk">Chat</div><h1>Friends</h1><p class="chn">Loading…</p>';
 const j=await fapi('me');if(!$('ch')||root!==$('ch'))return;
 if(j.error==='auth'){gate(root,'Please sign in again.');return}
 if(j.error){root.innerHTML='<div class="chk">Chat</div><h1>Friends</h1><div class="chnote">'+esc(j.error)+'</div><button class="chb" id="ch-retry" type="button">Try again</button>';$('ch-retry').onclick=()=>hub(root);return}
 FR=j;try{await keySync()}catch(e){notice=notice||'This browser cannot make chat keys. Try Chrome or Brave, and turn off private browsing.'}
 draw2(root,notice,ok);
 if(!hubT)hubT=setInterval(async()=>{if(!$('ch')||!$('ch-friends')){clearInterval(hubT);hubT=0;return}if(document.activeElement&&document.activeElement.id==='ch-add-in')return;const x=await fapi('me');if(x&&!x.error&&$('ch-friends')){const a=JSON.stringify([FR.friends,FR.inc,FR.out]),o=FR.other;FR=x;await keySync().catch(()=>{});if(a!==JSON.stringify([x.friends,x.inc,x.out]))draw2($('ch'))}},15000);
}
function draw2(root,notice,ok){
 const f=FR,me=esc(f.name),share='Add me on The Sujan Khadka chat. My code is '+f.code+' at https://sujankumarkhadka.com.np/chat';
 root.innerHTML=`<div class="chk">Chat</div><h1>Friends</h1>
 <p class="chd">Share your code, add a friend with theirs, and chat in your own room.</p>
 ${who()}
 ${FR&&FR.other?'<div class="chnote">'+esc(OTHER)+' <button class="chb" id="ch-usehere" type="button" style="margin-top:8px">Use this phone for chat</button></div>':''}
 ${notice?'<div class="chnote">'+esc(notice)+'</div>':''}${ok?'<div class="chok">'+esc(ok)+'</div>':''}
 <div id="ch-friends">
 <div class="chk" style="margin:0">Your code</div>
 <div class="chmy"><b>${esc(f.code)}</b><button class="chb g" id="ch-cp" type="button">Copy code</button><button class="chb g" id="ch-sh" type="button">Share…</button><span>Send this code to a friend. They type it below to send you a request.</span></div>
 <div class="chk" style="margin:0">Add a friend</div>
 <div class="chadd"><input id="ch-add-in" placeholder="Friend's code, like SK-AB12-CD34" maxlength="14" autocapitalize="characters" autocomplete="off" autocorrect="off" spellcheck="false" aria-label="Friend's code"><button class="chb" id="ch-add" type="button">Send request</button></div>
 ${f.inc.length?'<h2>Requests<small>'+f.inc.length+'</small></h2>'+f.inc.map(x=>`<div class="chrow"><div class="t"><b>${esc(x.n)}</b><i>wants to be your friend</i></div><button class="chb" data-acc="${x.u}" type="button">Accept</button><button class="chb g" data-dec="${x.u}" type="button">Decline</button></div>`).join(''):''}
 ${f.out.length?'<h2>Waiting<small>'+f.out.length+'</small></h2>'+f.out.map(x=>`<div class="chrow"><div class="t"><b>${esc(x.n)}</b><i>has not accepted yet</i></div><button class="chb g" data-can="${x.u}" type="button">Cancel</button></div>`).join(''):''}
 <h2>Your friends<small>${f.friends.length}</small></h2>
 ${f.friends.length?f.friends.map(x=>`<div class="chrow"><div class="t"><b>${me} &amp; ${esc(x.n)}</b><i>Your room with ${esc(x.n)}</i></div><button class="chb" data-open="${x.u}" type="button">Open</button><button class="chb r" data-rm="${x.u}" data-n="${esc(x.n)}" type="button">Remove</button></div>`).join(''):'<p class="chn">No friends yet. Send your code to a friend, or type theirs above.</p>'}
 </div>
 <h2 id="ch-how">How it works</h2>
 <ol class="chl"><li>Sign in with Google. You get your own code.</li><li>Send your code to a friend, or type your friend's code and tap <b>Send request</b>.</li><li>When they accept, you get a room named with both first names. Each friend has a separate room.</li><li>Inside a room you can send messages, photos, files and voice notes, and tap <b>📞 Voice call</b>.</li><li>Messages stay until one of you taps <b>Delete conversation</b>. That deletes it for both of you and keeps the friendship.</li></ol>
 <h2>Good to know</h2>
 <details class="chq"><summary>Can you read my messages?</summary><p>No. Each phone makes its own secret key and keeps it in the browser. The site stores only the public half. The key for your room is worked out on your two phones, so the site never has it and only stores scrambled text. Open a room and compare its safety code with your friend once. If the codes match, nobody changed the keys in between.</p></details>
 <details class="chq"><summary>What if I change phones or clear my browser?</summary><p>Your key lives only in this browser. On a new phone, or after clearing browser data, you get a new key, and old messages cannot be opened any more. Nobody can restore them, not even us. Your friend will see a new safety code. Chat on one phone at a time.</p></details>
 <details class="chq"><summary>What do you keep about me?</summary><p>Your first name from Google, a scrambled account ID, your code, your friends list and your messages. We never show or store your email. Messages are deleted when you or your friend delete the conversation.</p></details>
 <details class="chq"><summary>Is a voice call private?</summary><p>The sound goes directly from phone to phone and is scrambled on the way. Nothing is recorded or saved. Both people need the chat page open, and calls can fail on a few strict mobile networks.</p></details>
 <details class="chq"><summary>Can someone take a screenshot?</summary><p>Yes. No website can stop a screenshot or a photo of the screen. Only chat with people you trust.</p></details>
 <details class="chq"><summary>What if someone I do not know sends me a request?</summary><p>Tap Decline. If someone is rude or threatening, decline or remove them and tell us on the Contact page.</p></details>
 <p class="chn">Do not use chat for anything illegal or to harass anyone.</p>`;
 {const o=$('ch-out');if(o)o.onclick=()=>{dropSess();FR=null;try{google.accounts.id.disableAutoSelect()}catch(e){}route()}}
 {const u=$('ch-usehere');if(u)u.onclick=async()=>{u.disabled=true;const k=await myKey();const j=await fapi('setkey',{pub:{x:k.x,y:k.y}});if(j.error==='auth'){gate(root,'Please sign in again.');return}if(j.error){hub2(root,j.error);return}FR=j;FR.other=false;draw2(root,'','This phone is now used for chat.')}}
 $('ch-cp').onclick=()=>{const b=$('ch-cp'),d=()=>{b.textContent='Copied ✓';setTimeout(()=>b.textContent='Copy code',1600)};if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(f.code).then(d,()=>{});else d()};
 $('ch-sh').onclick=()=>{if(navigator.share)navigator.share({title:'Chat code',text:share}).catch(()=>{});else $('ch-cp').click()};
 const add=async()=>{const i=$('ch-add-in'),b=$('ch-add'),v=i.value.trim();if(!v)return;b.disabled=true;b.textContent='One moment…';const j=await fapi('add',{code:v});if(j.error==='auth'){gate(root,'Please sign in again.');return}if(j.error){b.disabled=false;b.textContent='Send request';hub2(root,j.error);return}FR=j;draw2(root,'',j.ok)};
 $('ch-add').onclick=add;$('ch-add-in').onkeydown=e=>{if(e.key==='Enter')add()};
 const act=(sel,a,after)=>root.querySelectorAll(sel).forEach(b=>b.onclick=async()=>{b.disabled=true;const j=await fapi(a,{u:b.getAttribute(sel.slice(1,-1).replace('[','').replace(']',''))});if(j.error==='auth'){gate(root,'Please sign in again.');return}if(j.error){hub2(root,j.error);return}FR=j;draw2(root,'',after&&j.ok)});
 act('[data-acc]','accept',1);act('[data-dec]','decline');act('[data-can]','cancel');
 root.querySelectorAll('[data-open]').forEach(b=>b.onclick=()=>{location.hash='#f:'+b.dataset.open});
 root.querySelectorAll('[data-rm]').forEach(b=>b.onclick=async()=>{if(!confirm('Remove '+b.dataset.n+' from your friends? Your conversation with them will be deleted for both of you.'))return;b.disabled=true;const j=await fapi('remove',{u:b.dataset.rm});if(j.error){hub2(root,j.error);return}FR=j;draw2(root,'')});
}
function hub2(root,msg){draw2(root,msg)}
/* Private room keys: every phone makes its own secret key and keeps it in this browser. The site only stores the public half. The room key is worked out here from your secret key and your friend's public key, so the site never has it. */
const EK='sk_ekey';
async function myKey(){
 let j=ls.get(EK,null);
 try{if(j&&j.d&&j.x&&j.y){const priv=await crypto.subtle.importKey('jwk',{kty:'EC',crv:'P-256',d:j.d,x:j.x,y:j.y,ext:true},{name:'ECDH',namedCurve:'P-256'},false,['deriveBits']);return{priv,x:j.x,y:j.y}}}catch(e){}
 const kp=await crypto.subtle.generateKey({name:'ECDH',namedCurve:'P-256'},true,['deriveBits']);
 const w=await crypto.subtle.exportKey('jwk',kp.privateKey);
 ls.set(EK,{d:w.d,x:w.x,y:w.y});
 const priv=await crypto.subtle.importKey('jwk',{kty:'EC',crv:'P-256',d:w.d,x:w.x,y:w.y,ext:true},{name:'ECDH',namedCurve:'P-256'},false,['deriveBits']);
 return{priv,x:w.x,y:w.y};
}
async function roomKey(k,peer,room){
 const pub=await crypto.subtle.importKey('jwk',{kty:'EC',crv:'P-256',x:peer.x,y:peer.y,ext:true},{name:'ECDH',namedCurve:'P-256'},false,[]);
 const bits=await crypto.subtle.deriveBits({name:'ECDH',public:pub},k.priv,256);
 const hk=await crypto.subtle.importKey('raw',bits,'HKDF',false,['deriveBits']);
 const out=await crypto.subtle.deriveBits({name:'HKDF',hash:'SHA-256',salt:new TextEncoder().encode(room),info:new TextEncoder().encode('sk-friend-room-v1')},hk,256);
 return B64(out);
}
async function safetyCode(a,b){
 const t=[a.x+a.y,b.x+b.y].sort().join('|'),h=new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t)));
 let o=[];for(let i=0;i<8;i++)o.push(String(((h[i*2]<<8)|h[i*2+1])%100000).padStart(5,'0'));return o.slice(0,6).join(' ');
}
async function keySync(){ // make sure this phone has a key and the site knows its public half
 const k=await myKey(),mine=k.x+'.'+k.y;
 if(FR){if(!FR.pk){const j=await fapi('setkey',{pub:{x:k.x,y:k.y}});if(!j.error)FR=j}FR.other=!!FR.pk&&FR.pk!==mine}
 return k;
}
const OTHER='Chat is set up on another phone or browser. Messages sent now can only be read there. If you want to chat on this phone instead, tap the button above. Messages already sent to the other phone cannot be opened here.';
async function friendRoom(root,uid){
 root.innerHTML='<div class="chk">Chat</div><h1>Opening…</h1>';
 if(!FR){const m=await fapi('me');if(m.error==='auth'){gate(root,'Please sign in again.');return}if(m.error){history.replaceState(null,'','/chat');hub(root,m.error);return}FR=m}
 let k;try{k=await keySync()}catch(e){history.replaceState(null,'','/chat');hub(root,'This browser cannot make chat keys. Try Chrome or Brave, and turn off private browsing.');return}
 if(FR.other){history.replaceState(null,'','/chat');draw2(root,'',0);return}
 const j=await fapi('open',{u:uid});
 if(j.error==='auth'){gate(root,'Please sign in again.');return}
 if(j.error){history.replaceState(null,'','/chat');hub(root,j.error);return}
 if(!j.peerPub){history.replaceState(null,'','/chat');hub(root,j.peer+' has not opened chat on their phone yet. Ask them to open Chat once, then try again.');return}
 if(!j.myPub||j.myPub.x!==k.x||j.myPub.y!==k.y){history.replaceState(null,'','/chat');FR.pk='';FR.other=true;draw2(root,'',0);return}
 let key,safe;try{key=await roomKey(k,j.peerPub,j.room);safe=await safetyCode({x:k.x,y:k.y},j.peerPub)}catch(e){history.replaceState(null,'','/chat');hub(root,'Could not set up the room key. Try again.');return}
 room(root,{k:'f',room:j.room,key:key,name:j.me+' & '+j.peer,peer:j.peer,safe:safe});
}
function leaveRemote(e){try{const ws=new WebSocket((location.protocol==='https:'?'wss:':'ws:')+'//'+location.host+'/api/group/'+e.r);const cid=ls.get('skc_'+e.r,null)||(CFG.gid&&sess()?'x'.repeat(16):null);
 if(!cid){return}ws.onopen=()=>{const u=CFG.gid&&sess();ws.send(JSON.stringify({t:'hello',cid,tok:u?u.token:undefined}));setTimeout(()=>{try{ws.send(JSON.stringify({t:'leave'}))}catch(x){}setTimeout(()=>{try{ws.close()}catch(x){}},400)},300)}}catch(x){}}
/* ---------------- room ---------------- */
async function room(root,h){
 const isG=h.k==='g',isF=h.k==='f';let ent=isF?{k:'f',r:h.room,key:h.key,n:h.name,safe:h.safe}:chats().find(x=>x.r===h.room);
 if(!ent){const gs=chats().filter(e=>e.k==='g');if(isG&&gs.length>=MAXG){hub(root,'You are already in '+MAXG+' groups, which is the most you can join. Leave one below, then open the link again.');history.replaceState(null,'','/chat');return}
  ent={k:h.k,r:h.room,key:h.key,n:isG?h.name:'Private chat',c:Date.now(),x:Date.now()+36500*864e5};saveChat(ent)}
 let key;try{key=await crypto.subtle.importKey('raw',UB64(h.key),'AES-GCM',false,['encrypt','decrypt'])}catch(e){root.innerHTML='<div class="chnote">This link is not valid.</div><button class="chb" onclick="location.hash=\'\'">All chats</button>';return}
 let cid=ls.get('skc_'+h.room,null);if(!cid){cid=rid(18);ls.set('skc_'+h.room,cid)}
 S={k:h.k,room:h.room,key,cid,msgs:new Map(),w:new Map(),nodes:new Map(),ws:null,tries:0,stop:false,peer:false,locked:false,hadPeer:false,ent,link:location.href,owner:false,on:0,members:0,nick:ls.get('sk_nick',''),you:'',peerName:h.peer||''};
 const title=esc(isG||isF?ent.n:'Private chat');
 root.innerHTML=`<div class="chbar"><button class="chb g" id="ch-back" type="button">${isF?'← Friends':'← All chats'}</button><span class="chbadge">${isF?'Friends':isG?'Group · up to '+GMAX:'Two people'}</span></div>
 <div class="chk">${isF?'Friend chat':isG?'Group chat':'Private chat'}</div><h1 style="font-size:32px">${title}</h1>${who()}
 <div class="chst wait" id="ch-st"><i></i><span>Connecting…</span></div>
 <div class="chcall" id="ch-call"></div><div id="ch-aud" style="position:absolute;width:0;height:0;overflow:hidden"></div>
 <div class="chbox" id="ch-share"${isG?'':' hidden'}><b>${isG?'Invite people to this group':'Send this link to one person only'}</b><p class="chn" style="margin:4px 0 8px">${isG?'Anyone with this link can join and read the group, up to '+GMAX+' people. ':'It locks when your friend opens it. Anyone who has this link can read the chat. '}<b id="ch-exp"></b></p>${!isG&&ls.get('sk_code_'+h.room,'')?'<div class="chcodebox"><span class="chn" style="margin:0">Or tell your friend this code:</span><b id="ch-code-t">'+esc(ls.get('sk_code_'+h.room,''))+'</b><button class="chb g" id="ch-code-c" type="button">Copy code</button></div>':''}<input id="ch-link" readonly aria-label="Chat link"><div class="chs"><button class="chb" id="ch-copy" type="button">Copy link</button><button class="chb g" id="ch-share-b" type="button">Share…</button></div><div class="shi" role="group" aria-label="Share this chat link"><div id="ch-icons"></div></div></div>
 ${isG?'<label class="chnick">Your name in this group <input id="ch-nick" maxlength="20" placeholder="For example Sujan"></label>':''}
 <div class="chlog" id="ch-log" aria-live="polite"></div><div class="chn" id="ch-ty" style="min-height:18px"></div>
 <div class="chrec" id="ch-rec" hidden><i></i><span class="tm" id="ch-rtm">Recording 0:00</span><button id="ch-rcx" type="button">Cancel</button><button class="go" id="ch-rsd" type="button">Send</button></div>
 <div class="chc" id="ch-comp"><button class="chi" id="ch-att" type="button" aria-label="Send a file" title="Send a file"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m21 11-9 9a5 5 0 0 1-7-7l9-9a3.5 3.5 0 0 1 5 5l-9 9a2 2 0 0 1-3-3l8-8"/></svg></button><button class="chi" id="ch-mic" type="button" aria-label="Record a voice message" title="Record a voice message"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg></button><textarea id="ch-in" rows="1" maxlength="1000" placeholder="Write a message" aria-label="Message"></textarea><button class="chb" id="ch-send" type="button">Send</button></div><input type="file" id="ch-file" hidden>
 <div class="chbar" style="margin-top:8px"><span class="chn" style="margin:0">${isF?'Messages, voice notes and files (up to 8 MB) stay until one of you deletes the conversation. Safety code: <b>'+esc(ent.safe||'')+'</b>. Compare it with your friend once, for example on a call. If it is the same on both phones, nobody is listening in.':'Messages, voice notes and files (up to 8 MB) disappear one hour after they are '+(isG?'sent':'seen')+'.'}</span><button class="chb r" id="ch-end" type="button">${isF?'Delete conversation':isG?(ent.owner?'End group':'Leave group'):'End chat'}</button></div>
 <p class="chn">Screenshots cannot be blocked. Chat only with people you trust. To report abuse, leave the chat and write to us on the Contact page.</p>`;
 $('ch-back').onclick=()=>{location.hash=''};{const o=$('ch-out');if(o)o.onclick=()=>{dropSess();route()}}
 const link=location.href;$('ch-link').value=link;
 {const cb=$('ch-code-c');if(cb)cb.onclick=()=>{const t=$('ch-code-t').textContent,d=()=>{cb.textContent='Copied ✓';setTimeout(()=>cb.textContent='Copy code',1600)};if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(d,()=>{});else d()}}
 $('ch-copy').onclick=()=>{const b=$('ch-copy');const done=()=>{b.textContent='Copied ✓';setTimeout(()=>b.textContent='Copy link',1600)};if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(link).then(done,()=>{$('ch-link').select()});else{$('ch-link').select()}};
 const txt=isG?'Join my private group "'+ent.n+'":':'Open this link to chat with me privately:';
 $('ch-share-b').onclick=()=>{if(navigator.share)navigator.share({title:isG?ent.n:'Private chat',text:txt,url:link}).catch(()=>{});else $('ch-copy').click()};
 {const u=encodeURIComponent(link),t=encodeURIComponent(txt),f=p=>'<svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor" aria-hidden="true">'+p+'</svg>',l=(h,n,i)=>'<a href="'+h+'" target="_blank" rel="noopener" aria-label="'+n+'" title="'+n+'">'+i+'</a>';
  $('ch-icons').innerHTML=l('https://www.facebook.com/sharer/sharer.php?u='+u,'Share on Facebook',f(SH.fb))+l('https://twitter.com/intent/tweet?url='+u+'&text='+t,'Share on X',f(SH.x))+l('https://wa.me/?text='+t+'%20'+u,'Share on WhatsApp',f(SH.wa))+l('mailto:?subject='+encodeURIComponent(isG?ent.n:'Private chat')+'&body='+t+'%20'+u,'Share by email','<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="1"/><path d="m3 7 9 6 9-6"/></svg>')}
 if(isG){const ni=$('ch-nick');ni.value=S.nick;ni.onchange=()=>{S.nick=ni.value.trim().slice(0,20);ls.set('sk_nick',S.nick)}}
 $('ch-send').onclick=send;callUi();
 $('ch-att').onclick=()=>$('ch-file').click();$('ch-file').onchange=e=>{const f=e.target.files[0];e.target.value='';if(f)sendFile(f,{})};
 $('ch-mic').onclick=recStart;$('ch-rcx').onclick=()=>recStop(false);$('ch-rsd').onclick=()=>recStop(true);
 $('ch-in').onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey&&!/Android|iPhone|iPad/i.test(navigator.userAgent)){e.preventDefault();send()}};
 let lt=0;$('ch-in').oninput=()=>{const n=Date.now();if(S.ws&&S.ws.readyState===1&&n-lt>2500){lt=n;S.ws.send(JSON.stringify({t:'typing'}))}};
 $('ch-end').onclick=()=>{
  if(isF){if(!confirm('Delete this whole conversation for both of you? Your friendship stays.'))return;if(S.ws&&S.ws.readyState===1)S.ws.send(JSON.stringify({t:'end'}));return}
  if(isG){if(S.owner){if(!confirm('End this group for everyone and delete all messages?'))return;S.ws&&S.ws.readyState===1?S.ws.send(JSON.stringify({t:'end'})):finish('Group ended.')}
   else{if(!confirm('Leave this group? You will free one of your '+MAXG+' places.'))return;if(S.ws&&S.ws.readyState===1)S.ws.send(JSON.stringify({t:'leave'}));dropChat(S.room);location.hash=''}}
  else{if(!confirm('End this chat for both of you and delete everything?'))return;if(S.ws&&S.ws.readyState===1)S.ws.send(JSON.stringify({t:'end'}));else finish('Chat ended.')}};
 document.onvisibilitychange=ackPending;window.onfocus=ackPending;
 if(!isF)await load();draw();
 tick=setInterval(()=>{if(!S||!$('ch-log')){dispose();return}const now=Date.now();let ch=false;for(const [id,m] of [...S.msgs]){if(m.until&&m.until<=now){if(m.url)URL.revokeObjectURL(m.url);S.msgs.delete(id);ch=true}}if(ch)persist();draw()},1000);
 connect();
}
/* encrypted copy of this chat's messages on this device, so a refresh keeps them for their hour */
async function persist(){if(!S||S.k==='f')return;const now=Date.now();const a=[...S.msgs.values()].filter(m=>m.state!=='sending'&&m.busy!=='up'&&(!m.until||m.until>now)).map(m=>({id:m.id,mine:m.mine,text:m.text,n:m.n,ts:m.ts,until:m.until,state:m.state,acked:m.acked,f:m.f,fid:m.fid}));
 try{const iv=crypto.getRandomValues(new Uint8Array(12));const ct=await crypto.subtle.encrypt({name:'AES-GCM',iv},S.key,new TextEncoder().encode(JSON.stringify(a)));ls.set('skm_'+S.room,{iv:B64(iv),ct:B64(ct)})}catch(e){}}
async function load(){const v=ls.get('skm_'+S.room,null);if(!v)return;try{const p=await crypto.subtle.decrypt({name:'AES-GCM',iv:UB64(v.iv)},S.key,UB64(v.ct));const now=Date.now();for(const m of JSON.parse(new TextDecoder().decode(p)))if(!m.until||m.until>now)S.msgs.set(m.id,m)}catch(e){}}
const FCH=192*1024,MAXF=8*1024*1024,MAXV=120;
const BAD=/\.(exe|apk|bat|cmd|com|msi|scr|js|vbs|jar|ps1|sh|html?|dll|lnk|app|dmg|iso)$/i;
const IMG=/^image\/(jpeg|png|webp|gif)$/;
const fsz=n=>n>=1048576?(n/1048576).toFixed(1)+' MB':Math.max(1,Math.round(n/1024))+' KB';
const mmss=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0');
const safeName=n=>String(n||'file').replace(/[\\/:*?"<>|\u0000-\u001f]/g,'_').slice(0,100)||'file';
function actRender(m,nd){
 const sig=[m.url?1:0,m.busy||'',m.err||'',m.fs||''].join('|');if(nd.sig===sig)return;nd.sig=sig;const f=m.f,a=nd.act;a.textContent='';
 const btn=(t,fn)=>{const b=document.createElement('button');b.type='button';b.textContent=t;b.onclick=fn;a.appendChild(b)};
 if(m.err||m.fs){const x=document.createElement('div');x.className='fs';x.textContent=m.err||m.fs;a.appendChild(x)}
 if(m.url){
  if(f.k==='v'){const au=document.createElement('audio');au.controls=true;au.src=m.url;a.appendChild(au);if(m.play){m.play=0;au.play().catch(()=>{})}}
  else if(f.k==='i'){const im=document.createElement('img');im.src=m.url;im.alt=f.name;a.appendChild(im);btn('Download',()=>saveBlob(m))}
  else btn('Download',()=>saveBlob(m));
 }else if(!m.busy&&!(m.mine&&m.state==='sending')){
  btn(f.k==='v'?'Play voice message':f.k==='i'?'View photo':'Download',async()=>{await getBlob(m);if(m.url&&f.k==='v')m.play=1;if(m.url&&f.k==='f')saveBlob(m);nd.sig=''})
 }
}
function mkNode(m){
 const d=document.createElement('div');d.className='chm '+(m.mine?'mn':'th');
 if(S.k==='g'&&!m.mine&&m.n){const w=document.createElement('span');w.className='w';w.textContent=m.n;d.appendChild(w)}
 if(m.f){const b=document.createElement('div');b.className='chf';const n=document.createElement('div');n.className='fn';n.textContent=(m.f.k==='v'?'Voice message · '+mmss(m.f.d||0):m.f.name)+'';b.appendChild(n);
  if(m.f.k!=='v'){const z=document.createElement('div');z.className='fs';z.textContent=fsz(m.f.size||0);b.appendChild(z)}
  const a=document.createElement('div');b.appendChild(a);d.appendChild(b);d.act=a}
 else{const t=document.createElement('div');t.textContent=m.text;d.appendChild(t)}
 const s=document.createElement('small');d.appendChild(s);d.sm=s;return d}
function draw(){
 const log=$('ch-log');if(!log||!S)return;const now=Date.now();
 const keep=[...S.msgs.values()].sort((a,b)=>(a.ts||0)-(b.ts||0));
 if(!S.nodes)S.nodes=new Map();
 const stick=log.scrollTop+log.clientHeight>=log.scrollHeight-40;
 for(const [id,nd] of [...S.nodes])if(!S.msgs.has(id)){nd.remove();S.nodes.delete(id)}
 let em=log.querySelector('.e');
 if(!keep.length){if(!em){log.textContent='';em=document.createElement('div');em.className='e';log.appendChild(em)}em.textContent=S.k==='f'?'No messages yet. Say hello to '+S.peerName+'.':'Messages will appear here. They disappear one hour after they are seen.';return}
 if(em)em.remove();
 keep.forEach((m,i)=>{
  let nd=S.nodes.get(m.id);if(!nd){nd=mkNode(m);S.nodes.set(m.id,nd)}
  if(nd.act)actRender(m,nd);
  nd.sm.textContent=S.k==='f'?(m.ts?new Date(m.ts).toLocaleString(undefined,{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'}):'')+(m.mine&&m.state!=='sent'?' · Sending…':''):m.until?(S.k==='g'?'':'Seen · ')+'disappears in '+left(m.until-now):m.mine?(m.state==='sent'?'Sent · not seen yet':'Sending…'):'Reading…';
  if(log.children[i]!==nd)log.insertBefore(nd,log.children[i]||null)});
 if(stick)log.scrollTop=log.scrollHeight}
function saveBlob(m){const a=document.createElement('a');a.href=m.url;a.download=safeName(m.f.name);document.body.appendChild(a);a.click();a.remove()}
/* pieces: ask the server for each encrypted piece, decrypt it here, join them */
function wait(key,ms){return new Promise((res,rej)=>{const t=setTimeout(()=>{S.w.delete(key);rej(new Error('timeout'))},ms||25000);S.w.set(key,{res:v=>{clearTimeout(t);S.w.delete(key);res(v)},rej:e=>{clearTimeout(t);S.w.delete(key);rej(e)}})})}
async function getBlob(m){
 if(m.url||m.busy||!m.fid)return;m.busy='get';m.err='';const f=m.f,parts=[];draw();
 try{for(let i=0;i<f.n;i++){m.fs='Downloading '+(i+1)+' of '+f.n+'…';draw();const p=wait('g:'+m.fid+':'+i);S.ws.send(JSON.stringify({t:'get',fid:m.fid,i}));const r=await p;
   const buf=await crypto.subtle.decrypt({name:'AES-GCM',iv:UB64(r.iv)},S.key,UB64(r.ct));parts.push(buf)}
  const type=f.k==='v'&&/^audio\//.test(f.type)?f.type:f.k==='i'&&IMG.test(f.type)?f.type:'application/octet-stream';
  m.url=URL.createObjectURL(new Blob(parts,{type}));m.fs=''}
 catch(e){m.err=e&&e.message==='gone'?'This file is no longer available.':'Could not download. Try again.'}
 m.busy='';draw()}
/* sending a file or a voice message */
async function sendFile(file,over){
 if(!S||!S.ws||S.ws.readyState!==1){note('Not connected yet. Try again in a moment.');return}
 const name=safeName(file.name||'file');
 if(!over.k&&BAD.test(name)){note('This file type is not allowed, for safety.');return}
 if(file.size>MAXF){note('Files can be up to 8 MB. This one is '+fsz(file.size)+'.');return}
 if(!file.size){note('This file is empty.');return}
 const type=String(file.type||'').slice(0,60),k=over.k||(IMG.test(type)?'i':'f'),n=Math.ceil(file.size/FCH);
 const fid=rid(9),id=rid(9),f={k,name:over.name||name,type,size:file.size,n,d:over.d||0};
 const m={id,mine:true,text:'',f,fid,state:'sending',ts:Date.now(),n:S.nick,url:URL.createObjectURL(file),busy:'up'};S.msgs.set(id,m);draw();
 try{const buf=await file.arrayBuffer();
  for(let i=0;i<n;i++){m.fs='Uploading '+Math.round(i/n*100)+'%';draw();
   const iv=crypto.getRandomValues(new Uint8Array(12)),ct=await crypto.subtle.encrypt({name:'AES-GCM',iv},S.key,buf.slice(i*FCH,(i+1)*FCH));
   const p=wait('u:'+fid+':'+i);S.ws.send(JSON.stringify({t:'blob',fid,i,iv:B64(iv),ct:B64(ct)}));await p}
  const e=await encObj({m:'',n:S.k==='g'?S.nick||'Guest':undefined,f});
  m.fs='';m.busy='';S.ws.send(JSON.stringify({t:'msg',id,iv:e.iv,ct:e.ct,fid}));draw()}
 catch(e){m.busy='';m.fs='';m.err=e&&e.message==='blobfull'?'This chat has no space left for files.':'Upload failed.';draw();setTimeout(()=>{S&&S.msgs.delete(id);draw()},4000)}
}
function note(t){const e=$('ch-ty');if(e)e.textContent=t}
/* voice recorder */
async function recStart(){
 if(!S||!S.ws||S.ws.readyState!==1){note('Not connected yet. Try again in a moment.');return}
 if(!navigator.mediaDevices||!window.MediaRecorder){note('Voice messages are not supported in this browser.');return}
 let st;try{st=await navigator.mediaDevices.getUserMedia({audio:true})}catch(e){note('Allow the microphone to record a voice message.');return}
 const mt=['audio/webm;codecs=opus','audio/webm','audio/mp4','audio/ogg;codecs=opus'].find(t=>MediaRecorder.isTypeSupported(t));
 const rc=new MediaRecorder(st,mt?{mimeType:mt,audioBitsPerSecond:32000}:{audioBitsPerSecond:32000}),ch=[];
 rc.ondataavailable=e=>{if(e.data&&e.data.size)ch.push(e.data)};
 S.rec={rc,st,ch,t0:Date.now(),mt:rc.mimeType||mt||'audio/webm'};rc.start(500);
 $('ch-comp').hidden=true;$('ch-rec').hidden=false;
 S.rec.tm=setInterval(()=>{const s=(Date.now()-S.rec.t0)/1000;const e=$('ch-rtm');if(e)e.textContent='Recording '+mmss(s);if(s>=MAXV)recStop(true)},250)}
function recStop(send){
 const r=S&&S.rec;if(!r)return;S.rec=null;clearInterval(r.tm);
 const dur=Math.round((Date.now()-r.t0)/1000);
 r.rc.onstop=()=>{r.st.getTracks().forEach(t=>t.stop());
  if(send&&dur>=1&&r.ch.length){const type=String(r.mt).split(';')[0];const ext=/mp4/.test(type)?'m4a':/ogg/.test(type)?'ogg':'webm';sendFile(new File(r.ch,'voice.'+ext,{type}),{k:'v',name:'Voice message',d:dur})}};
 try{r.rc.stop()}catch(e){r.st.getTracks().forEach(t=>t.stop())}
 const c=$('ch-comp'),rr=$('ch-rec');if(c)c.hidden=false;if(rr)rr.hidden=true}
function startSeen(m,from){if(m.until)return;m.until=(from||Date.now())+HOUR;persist();draw()}
function ackPending(){
 if(!S||S.k!=='p'||!S.ws||S.ws.readyState!==1||document.visibilityState!=='visible')return;
 for(const m of S.msgs.values())if(!m.mine&&!m.acked){m.acked=1;S.ws.send(JSON.stringify({t:'seen',id:m.id}));startSeen(m)}}
async function encObj(o){const iv=crypto.getRandomValues(new Uint8Array(12));const ct=await crypto.subtle.encrypt({name:'AES-GCM',iv},S.key,new TextEncoder().encode(JSON.stringify(o)));return{iv:B64(iv),ct:B64(ct)}}
const enc=text=>encObj({m:text,n:S.k==='g'?S.nick||'Guest':undefined});
async function dec(iv,ct){try{const p=await crypto.subtle.decrypt({name:'AES-GCM',iv:UB64(iv)},S.key,UB64(ct));return JSON.parse(new TextDecoder().decode(p))}catch(e){return null}}
function setSt(txt,cls){const e=$('ch-st');if(!e)return;e.className='chst '+(cls||'');e.lastChild.textContent=txt}
function finish(txt,renew){if(!S)return;callEnd(1);S.stop=true;const isP=S.k!=='g',r=S.room;S.msgs.clear();dropChat(r);const sh=$('ch-share');if(sh)sh.hidden=true;setSt(txt);const i=$('ch-in'),b=$('ch-send');if(i)i.disabled=true;if(b)b.disabled=true;try{S.ws&&S.ws.close()}catch(e){}
 const l=$('ch-log');if(l){l.innerHTML='<div class="e">'+txt+'<br><br>'+(renew&&isP?'<button class="chb" type="button" id="ch-renew">Make a new code</button> ':'')+'<button class="chb g" type="button" id="ch-again">Back to all chats</button></div>';$('ch-again').onclick=()=>{location.hash=''};const rn=$('ch-renew');if(rn)rn.onclick=async()=>{rn.disabled=true;rn.textContent='One moment…';try{const c=codeNew(),k=await codeKeys(c);ls.set('sk_code_'+k.room,c);location.hash='#'+k.room+'.'+k.key}catch(e){rn.disabled=false;rn.textContent='Make a new code'}}}}
/* ---------------- voice call: the sound goes straight between phones; the set-up notes are locked with the chat key ---------------- */
let C=null,RING=null,MICB=false;
const callMsg=x=>{const t=$('ch-ty');if(t){t.textContent=x;setTimeout(()=>{if(t.textContent===x)t.textContent=''},6000)}};
function callClock(){if(!C||!C.t0)return'0:00';const s=Math.floor((Date.now()-C.t0)/1e3),h=Math.floor(s/3600),m=Math.floor(s%3600/60);return(h?h+':'+String(m).padStart(2,'0'):m)+':'+String(s%60).padStart(2,'0')}
function callTick(){const e=$('ch-ctm');if(e)e.textContent=callClock();if(C&&!C.t0&&!C.hint&&C.peers.size&&Date.now()-C.c0>25000){C.hint=1;callUi()}}
function callUi(){const b=$('ch-call');if(!b||!S)return;const g=S.k==='g';
 if(C){const n=C.peers.size,live=[...C.peers.values()].some(p=>p.pc.connectionState==='connected'),st=live?(g?(n+1)+' people in the call':'Connected'):(n?'Connecting…':(g?'Calling the group…':'Calling your friend…'));
  b.innerHTML='<div class="cin"><span class="cdot'+(live?' on':'')+'"></span><span>'+st+' · <b id="ch-ctm">'+callClock()+'</b></span>'+(C.nomic?'<button class="chb" id="ch-cmic" type="button">Turn on microphone</button>':'<button class="chb g" id="ch-cmute" type="button">'+(C.muted?'Unmute':'Mute')+'</button>')+'<button class="chb r" id="ch-cend" type="button">Hang up</button></div>'+(C.nomic?'<p class="chn" style="margin:6px 0 0"><b>The other person cannot hear you.</b> '+(C.micErr?'The microphone is blocked. Tap the lock icon next to the web address, open Permissions, set Microphone to Allow, then press Turn on microphone.':'Press Turn on microphone so they can hear you.')+'</p>':'')+(C.hint&&!live?'<p class="chn" style="margin:6px 0 0">Still connecting. Check that both phones have internet and that the other person has pressed Answer. If one phone is on mobile data and the other on Wi-Fi, try the same network.</p>':'')+'<p class="chn" style="margin:6px 0 0">Keep this page open and the screen on. Your voice goes directly to the other phone.</p>';
  if(C.nomic)$('ch-cmic').onclick=callMicOn;else $('ch-cmute').onclick=callMute;$('ch-cend').onclick=()=>callEnd()}
 else if(MICB){b.innerHTML='<div class="cin"><span><b>The microphone is blocked.</b></span></div><p class="chn" style="margin:6px 0 8px">Without it the other person cannot hear you. Tap the lock icon next to the web address, open Permissions, set Microphone to Allow, then press Try again.</p><div class="cin"><button class="chb" id="ch-cretry" type="button">Try again</button><button class="chb g" id="ch-cskip" type="button">Continue without microphone</button><button class="chb g" id="ch-ccan" type="button">Cancel</button></div>';$('ch-cretry').onclick=()=>callJoin();$('ch-cskip').onclick=()=>callJoin(1);$('ch-ccan').onclick=()=>{MICB=false;callUi()}}
 else if(RING){b.innerHTML='<div class="cin"><span class="cdot ring"></span><span><b>'+esc(RING.n||(g?'Someone':'Your friend'))+'</b> is calling</span><button class="chb" id="ch-cjoin" type="button">Answer</button><button class="chb g" id="ch-cno" type="button">Not now</button></div>';$('ch-cjoin').onclick=()=>callJoin();$('ch-cno').onclick=()=>{clearTimeout(RING&&RING.x);RING=null;callUi()}}
 else{b.innerHTML='<button class="chb g" id="ch-cstart" type="button">📞 Voice call</button>';$('ch-cstart').onclick=()=>callJoin()}}
async function callSend(o){if(!S||!S.ws||S.ws.readyState!==1)return;o.t=Date.now();const e=await encObj(o);try{S.ws.send(JSON.stringify({t:'sig',iv:e.iv,ct:e.ct}))}catch(x){}}
const callHi=reply=>{if(C)callSend({c:'hi',p:C.pid,n:S.k==='g'?(S.nick||'Guest'):'',r:reply?1:0})};
function ringTone(){try{navigator.vibrate&&navigator.vibrate([300,150,300,150,300])}catch(e){}try{const ac=new (window.AudioContext||window.webkitAudioContext)();[0,.5,1].forEach(t=>{const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=880;g.gain.value=.15;o.connect(g);g.connect(ac.destination);o.start(ac.currentTime+t);o.stop(ac.currentTime+t+.25)});setTimeout(()=>ac.close(),2000)}catch(e){}}
async function callMic(){try{return await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true}})}catch(e){return null}}
function callSilent(){try{const ac=new (window.AudioContext||window.webkitAudioContext)(),d=ac.createMediaStreamDestination();return{ms:d.stream,ac}}catch(e){return null}}
async function callMicOn(){if(!C||!C.nomic)return;const ms=await callMic();if(!C)return;if(!ms){C.micErr=1;callUi();return}const tk=ms.getAudioTracks()[0];for(const P of C.peers.values()){const sd=P.pc.getSenders().find(x=>x.track&&x.track.kind==='audio');if(sd)sd.replaceTrack(tk).catch(()=>{})}try{C.ms.getTracks().forEach(t=>t.stop())}catch(e){}try{C.ac&&C.ac.close()}catch(e){}C.ac=null;C.ms=ms;C.nomic=false;C.micErr=0;C.muted=false;callUi()}
async function callJoin(skip){if(C||!S)return;
 if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia||!window.RTCPeerConnection){callMsg('This browser cannot make calls.');return}
 let ms=null,ac=null,nomic=false;if(skip){const q=callSilent();if(!q){callMsg('This browser cannot make calls.');return}ms=q.ms;ac=q.ac;nomic=true}else{ms=await callMic();if(!ms){MICB=true;callUi();return}}
 let ice=[{urls:['stun:stun.cloudflare.com:3478','stun:stun.l.google.com:19302']}];
 try{const j=await(await fetch('/api/turn')).json();if(j&&Array.isArray(j.iceServers))ice=j.iceServers}catch(e){}
 if(!S||C){ms.getTracks().forEach(t=>t.stop());try{ac&&ac.close()}catch(e){}return}
 MICB=false;clearTimeout(RING&&RING.x);RING=null;
 C={pid:rid(9),ms,ac,nomic,ice,peers:new Map(),muted:false,t0:0,wl:null,c0:Date.now()};C.tm=setInterval(callTick,1000);C.hi=setInterval(()=>{if(C&&!C.peers.size)callHi()},10000);
 try{if(navigator.wakeLock)navigator.wakeLock.request('screen').then(w=>{if(C)C.wl=w;else w.release()},()=>{})}catch(e){}
 callUi();callHi()}
function callPeer(pid,name){const pc=new RTCPeerConnection({iceServers:C.ice}),P={pid,pc,q:[],a:null,n:name||''};C.peers.set(pid,P);
 C.ms.getTracks().forEach(t=>pc.addTrack(t,C.ms));
 pc.onicecandidate=e=>{if(e.candidate)callSend({c:'ice',p:C.pid,to:pid,d:e.candidate.toJSON()})};
 pc.ontrack=e=>{if(!P.a){P.a=document.createElement('audio');P.a.autoplay=true;P.a.setAttribute('playsinline','');($('ch-aud')||document.body).appendChild(P.a)}P.a.srcObject=e.streams[0];P.a.play().catch(()=>{})};
 pc.onconnectionstatechange=()=>{if(!C||C.peers.get(pid)!==P)return;const s=pc.connectionState;
  if(s==='connected'){if(!C.t0)C.t0=Date.now();callUi()}
  else if(s==='failed'){callDrop(pid);callMsg('The call could not connect. Check both phones have internet, then try again.');if(S.k!=='g'&&!C.peers.size)callEnd(1)}
  else if(s==='disconnected'){setTimeout(()=>{if(C&&C.peers.get(pid)===P&&pc.connectionState==='disconnected'){callDrop(pid);callMsg('The call was cut off.');if(S.k!=='g'&&!C.peers.size)callEnd(1)}},8000)}};
 if(C.pid<pid)pc.createOffer().then(o=>pc.setLocalDescription(o).then(()=>callSend({c:'off',p:C.pid,to:pid,s:o.sdp,n:S.k==='g'?(S.nick||'Guest'):''}))).catch(()=>{});
 callUi();return P}
function callDrop(pid){if(!C)return;const P=C.peers.get(pid);if(!P)return;try{P.pc.close()}catch(e){}if(P.a){P.a.srcObject=null;P.a.remove()}C.peers.delete(pid);callUi()}
function callMute(){if(!C)return;C.muted=!C.muted;C.ms.getAudioTracks().forEach(t=>t.enabled=!C.muted);callUi()}
function callEnd(quiet,msg){if(!C)return;callSend({c:'bye',p:C.pid});clearInterval(C.tm);clearInterval(C.hi);try{C.wl&&C.wl.release()}catch(e){}try{C.ms.getTracks().forEach(t=>t.stop())}catch(e){}try{C.ac&&C.ac.close()}catch(e){}
 for(const p of [...C.peers.values()]){try{p.pc.close()}catch(e){}if(p.a){p.a.srcObject=null;p.a.remove()}}C=null;callUi();if(msg)callMsg(msg)}
async function callSig(m){const o=await dec(m.iv,m.ct);if(!o||typeof o.c!=='string'||typeof o.p!=='string'||Math.abs(Date.now()-o.t)>6e4)return;
 if(C&&o.p===C.pid)return;
 if(o.c==='hi'){
  if(!C){const first=!RING;clearTimeout(RING&&RING.x);RING={p:o.p,n:String(o.n||'').slice(0,20)};RING.x=setTimeout(()=>{RING=null;callUi()},25000);if(first)ringTone();callUi();return}
  if(!C.peers.has(o.p)){if(C.peers.size>=3){callSend({c:'full',p:C.pid,to:o.p});return}callPeer(o.p,o.n)}
  if(!o.r)callHi(true);return}
 if(o.c==='bye'){if(RING&&RING.p===o.p){clearTimeout(RING.x);RING=null;callUi()}if(C&&C.peers.has(o.p)){callDrop(o.p);if(S.k!=='g'&&!C.peers.size)callEnd(1,'Your friend ended the call.')}return}
 if(!C||o.to!==C.pid)return;
 if(o.c==='full'){callMsg('The call is full. A call has up to 4 people.');callEnd(1);return}
 let P=C.peers.get(o.p);
 try{
  if(o.c==='off'){if(!P)P=callPeer(o.p,o.n);await P.pc.setRemoteDescription({type:'offer',sdp:String(o.s)});P.q.splice(0).forEach(d=>P.pc.addIceCandidate(d).catch(()=>{}));const a=await P.pc.createAnswer();await P.pc.setLocalDescription(a);callSend({c:'ans',p:C.pid,to:o.p,s:a.sdp})}
  else if(o.c==='ans'&&P){await P.pc.setRemoteDescription({type:'answer',sdp:String(o.s)});P.q.splice(0).forEach(d=>P.pc.addIceCandidate(d).catch(()=>{}))}
  else if(o.c==='ice'&&P&&o.d){if(P.pc.remoteDescription)P.pc.addIceCandidate(o.d).catch(()=>{});else if(P.q.length<60)P.q.push(o.d)}
 }catch(e){}}
function connect(){
 if(!S||S.stop)return;
 const ws=new WebSocket((location.protocol==='https:'?'wss:':'ws:')+'//'+location.host+'/api/'+(S.k==='g'?'group':'chat')+'/'+S.room);S.ws=ws;
 setSt(S.tries?'Reconnecting…':'Connecting…','wait');
 ws.onopen=()=>{S.tries=0;const u=CFG.gid&&sess();ws.send(JSON.stringify({t:'hello',cid:S.cid,tok:u?u.token:undefined}))};
 ws.onmessage=e=>{let m;try{m=JSON.parse(e.data)}catch(x){return}onMsg(m)};
 ws.onclose=()=>{if(!S||S.stop||S.ws!==ws)return;if(S.tries>=6){setSt('Chat is not available right now. Try again later.');return}S.tries++;setSt('Reconnecting…','wait');setTimeout(connect,Math.min(8000,800*S.tries))};
}
async function onMsg(m){
 if(!S)return;
 if(m.t==='joined'){
  if(S.k==='f'){S.you=m.you;S.peer=m.peer;S.locked=true;status();return}
  if(m.exp){const e=$('ch-exp');if(e)e.textContent='This link never expires.';S.ent.x=Date.now()+36500*864e5;saveChat(S.ent)}
  if(S.k==='g'){S.owner=!!m.owner;if(S.owner){S.ent.owner=1;saveChat(S.ent);const b=$('ch-end');if(b)b.textContent='End group'}gstatus()}
  else{S.peer=m.peer;S.locked=m.locked;status()}return}
 if(m.t==='n'){S.on=m.on;S.members=m.members;gstatus();return}
 if(m.t==='peer'){S.peer=m.on;if(m.locked)S.locked=true;if(m.on){S.hadPeer=true;if(C)setTimeout(()=>callHi(),600)}status();return}
 if(m.t==='auth'){S.stop=true;dropSess();const r=$('ch');if(r)gate(r,'Please sign in again.');return}
 if(m.t==='limit'){S.stop=true;dropChat(S.room);history.replaceState(null,'','/chat');const r=$('ch');if(r)hub(r,'You are already in '+MAXG+' groups on your account, which is the most you can join. Leave one to make room.');return}
 if(m.t==='full'){finish(S.k==='g'?'This group already has '+GMAX+' people, so you cannot join it.':'This chat already has two people, so you cannot join it.');return}
 if(m.t==='replaced'){finish('This chat was opened in another tab. Close this one.');return}
 if(m.t==='ended'){if(S.k==='f'){finish('This room is closed because you are no longer friends.');return}finish(m.why==='expired'?'This chat was ended and deleted. Make a new one below.':'Chat ended and deleted.',m.why==='expired');return}
 if(m.t==='cleared'){if(S.k==='f'){for(const x of S.msgs.values())if(x.url)URL.revokeObjectURL(x.url);S.msgs.clear();draw();const t=$('ch-ty');if(t)t.textContent='The conversation was deleted.'}return}
 if(m.t==='sent'){const x=S.msgs.get(m.id);if(x){x.state='sent';if(S.k==='g'){x.ts=m.ts;x.until=m.ts+HOUR}else if(S.k==='f'&&m.ts)x.ts=m.ts;persist();draw()}return}
 if(m.t==='seen'){const x=S.msgs.get(m.id);if(x)startSeen(x);return}
 if(m.t==='sig'){callSig(m);return}
 if(m.t==='typing'){const t=$('ch-ty');if(t){t.textContent=S.k==='g'?'Someone is typing…':'Your friend is typing…';clearTimeout(S.tt);S.tt=setTimeout(()=>{const y=$('ch-ty');if(y)y.textContent=''},2500)}return}
 if(m.t==='bok'){const w=S.w.get('u:'+m.fid+':'+m.i);if(w)w.res();return}
 if(m.t==='blob'){const w=S.w.get('g:'+m.fid+':'+m.i);if(w)w.res(m);return}
 if(m.t==='nob'){for(const [k,w] of [...S.w])if(k.startsWith('g:'+m.fid+':'))w.rej(new Error('gone'));return}
 if(m.t==='err'&&m.fid){for(const [k,w] of [...S.w])if(k.startsWith('u:'+m.fid+':'))w.rej(new Error(m.e));return}
 if(m.t==='err'){const t=$('ch-ty');if(t)t.textContent=m.e==='slow'?'You are sending too fast. Wait a moment.':'Your friend has too many unread messages.';return}
 if(m.t==='msg'){if(S.msgs.has(m.id))return;const p=await dec(m.iv,m.ct);S.hadPeer=true;
  const x={id:m.id,mine:S.k==='f'&&m.s===S.you,text:p?p.m:(S.k==='f'?'This message cannot be opened on this phone. It was sent before the key changed, or to another phone.':'This message could not be opened.'),n:p&&p.n,ts:m.ts||Date.now()};if(x.mine)x.state='sent';
  const pf=p&&p.f;if(pf&&m.fid&&/^[A-Za-z0-9_-]{6,24}$/.test(m.fid)&&['f','v','i'].includes(pf.k)&&Number.isInteger(pf.n)&&pf.n>=1&&pf.n<=44){x.fid=m.fid;x.f={k:pf.k,name:safeName(pf.name),type:String(pf.type||'').slice(0,60),size:Math.max(0,+pf.size||0),n:pf.n,d:Math.max(0,Math.min(600,+pf.d||0))}}
  if(S.k==='g'){x.until=x.ts+HOUR;if(x.until<=Date.now())return}
  S.msgs.set(m.id,x);persist();draw();ackPending()}
}
function status(){
 if(!S)return;
 if(S.k==='f'){setSt(S.peer?'Connected · '+S.peerName+' is here':S.peerName+' is away. They will see your messages when they come back.',S.peer?'on':'wait');return}
 if(S.peer)setSt('Connected · only you two are here','on');
 else if(S.locked||S.hadPeer)setSt('Your friend is away. They will see your messages when they come back.','wait');
 else setSt('Waiting for your friend to open the link','wait');
 const sh=$('ch-share');if(sh)sh.hidden=!!S.locked;
}
function gstatus(){if(!S)return;setSt(S.on+' online · '+S.members+' of '+GMAX+' members',S.on>1?'on':'wait')}
async function send(){
 const i=$('ch-in');if(!S||!i)return;const text=i.value.trim().slice(0,1000);if(!text)return;
 if(!S.ws||S.ws.readyState!==1){const t=$('ch-ty');if(t)t.textContent='Not connected yet. Try again in a moment.';return}
 const id=rid(9);const {iv,ct}=await enc(text);
 S.msgs.set(id,{id,mine:true,text,state:'sending',ts:Date.now(),n:S.nick});draw();
 S.ws.send(JSON.stringify({t:'msg',id,iv,ct}));i.value='';i.focus();
}
})();
