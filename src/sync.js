// Online saving. Same account and shared sign-in as the EC3613 drill (code copied from ec3613-drill/src/app.js).
// Only ever touches "macro/state" and "macro/report/<ms>" in drill_docs. The key is a publishable one.
const SITE=/github\.io$/.test(location.hostname)||window.DRILL_SITE;
const SB={url:'https://fsnyrtqronmxeebecxwa.supabase.co',key:'sb_publishable_wcfNU7A-KuP4ifA-Ml57hg_M6xqjqiz'};
const cloud={t:0,busy:false,again:false,state:'Saved in this browser only'};
const box=(k,v)=>{try{if(v===undefined)return JSON.parse(localStorage.getItem(K+'.'+k));v===null?localStorage.removeItem(K+'.'+k):localStorage.setItem(K+'.'+k,JSON.stringify(v))}catch(e){}return null};
async function api(path,o={}){const res=await fetch(SB.url+path,{method:o.method||(o.body?'POST':'GET'),keepalive:!!o.keep,headers:Object.assign({apikey:SB.key,'Content-Type':'application/json'},o.token?{Authorization:'Bearer '+o.token}:{},o.head),body:o.body&&JSON.stringify(o.body)}),t=await res.text();let d=null;try{d=t?JSON.parse(t):null}catch(e){}if(!res.ok)throw Object.assign(new Error('api'),{status:res.status,code:d?.error_code||d?.code});return d}
const sess=v=>{try{if(v===undefined)return JSON.parse(localStorage.getItem('study.session')||localStorage.getItem('ec3613.session'));localStorage.removeItem('ec3613.session');v===null?localStorage.removeItem('study.session'):localStorage.setItem('study.session',JSON.stringify(v))}catch(e){}return null};
const keepSes=x=>sess({token:x.access_token,refresh:x.refresh_token,until:Date.now()+(x.expires_in||3600)*1000,email:x.user?.email||sess()?.email||''});
const alone=fn=>navigator.locks?navigator.locks.request('study-session',fn):fn();
// The short waits let the other site's tab see a renewed session before it tries to renew too
const nap=ms=>new Promise(r=>setTimeout(r,ms));
async function token(){if(!sess())return null;return alone(async()=>{const x=sess();if(!x)return null;if(x.until-Date.now()>60000)return x.token;try{keepSes(await api('/auth/v1/token?grant_type=refresh_token',{body:{refresh_token:x.refresh}}));await nap(250)}catch(e){if(e.status>=400&&e.status<500&&e.status!==429){await nap(400);const y=sess();if(y&&y.refresh!==x.refresh&&y.until-Date.now()>60000)return y.token;sess(null)}throw e}return sess().token})}

