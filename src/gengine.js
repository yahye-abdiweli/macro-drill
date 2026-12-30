// Build the graph: build it, describe it, explain it. Finishing counts as learning the item, never as a pass.
// Draws one graph. Used by the builder and by the finished graphs
function drawer(g,id){const lo=g.lo||0;
 const X=u=>54+u*3.4,Y=u=>20+(100-u)*(lo?2.35:3),H=lo?20+(100-lo)*2.35:320,rd=matchMedia('(prefers-reduced-motion:reduce)').matches;
 const path=c=>'M'+(c.length>3?c.filter(p=>p[0]>=0&&p[0]<=100&&p[1]<=101&&p[1]>=lo):c).map(p=>X(p[0]).toFixed(1)+' '+Y(p[1]).toFixed(1)).join('L');
 const draw=(e,isNew)=>{const k=isNew&&!rd?' class="new"':'',tt=(a,b,t,x='')=>`<text x="${a}" y="${b}" ${x}>${t}</text>`;
  if(e.c)return `<path d="${path(e.c)}" pathLength="1" class="${e.cl}${isNew&&!rd?' new':''}"/>${e.t?tt(X(e.at[0]),Y(e.at[1])+5,e.t,`class="t${e.cl}"`):''}`;
  if(e.p)return `<circle${k} cx="${X(e.p[0])}" cy="${Y(e.p[1])}" r="6"/>${e.t?tt(X(e.p[0])+e.o[0],Y(e.p[1])-e.o[1],e.t):''}`;
  if(e.d){const[a,b]=e.d,z=Y(0);return (e.tx?`<path class="dt" d="M${X(a)} ${Y(b)}V${z}"/>${tt(X(a),z+17,e.tx,'class="sm" text-anchor="middle"')}`:'')+(e.ty?`<path class="dt" d="M${X(a)} ${Y(b)}H54"/>${tt(49,Y(b)+5,e.ty,'class="sm" text-anchor="end"')}`:'')}
  if(e.s)return `<path class="d" d="${path(e.s)}"/>`;
  if(e.w)return tt(X(e.at[0]),Y(e.at[1])+16,e.w,'class="sm"');
  if(e.x)return tt(394,H+(lo?20:38),e.x,'class="ax" text-anchor="end"');
  if(e.y)return tt(54,12,e.y,'class="ax"');return ''};
 const svg=(P,pan,cand,fresh=[])=>`<figure class="gf">${g.pans?`<figcaption>${g.pans[pan]}</figcaption>`:''}<svg viewBox="-34 -6 436 ${H+54}" role="group" aria-label="${id} so far${g.pans?', '+g.pans[pan]:''}"><path class="axis" d="M54 16V${H}M54 ${Y(0)}H396"/>${[...P[pan]].sort((a,b)=>(a.p?1:0)+(b.d||b.s?1:0)-(b.p?1:0)-(a.d||a.s?1:0)).map(e=>draw(e,fresh.includes(e))).join('')}${cand||''}</svg></figure>`;
 return{X,Y,H,rd,path,draw,svg}}
