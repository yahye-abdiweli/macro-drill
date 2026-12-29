// Looking back: one page for each day. Finished pages are always kept online. Every typed line is also kept in this browser, without the online size limit
const ekey=e=>e.u+e.x+e.n+e.p,archGet=()=>{try{const a=JSON.parse(localStorage['macro623.all']||'[]');return Array.isArray(a)?a:[]}catch(e){return[]}};
const archPut=L=>{try{const M=new Map(archGet().map(e=>[ekey(e),e])),n=M.size;(L||[]).forEach(e=>M.set(ekey(e),e));if(M.size>n)localStorage['macro623.all']=JSON.stringify([...M.values()].sort((a,b)=>a.u-b.u).slice(-6000))}catch(e){}};
const allH=()=>{const M=new Map();for(const e of[...archGet(),...(S.h||[])])if(e&&it(e.x)&&Array.isArray(e.t)&&(e.p==='F'||e.p==='V'||it(e.x).steps[e.n]))M.set(ekey(e),e);return[...M.values()].sort((a,b)=>a.u-b.u)};
const DAY0='2026-12-27',hm=u=>new Date(u).toTimeString().slice(0,5),minsOn=d=>Math.round(sumOn('m',d)/60),shiftD=(d,n)=>{const x=new Date(d+'T12:00');x.setDate(x.getDate()+n);return dayOf(x.getTime())};
const dayNav=d=>{const R=dayOf(Date.now()),n=shiftD(d,1);return `<button data-go="day-${shiftD(d,-1)}"${d<=DAY0?' disabled':''}>← Day before</button><button data-go="${n>=R?'today':'day-'+n}">Day after →</button><button data-go="today">Back to today</button>`};
// How things stood at the end of each day. Saved as he works. Days from before this existed are worked out from the log
const snapGet=()=>{try{return JSON.parse(localStorage['macro623.snap']||'{}')||{}}catch(e){return{}}};
function snapPut(d){try{const A=snapGet(),c={};for(const k in S.c)c[k]=S.c[k].b;A[d]={i:S.i,c,al:S.al.day===d?d:'',tk:S.tk};localStorage['macro623.snap']=JSON.stringify(A)}catch(e){}}
// Monday 28 December came before the log: M1 ended on 12 of 13 and M3 on 10 of 11
const DAY1={'2026-12-28':{M1:{l:'2026-12-28',last:'2026-12-28',a:2,f:2,m:1,u:1},M3:{l:'2026-12-28',last:'2026-12-28',a:1,f:1,m:1,u:2}}};
function asOf(d){const A=snapGet();let i,c,al,tk,k=A[d]?d:!pagesOn(d)&&!rightOn(d)?Object.keys(A).filter(x=>x<d).sort().pop():null;
 if(k){const z=A[k];i=JSON.parse(JSON.stringify(z.i));c=Object.fromEntries(Object.entries(z.c).map(([q,b])=>[q,{b}]));al=k===d?z.al:'';tk=z.tk||{}}
 else{const H=allH().filter(e=>dayOf(e.u)<=d);i={};c=Object.fromEntries(Object.entries(S.c).filter(([,x])=>x.u&&dayOf(x.u)<=d));al=Object.values(S.al).some(x=>x&&x.u&&dayOf(x.u)===d)?d:'';tk=Object.fromEntries(Object.entries(S.tk).filter(([q])=>q<=d));
  for(const {id} of ITEMS){const s=S.i[id]||{},F=H.filter(e=>e.p==='F'&&e.x===id),z=F[F.length-1],o={};
   if(s.last&&s.last<=d)Object.assign(o,s);else if(z){o.last=dayOf(z.u);o.a=F.length;o.u=z.u;if(z.y<z.n){o.m=z.n-z.y;o.f=1}else o.p=dayOf(z.u)}else if(pagesOn(d)&&DAY1[d]&&DAY1[d][id])Object.assign(o,DAY1[d][id]);
   const l=H.filter(e=>e.p==='L'&&e.x===id).pop();if(s.l&&s.l<=d)o.l=s.l;else if(l)o.l=dayOf(l.u);if(s.v&&s.v<=d)o.v=s.v;i[id]=o}}
 return{...S,i,c,al:{day:al},tk}}
// The whole Today page as it stood that day, then the details underneath
function dayPage(d){const real=S;if(d<dayOf(Date.now())){const past=asOf(d);try{S=past;VIEW=d;today()}finally{VIEW=null;S=real}}else today();
 v.insertAdjacentHTML('beforeend',dayMore(d));
 v.querySelectorAll('[data-seen]').forEach(z=>z.addEventListener('toggle',()=>{if(!z.open)return;z.dataset.seen.split(',').forEach(x=>{st(x).o=dk()});save()}))}