// Merging: the most recent mark wins for each item and card, so two devices add up
const obj=x=>x&&typeof x==='object'&&!Array.isArray(x)?x:{},isD=x=>/^\d{4}-\d\d-\d\d$/.test(x),pos=x=>Math.max(0,Math.floor(+x)||0);
const tidyI=(id,r)=>{r=obj(r);const o={};for(const k of['p','v','o','r','l','last'])if(isD(r[k]))o[k]=r[k];for(const k of['f','m','a','u'])if(pos(r[k]))o[k]=pos(r[k]);if(Array.isArray(r.w)&&!o.p){const n=it(id).steps.map(s=>s[0].replace(/<[^>]+>/g,'')),w=r.w.filter(x=>n.includes(x));if(w.length)o.w=w}return o};
const newer=(a,b)=>{const d=(b.u||0)-(a.u||0)||(b.a||0)-(a.a||0);return d?d>0:!!b.p&&!a.p};
// History: both devices' lines, oldest first, with anything malformed left out
const cleanH=(a,b)=>{const M=new Map();for(const e of[...(Array.isArray(a)?a:[]),...(Array.isArray(b)?b:[])]){const x=e&&ITEMS.find(q=>q.id===e.x);if(!x||!pos(e.u)||!['L','B','F','V'].includes(e.p)||!Array.isArray(e.t)||(e.p==='V'?!CHANGED[e.n]:e.p!=='F'&&!x.steps[e.n]))continue;const c={u:pos(e.u),x:e.x,n:pos(e.n),p:e.p,t:e.t.filter(q=>Array.isArray(q)).slice(-4).map(q=>[String(q[0]).slice(0,160),String(q[1]).slice(0,5)]),y:pos(e.y)};if(e.h)c.h=1;M.set(c.u+c.x+c.n+c.p,c)}return [...M.values()].sort((p,q)=>p.u-q.u)},joinH=(a,b)=>trimH(cleanH(a,b));
function merge(o){o=obj(o);const I=obj(o.i),C=obj(o.c);
 for(const x of ITEMS)if(I[x.id]){const b=tidyI(x.id,I[x.id]),a=S.i[x.id]||{},n=newer(a,b)?b:a,l=[a.l,b.l].filter(Boolean).sort().pop();S.i[x.id]=l?{...n,l}:{...n}}
 for(const c of CARDS){const r=obj(C[c[0]]);if(!isD(r.d))continue;const b={b:Math.min(4,pos(r.b)),d:r.d,u:pos(r.u)},a=S.c[c[0]];if(!a||b.u>(a.u||0)||(b.u===(a.u||0)&&b.d>a.d))S.c[c[0]]=b}
 for(const [z,re] of[['nq',/^[tnc]\d+$/],['er',/^[A-Za-z]\d+\|\d+$/]]){const D=obj(o[z]),T=S[z]=obj(S[z]);for(const k in D)if(re.test(k)){const r=obj(D[k]),c={u:pos(r.u)};for(const f of['s','n','r','c'])if(r[f]!==undefined)c[f]=pos(r[f]);for(const f of['l','d'])if(isD(r[f]))c[f]=r[f];if(Array.isArray(r.w))c.w=r.w.map(pos).slice(0,20);if(!T[k]||c.u>(T[k].u||0))T[k]=c}}
 archPut(cleanH(S.h,o.h));S.h=joinH(S.h,o.h);
 for(const z of['d','m','g','k']){const D=obj(o[z]);for(const k in D)if(/^\d{4}-\d\d-\d\d(\|\w+)?$/.test(k))S[z][k]=Math.max(S[z][k]||0,pos(D[k]))}}
let DEV='d1';try{DEV=localStorage.getItem(K+'.dev')||Math.random().toString(36).slice(2,8);localStorage.setItem(K+'.dev',DEV)}catch(e){}
const cardsOn=d=>Object.keys(S.d).reduce((n,k)=>n+(k.slice(0,10)===d?S.d[k]:0),0);
async function send(){if(!SITE||!sess())return;if(cloud.busy){cloud.again=true;return}cloud.busy=true;
 try{const t=await token(),url='/rest/v1/drill_docs',rep={token:t,keep:true,head:{Prefer:'return=representation'}};let saved=false;
  // Read, merge, then save only if nobody else saved in between. Otherwise read and merge again.
  for(let n=0;n<5&&!saved;n++){const rows=await api(url+'?select=data,updated_at&path=eq.macro%2Fstate',{token:t}),row=rows[0];if(row)merge(row.data);keep();
   const body={data:{i:S.i,c:S.c,d:S.d,m:S.m,g:S.g,k:S.k,h:S.h||[],nq:S.nq||{},er:S.er||{}},updated_at:new Date().toISOString()};
   const r=row?await api(url+'?select=path&path=eq.macro%2Fstate&updated_at=eq.'+encodeURIComponent(row.updated_at),{...rep,method:'PATCH',body}):await api(url+'?select=path&on_conflict=user_id,path',{...rep,head:{Prefer:'resolution=ignore-duplicates,return=representation'},body:{...body,path:'macro/state'}});
   saved=!!(r&&r.length);if(!saved)await nap(100+Math.random()*300)}
  if(!saved)throw new Error('busy');
  const up={token:t,keep:true,head:{Prefer:'resolution=merge-duplicates,return=minimal'}},put=(path,data)=>api(url+'?on_conflict=user_id,path',{...up,body:{path,data,updated_at:new Date().toISOString()}});
  for(const [k,d] of Object.entries(box('outbox')||{})){if(/^\d{13}$/.test(k))await put('macro/report/'+k,d);const o=box('outbox')||{};delete o[k];box('outbox',o)}
  cloud.state='Saved online'}catch(e){cloud.state=sess()?'Offline. It’ll save when you’re back online':'Signed out. Sign in to save online'}
 cloud.busy=false;if(cloud.again){cloud.again=false;return send()}}