function graphBuild(id){const g=G[id],x=it(id),lo=g.lo||0,P=(g.pans||['']).map(()=>[]);let n=0,miss=0,firstGo=0,asked=0,phase='build';
 const{X,Y,H,rd,path,draw,svg}=drawer(g,id);
 let fresh=[];
 const figs=c=>`<div class="gfs${g.pans?' two':''}">${P.map((_,i)=>svg(P,i,c&&c.pan===i?c.h:'',fresh)).join('')}</div>`;
 const head=(k,t)=>`<div class="stage">${['Build','Describe','Explain'].map((s,i)=>`<span class="${i==k?'on':i<k?'dn':''}">${s}</span>`).join('')}</div><p class="s">${t}</p>`;
 const frame=(a,b)=>{v.innerHTML=`<div class="w"><section><h2>${id}: ${x.t}</h2>${a}<div class="gb${g.pans?' wide':''}">${b}</div></section></div>`};
 const wrongBox=t=>{const f=$('#gfb');f.innerHTML=`<p class="no"><b>Not that one.</b> ${t}</p>`;f.scrollIntoView({block:'nearest'})};
 function build(){key=null;if(n>=g.steps.length){fresh=[];return describe(0)}
  const s=g.steps[n],pan=s.pan||0;let clean=true,opts,cand=null;asked++;
  if(s.pick)opts=s.pick.map((t,i)=>({t,ok:i===0})).sort(()=>Math.random()-.5);
  else{opts=[{...s.right,ok:true},...s.wrong].sort(()=>Math.random()-.5);const used=[];
   const spot=(o,i)=>{if(o.p)return o.p;const vis=o.c.filter(p=>p[0]>=2&&p[0]<=96&&p[1]>=lo+3&&p[1]<=95),L=vis.length>8?vis:Array.from({length:21},(_,j)=>{const t=j/20*(o.c.length-1),q=Math.min(o.c.length-2,Math.floor(t)),f=t-q;return[o.c[q][0]+(o.c[q+1][0]-o.c[q][0])*f,o.c[q][1]+(o.c[q+1][1]-o.c[q][1])*f]});
    let best=L[0],bd=-1e9;for(const p of L){const ub=Math.min(99,...used.map(u=>Math.hypot(u[0]-p[0],u[1]-p[1]))),cb=Math.min(99,...opts.filter(q=>q!==o&&q.c).map(q=>Math.min(...dense(q.c).map(u=>Math.hypot(u[0]-p[0],u[1]-p[1]))))),near=Math.min(cb,30)+Math.min(ub,40)*.4-(ub<15?200:0);if(near>bd){bd=near;best=p}}return best};
   const dense=c=>c.length>8?c:c.slice(1).flatMap((b,i)=>Array.from({length:12},(_,j)=>[c[i][0]+(b[0]-c[i][0])*j/11,c[i][1]+(b[1]-c[i][1])*j/11]));
   opts.forEach(o=>{if(o.p)used.push(o.p)});const h=opts.map((o,i)=>{const p=spot(o,i);if(!o.p)used.push(p);return `<g class="cand" data-c="${i}">${o.c?`<path class="hit" d="${path(o.c)}"/><path class="cd" d="${path(o.c)}"/>`:''}<circle cx="${X(p[0])}" cy="${Y(p[1])}" r="15"/><text x="${X(p[0])}" y="${Y(p[1])+6}" text-anchor="middle">${i+1}</text></g>`}).join('');cand={pan,h}}
  frame((n?'':ideaBox(id))+head(0,(n?'':`<b class="szl">${sizeOf.build(id)}.</b><br>`)+`Step ${n+1} of ${g.steps.length}`),`${figs(cand)}<div class="gq"><h3>${s.q}</h3>${s.pick?'':'<p class="s">Tap it on the graph, or use the buttons.</p>'}<div class="${s.pick?'op':'row'}">${opts.map((o,i)=>`<button data-g="${i}" class="gl">${s.pick?o.t:i+1}</button>`).join('')}</div><div id="gfb" aria-live="polite"></div></div>`);
  fresh=[];const choose=i=>{const o=opts[i],b=v.querySelector(`[data-g="${i}"]`);if(!o||!b||b.disabled)return;
   if(!o.ok){clean=false;miss++;b.disabled=true;b.classList.add('wrong');const c=v.querySelector(`[data-c="${i}"]`);if(c)c.classList.add('bad');return wrongBox(o.why||s.say)}
   if(clean)firstGo++;fresh=s.add;P[pan].push(...s.add);const y=scrollY;
   frame(head(0,`Step ${n+1} of ${g.steps.length}`),`${figs()}<div class="gq"><h3>${s.q}</h3><p class="yes"><b>${s.pick?o.t+'.':'Right.'}</b> ${s.say}</p><p class="s">Draw this piece on your own paper too.</p><div class="row"><button class="m" id="gn">${n+1<g.steps.length?'Next piece':'Describe it'}</button></div></div>`);scrollTo(0,y);key=null;
   $('#gn').onclick=()=>{n++;build();const q=$('.gfs');if(q&&(q.getBoundingClientRect().top<0||q.getBoundingClientRect().top>innerHeight*.5))q.scrollIntoView({block:'start'})};$('#gn').focus({preventScroll:true});$('#gn').scrollIntoView({block:'nearest'})};
  v.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>choose(+b.dataset.g));v.querySelectorAll('[data-c]').forEach(c=>c.onclick=()=>choose(+c.dataset.c));
  key=e=>{if(/^[1-4]$/.test(e.key))choose(e.key-1)}}
 function describe(){key=null;const D=g.desc,r=D.map(()=>null),O=['Up','Down','Same','Unclear'];
  frame(head(1,'What happened to each one? Read it off your graph.'),`${figs()}<div class="gq">${D.map((d,i)=>`<div class="dr"><span id="dl${i}">${d[0]}</span><div role="group" aria-labelledby="dl${i}">${O.map(o=>`<button data-i="${i}" data-v="${o}" aria-pressed="false">${o}</button>`).join('')}</div></div>`).join('')}<div class="row"><button class="m" id="gc" disabled>Check</button></div><div id="gfb" aria-live="polite"></div></div>`);
  v.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>{r[+b.dataset.i]=b.dataset.v;v.querySelectorAll(`[data-i="${b.dataset.i}"]`).forEach(z=>z.setAttribute('aria-pressed',z===b));$('#gc').disabled=r.includes(null)});
  $('#gc').onclick=()=>{let ok=0;D.forEach((d,i)=>{asked++;if(r[i]===d[1]){ok++;firstGo++}else miss++;v.querySelectorAll(`[data-i="${i}"]`).forEach(z=>{z.disabled=true;if(z.dataset.v===d[1])z.classList.add('right');else if(z.dataset.v===r[i])z.classList.add('wrong')})});$('#gc').parentNode.remove();
   $('#gfb').innerHTML=`<p class="${ok===D.length?'yes':'no'}"><b>${ok} of ${D.length}.</b> ${g.note||''}</p><div class="row"><button class="m" id="gn">Explain it</button></div>`;$('#gn').onclick=explain;$('#gn').focus({preventScroll:true});$('#gn').scrollIntoView({block:'nearest'})};scrollTo(0,0)}
 function explain(){key=null;const W=g.why,bank=W.map((t,i)=>({t,i})).sort(()=>Math.random()-.5);if(bank.every((b,i)=>b.i===i))bank.reverse();let at=0,clean=true;
  frame(head(2,'Put the reasons in order, as you would write them in the exam.'),`${figs()}<div class="gq"><ol class="chain" id="ch"></ol><div class="op" id="bk">${bank.map((b,j)=>`<button data-w="${j}">${b.t}</button>`).join('')}</div><div id="gfb" aria-live="polite"></div></div>`);
  v.querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>{const z=bank[+b.dataset.w];if(z.i!==at){clean=false;miss++;b.classList.add('wrong');setTimeout(()=>b.classList.remove('wrong'),900);return wrongBox(at===0?'Start with what changed.':z.i>at?'Something has to come before that.':'')}
   if(clean)firstGo++;asked++;clean=true;at++;$('#gfb').innerHTML='';const li=document.createElement('li');li.textContent=z.t;$('#ch').append(li);b.remove();
   if(at===W.length){st(id).l=dk();save();$('#bk').remove();$('#gfb').innerHTML=`<p class="yes"><b>${firstGo} of ${asked} right first time.</b> ${miss?'The slips are the bits to watch when you draw it.':'Now do it without any help.'}</p><h3 style="margin-top:20px">Now shut the laptop and draw it blank</h3><p>You were given the pieces here. On paper you have to remember them. ${sizeOf.blank(id)}.</p><div class="row"><button class="m" data-blank="${id}">Do it blank</button><button id="gt">Try a changed version</button><button id="ga">Build it again</button></div>`;$('#gt').onclick=()=>twist(id);$('#ga').onclick=()=>{graphBuild(id);scrollTo(0,0)};$('#gfb').scrollIntoView({block:'nearest'})}});scrollTo(0,0)}
 build();scrollTo(0,0)}