function dayMore(d){const H=allH(),D=H.filter(e=>dayOf(e.u)===d),pl=(n,w)=>`${n} ${w}${n===1?'':'s'}`;
 const said=e=>e.t.length?e.t.map(q=>`“${esc(q[0])}”`).join(', then '):'';
 const line=e=>{const s=it(e.x).steps[e.n];return `<li class="${e.y?'ok':'no'}"><b>${s[0]}</b><span>${e.y?'Right':'Missed'}${said(e)?`. You typed: ${said(e)}`:''}</span>${e.y?'':`<div class="m1">${s[1]}</div>`}</li>`};
 const pages=D.filter(e=>e.p==='F').map(f=>{const prev=H.filter(e=>e.p==='F'&&e.x===f.x&&e.u<f.u).pop(),L=new Map();H.filter(e=>e.p==='B'&&e.x===f.x&&e.u<=f.u&&(!prev||e.u>prev.u)).forEach(e=>L.set(e.n,e));const ls=[...L.values()].sort((a,b)=>a.n-b.n),full=f.y>=f.n;
  return `<details class="dp" data-seen="${f.x}"><summary><b>${f.x}</b><span>${it(f.x).t}<small>${hm(f.u)}, tap to see the lines</small></span><em class="${full?'ok':'no'}">${f.y} of ${f.n}</em></summary>${ls.length?`<ul>${ls.map(line).join('')}</ul>`:'<p class="s">You marked this one yourself, so there are no typed lines.</p>'}<div class="row"><button data-go="q-${f.x}">Open ${f.x}</button></div></details>`});
 const n=pagesOn(d),gone=n-pages.length,les=[...new Set(D.filter(e=>e.p==='L').map(e=>e.x))].map(x=>{const L=new Map();D.filter(e=>e.p==='L'&&e.x===x).forEach(e=>L.set(e.n,e));const a=[...L.values()];return `<li><b>${x}</b><span>${it(x).t}. ${pl(a.length,'line')} seen, ${a.filter(e=>e.y).length} right on the last try</span></li>`});
 const cs=CARDS.filter(c=>S.c[c[0]]&&S.c[c[0]].u&&dayOf(S.c[c[0]].u)===d),ms=cs.filter(c=>S.c[c[0]].b===0),V=D.filter(e=>e.p==='V'),typed=D.map(said1).join('\n');
 const pc=ms.map(c=>{const q=mkc(c);return `<div class="st"><div class="m1">${q.k==='c'?'Finish the sentence':q.q} <small class="s">${nm(q.it)}</small></div><div class="m1" style="color:var(--ok)">${truth(q)}</div></div>`}).join('');
 return `<div class="w" id="more"><section><h1>What you did</h1>${n||D.length||cs.length?'':'<p>Nothing recorded this day.</p>'}</section>
 ${n?`<section><h2>Blank pages</h2>${pages.length?'<p class="s">Opening a page here shows the answers, so it can’t count as a cold pass today.</p>':''}${pages.join('')}${gone>0?`<p class="s">${pages.length?`${pl(gone,'more page')} that day, but the lines weren’t`:`The site counted ${pl(gone,'page')}, but the lines weren’t`} kept. It started keeping them on 29 December.</p>`:''}</section>`:''}
 ${les.length?`<section><h2>Lessons</h2><ul class="dl">${les.join('')}</ul></section>`:''}
 ${cs.length?`<section><h2>Cards</h2><p>${ms.length?`${pl(ms.length,'card')} still missed from this day.`:'No misses left from this day.'} A card you’ve done again since moves to the later day.</p>${pc}${ms.length?'<div class="row"><button data-deck="!">Drill the cards I missed</button></div>':''}</section>`:''}
 ${V.length?`<section><h2>Changed questions</h2><p>${V.filter(e=>e.y).length} of ${V.length} right.</p></section>`:''}
 ${typed?`<section><details class="dp" data-seen="${[...new Set(D.map(e=>e.x))].join(',')}"><summary style="display:flex">▸ Everything you typed</summary><textarea id="dt" readonly>${esc(typed)}</textarea><div class="row"><button data-copy="dt">Copy it</button></div></details></section>`:''}</div>`}
archPut(S.h);
// The state on opening is how the last day he worked ended
{const u=Math.max(0,...[...Object.values(S.i),...Object.values(S.c)].map(x=>x.u||0)),d=u?dayOf(u):'';if(d&&d<=dk()&&!snapGet()[d]&&d>='2026-12-29')snapPut(d)}