const post=(kind,text)=>{if(!SITE)return;const o=box('outbox')||{},k=Object.keys(o);if(k.length>30)delete o[k.sort()[0]];o[String(Date.now())]={kind,text,day:dk()};box('outbox',o);save()};
if(SITE){if(sess())send().then(()=>{if(['','#today','#all','#progress'].includes(location.hash))route()});addEventListener('online',send)}
addEventListener('visibilitychange',()=>{if(document.hidden){clearTimeout(cloud.t);send()}});
addEventListener('storage',e=>{if(e.key===K&&e.newValue)try{merge(JSON.parse(e.newValue))}catch(x){}});

const wrong=e=>({invalid_credentials:'That didn’t match. If you’ve never set a password, press Email me a link.',weak_password:'Pick a longer password, at least 8 characters.',same_password:'That’s already your password, so you’re set.',otp_disabled:'There’s no account for that email. Use your weight tracker one.',otp_expired:'That link has expired or was already used. Get a new one.',refresh_token_not_found:'That was already used. Get a new link.',refresh_token_already_used:'That was already used. Get a new link.',bad_link:'That isn’t a sign-in link. Copy the whole thing.',over_email_send_rate_limit:'An email went out recently. Check your inbox, or wait an hour.',reauthentication_needed:'Sign out, get a new email link, then set your password straight away.'})[e?.code]||(e?.status===429?'Too many tries. Wait a few minutes.':e?.status?`That didn’t work. Try again. (${esc(e.code||e.status)})`:'Couldn’t connect. Check you’re online and try again.');
const esc=t=>String(t).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
let arrived=null,expired=false;{const h=new URLSearchParams(location.hash.slice(1));if(SITE&&(h.has('access_token')||h.has('error_code'))){if(h.has('error_code'))expired=true;else arrived={access_token:h.get('access_token'),refresh_token:h.get('refresh_token'),expires_in:+h.get('expires_in')||3600};history.replaceState(null,'',location.pathname+'#account')}}
function redeem(t){t=t.trim();if(t.startsWith('wt-signin:'))return api('/auth/v1/token?grant_type=refresh_token',{body:{refresh_token:t.slice(10)}});let u;try{u=new URL(t);if(/\.safelinks\.protection\.outlook\.com$/.test(u.hostname))u=new URL(u.searchParams.get('url'))}catch(e){throw{status:400,code:'bad_link'}}const c=u.searchParams.get('token');if(u.origin!==SB.url||!c)throw{status:400,code:'bad_link'};return api('/auth/v1/verify',{body:{token_hash:c,type:u.searchParams.get('type')||'email'}})}
const setPass=(t,p)=>api('/auth/v1/user',{method:'PUT',token:t,body:{password:p}}).catch(e=>{if(e.code!=='same_password')throw e});
const SAME='It’s the same account as your EC3613 drill, weight tracker and budget, so the new password works there too. Setting it can sign those apps out, and then you sign back in with it.';
const pwBox=(id,t,ac)=>`<label for="${id}">${t}</label><input id="${id}" type="password" autocomplete="${ac}" ${ac==='new-password'?'minlength="8"':''} required>`,mail='<label for="em">Email</label><input id="em" type="email" autocomplete="username" required>';
function account(step,msg){if(!SITE)return today();const x=sess();step=step||(arrived?'new':x?'in':expired?'email':'pass');if(expired){msg=wrong({code:'otp_expired'});expired=false}
 const H={
 pass:['Sign in',`<p>Use your weight tracker email. It’s the same sign-in as your EC3613 drill.</p><form class="form">${mail}${pwBox('pw','Password','current-password')}<button class="m">Sign in</button></form><div class="row"><button data-ac="email">No password yet? Email me a link</button></div>`],
 email:['Get a sign-in link',`<p>Open the link from the email, then choose your password.</p><form class="form">${mail}<button class="m">Send the link</button></form><div class="row"><button data-ac="pass">Use my password</button></div>`],
 sent:['Check your email',`<p>Open the link in this same browser. It brings you back here to choose a password.</p><p>If it opens your weight tracker instead, press <b>Copy sign-in</b> there and paste it here.</p><form class="form"><label for="al">Copied sign-in or link</label><input id="al" autocomplete="off" autocapitalize="off" spellcheck="false" required><button class="m">Continue</button></form><div class="row"><button data-ac="email">Send another</button></div>`],
 new:['Choose a password',`<p>This link is for <b>${esc(arrived?.user?.email||'your account')}</b>. Only carry on if that’s you.</p><form class="form">${pwBox('np','New password, 8 characters or more','new-password')}<button class="m">Save password and sign in</button></form><p class="s">${SAME}</p><div class="row"><button id="nopw">Sign in without one</button></div>`],
 in:['You’re signed in',`<p>${esc(x?.email||'')}</p><p id="cs">${cloud.state}.</p><div class="row"><button class="m" data-go="today">Back to today</button><button data-ac="change">Change my password</button><button id="out1">Sign out</button></div><p class="s">Signing out here signs you out of the EC3613 drill in this browser too.</p>`],
 change:['Change your password',`<form class="form">${pwBox('np','New password, 8 characters or more','new-password')}<button class="m">Save password</button></form><p class="s">${SAME}</p><div class="row"><button data-ac="in">Back</button></div>`]}[step];
 v.innerHTML=`<div class="w"><section><h1>${H[0]}</h1>${H[1]}<p id="say" class="saymsg" role="status">${msg||''}</p></section></div>`;
 v.querySelectorAll('[data-ac]').forEach(b=>b.onclick=()=>account(b.dataset.ac));const em=$('#em');if(em)em.value=box('email')||'';
 const here=()=>location.hash==='#account',finishIn=async s=>{keepSes(s);arrived=null;await send()},show=(...a)=>{if(here())account(...a)};
 if($('#out1'))$('#out1').onclick=async()=>{await send();try{await api('/auth/v1/logout?scope=local',{method:'POST',token:sess().token})}catch(e){}sess(null);cloud.state='Saved in this browser only';show('pass')};
 if($('#nopw'))$('#nopw').onclick=async()=>{await finishIn(arrived);show('in')};
 if(step==='new'&&arrived&&!arrived.user)api('/auth/v1/user',{token:arrived.access_token}).then(u=>{arrived.user=u;show('new')}).catch(()=>{arrived=null;show('email',wrong({code:'otp_expired'}))});
 const fm=$('.form');if(fm)fm.onsubmit=async e=>{e.preventDefault();const b=fm.querySelector('button'),was=b.textContent;if(b.disabled)return;b.disabled=true;b.textContent='One moment…';$('#say').textContent='';
  try{if(em)box('email',em.value.trim());
   if(step==='pass'){await finishIn(await api('/auth/v1/token?grant_type=password',{body:{email:em.value.trim(),password:$('#pw').value}}));return show('in')}
   if(step==='email'){await api('/auth/v1/otp?redirect_to='+encodeURIComponent(location.origin+location.pathname),{body:{email:em.value.trim(),create_user:false}});return show('sent')}
   if(step==='sent'){arrived=await redeem($('#al').value);return show('new')}
   if(step==='new'){await setPass(arrived.access_token,$('#np').value);await finishIn(arrived);return show('in','Password saved. Use it with your email from now on.')}
   if(step==='change'){await setPass(await token(),$('#np').value);return show('in','Password saved.')}
  }catch(er){if($('#say'))$('#say').innerHTML=wrong(er)}finally{b.disabled=false;b.textContent=was}}}
