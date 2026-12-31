// Checks a typed line. Forgives notation, order, spelling and rearranged algebra. Doesn't forgive a wrong sign, a missing term or an unfinished answer.
const CHECK=(()=>{
const UP='rise|rises|rose|rising|increas|up|higher|more|grow|larger|bigger|greater|above|↑',DN='fall|falls|fell|falling|decreas|down|lower|less|drop|reduc|smaller|below|decline|↓',SM='same|unchang|constant|unaffected|stay|still|cancel|nothing|no change|no effect|not change|doesnt change|not move|doesnt move|not affect|doesnt affect',AM='may|might|either|ambiguous|depends|depend|uncertain|unclear|unknown|could|cant|cannot';
const e=(q,x)=>({k:'e',q,x}),iq=(q,who)=>({k:'q',q,who}),m=(c,u,s)=>({k:'m',c,u,s}),n=v=>({k:'n',v}),w=(l,a)=>({k:'w',l,a}),d=(l,v,want,cls)=>({k:'d',l,v,want,cls:cls||[UP,DN,SM],far:!!cls}),no=(a,msg)=>({k:'x',a,msg}),any=(...o)=>({any:o}),free=c=>({k:'f',c});
const R=[w('which way it shifts','right'),no('left','Check which way it shifts.')],LV='l|leisure',CV='c|cd|consumption|consume|spending',NV='n|nd|ns|labour|labor|employment|hours|workers|hire|hires',YV='y|ys|gdp|output',RV='r|interest',WV='w|wage|wages';
const SY={
M1:'C1:C1,C_1,c1|C2:C2,C_2,c2|we:we,w_e|β:β,B,b|λ:λ,l|r|s:s,S,savings|ℒ:ℒ,L',
M2:"c':c',c2,c_2,C'|c:c,c1,c_1,C|we:we,w_e|y':y',y2,y_2|y:y,y1,y_1|t':t',t2,t_2|t:t,t1,t_1|r1:r1,r_1|r2:r2,r_2|r|β:β,B,b",
M3:'C:C,c|l|h|w|π:π,p|β:β,B,b|λ:λ|ℒ:ℒ,L|N:N^s,N_s,Ns,N^S,NS,N,n',
M4:'π:π|z|K:K,k|α:α,a|N:N^D,N^d,N_d,ND,Nd,N,n|w|MPN:MPN,MP_N,MPL,mpn|Y',
M5:'π:π|z|K:K,k|N:N^D,N^d,N_d,ND,Nd,N,n|w|MPN:MPN,MP_N,MPL,mpn|Y',
M6:"MPK':MP'_K,MP'K,MPK',MP_K',MP_K,MPK,MPk',MPk,mpk',mpk|MC:MC(I),MC|MB:MB(I),MB|K':K',K2|K|I:I,i|d|π':π',π2|π|Y':Y',Y2|Y|w':w',w2|w|N':N',N2|N|V:V,v|r",
M7:'',G10:"c':c'|c:c,C|y':y'|y|t':t'|t|p|H:H,h|r"};
const C={
M1:[any([e('s=we-C1'),e('C2=(1+r)s')],[e('C2=(1+r)(we-C1)')]),[e('C1+C2/(1+r)=we')],[m(['C1','C2'],'ln C1+β ln C2','C1+C2/(1+r)=we')],[e('ℒ=ln C1+β ln C2+λ(C1+C2/(1+r)-we)','ℒ')],[e('1/C1+λ=0')],[e('β/C2+λ/(1+r)=0')],[e('C1+C2/(1+r)-we=0')],[e('C2=β(1+r)C1','C2')],[e('C1(1+β)=we')],[e('C1=we/(1+β)','C1')],[e('C2=β(1+r)we/(1+β)','C2')],[e('s=βwe/(1+β)','s')],
[w('what happens to s*',SM+'|no|not|doesnt'),w('the first effect','substitution'),w('the second effect','income'),w('why they leave s* where it is','cancel|offset|counteract|balance|equal|opposite')]],
M2:[[e("we=y-t+(y'-t')/(1+r)",'we')],[m(['c',"c'"],"ln c+β ln c'","c+c'/(1+r)=we")],[e('c=we/(1+β)','c')],[iq('c>y-t','borrow'),iq('c<y-t','lend')],[iq("(y'-t')/(y-t)>β(1+r2)",'borrow')],[iq("(y'-t')/(y-t)<β(1+r1)",'lend')],[iq("(y'-t')/(y-t)>β(1+r1)"),iq("(y'-t')/(y-t)<β(1+r2)")]],
M3:[[e('C=w(h-l)+π')],[m(['C','l'],'ln C+β ln l','C=w(h-l)+π')],[e('ℒ=ln C+β ln l+λ(C-w(h-l)-π)','ℒ')],[e('1/C+λ=0')],[e('β/l+λw=0')],[e('C-w(h-l)-π=0')],[e('C=wl/β','C')],[e('wl/β=wh-wl+π')],[e('wl(1+β)=β(wh+π)')],[e('l=β(wh+π)/(w(1+β))','l')],[e('N=(wh-βπ)/(w(1+β))','N')]],
M4:[[m(['N'],'zK^α N^(1-α)-wN')],[e('(1-α)zK^α N^(-α)-w=0')],any([e('MPN=w')],[w('what one more worker adds','marginal|mpn|mpl|adds'),w('what it is compared with',WV+'|cost')]),[e('N^α=(1-α)zK^α/w')],[e('N=K(z(1-α)/w)^(1/α)','N')],[d('what happens to labour demand',NV+'|demand|it',DN),w('the slope of the curve','slope|slopes|sloping|downward|negative')]],
M5:[[m(['N'],'ln z+2/3 ln K+1/3 ln N-wN')],[e('1/(3N)-w=0')],any([e('MPN=w')],[w('what one more worker adds','marginal|mpn|mpl|adds'),w('what it is compared with',WV+'|cost')]),[e('N=1/(3w)','N')],[d('what happens to labour demand',NV+'|demand|it',DN),w('the slope of the curve','slope|slopes|sloping|downward|negative|hyperbola')],[w('the wage axis',WV),w('the labour axis',NV),w('the shape of the curve',DN+'|downward|slope|slopes|hyperbola')]],
M6:[[e("K'=(1-d)K+I","K'")],[e('π=Y-wN-I','π')],[e("π'=Y'-w'N'+(1-d)K'","π'")],[e("V=π+π'/(1+r)",'V')],[e('MC=1','MC')],[e("MB=(MPK'+1-d)/(1+r)",'MB')],[e("MPK'-d=r")],[w('what the firm does','invest'),w('the net marginal product','marginal|mpk|mp|net'),w('the interest rate','interest|r'),w('when to stop','until|equal|equals|same|till|=')]],
M7:[[d('consumer 1','1|one|first','sav|saver|lend|lender',['sav|saver|lend|lender','borrow']),d('consumer 2','2|two|second','borrow',['sav|saver|lend|lender','borrow'])],[n(7)],[n(6)],[w('the new year 1 tax','1|one'),w('the new year 2 tax','3|three')],[n(7)],[n(6.17)],[d('consumer 1','1|one|first',SM+'|sav',[UP,SM+'|sav',DN]),d('consumer 2','2|two|second',UP,[UP,SM+'|sav',DN])],[w('the interest rate','rate|rates|interest|expensive|20%|cheap'),w('borrowing','borrow|loan'),w('who it is compared with','government|gov|govt')]],
G1:[[w('the leisure axis',LV),w('the consumption axis',CV),w('the limit on time','h|hours|time|kink|b')],[w('where the line starts','b|kink|corner|endowment|h'),w('the slope','w|w1|-w|-w1|wage|slope'),w('where the curve goes','touch|touches|tangent|f|i1')],[w('where the new line starts','same|b'),w('how steep it is','steeper|steep|w2|-w2'),no('flatter','Check how steep the new line is.')],[w('which slope it has','new|w2|-w2|parallel'),w('which curve it touches','i1|old|original|first|o')],[w('the name of the effect','substitution|sub'),d('leisure',LV,DN),d('consumption',CV,UP)],[w('the name of the effect','income'),d('consumption',CV,UP),d('leisure',LV,UP)],[d('consumption',CV,UP),w('whether leisure is certain',AM)]],
G2:[[w('the labour axis',NV),w('the money axis','revenue|cost|output|costs')],[w('the shape of revenue','curve|curved|concave|flatten|flattens|diminish|zf'),w('the shape of cost','straight|line|linear')],[w('how the new line is drawn','parallel|same slope|slope'),w('how it meets the curve','touch|touches|touching|tangent')],[w('what is biggest','profit|gap|difference|maximum|biggest'),w('the condition','mpn|slope|slopes|marginal')],[w('how steep the cost line is now','flatter|flat|shallower|less steep')],[d('labour',NV+'|demand|demanded',UP)]],
G3:[[w('the quantity axis',NV),w('the price axis',WV)],[w('which curve moves','supply|ns|n^s|n_s'),...R],[w('working now','now|today|current|present'),w('compared with when','later|future|tomorrow|save|saving')],[d('employment',NV,UP),d('the wage',WV,DN)]],
G4:[[w('the leisure axis',LV),w('the consumption axis',CV),w('where the curve ends','-g|g|below')],[w('which end stays put','same|-g|g'),w('what the rest does',UP+'|steeper')],[w('where it ends now','g/z|-g/z'),w('how it moves','parallel|'+UP)],[w('how the two effects compare','cancel|offset|equal|balance|same|unchanged')],[w('the name of the effect','income'),d('consumption',CV,UP),d('leisure',LV,UP)],[d('consumption',CV,UP),d('output',YV,UP),w('whether employment is certain',AM+'|'+DN)]],
G5:[[w('the axes','now|current|c1|consumption|c'),w('the slope','1+r|-(1+r)|slope'),w('where the endowment is','low|lower|bottom|right|below')],[w('how the curve meets the line','touch|touches|tangent'),w('which way from the endowment','left|up|above'),w('what the gap is','sav|savings|lend')],[w('which way E moves','up|along|left'),w('whether the line changes','same|along')],[d('savings','sav|savings|saving|s|they|lending',DN)],[w('yes or no','yes|holds|applies|hold'),w('the reason','wealth|lifetime|present|pv|timing')]],
G6:[[w('the quantity axis','credit|loan|loans|lending|borrowing'),w('the price axis',RV),w('the vertical line','vertical|b|b1')],[w('how much it borrows',UP+'|right|b2')],[w('which curve moves','sav|savings|saving|sp|s|save'),w('which way it shifts','right|more|increas'),w('by how much','same|equal|whole|all|equally'),no('left','Check which way it shifts.')],[w('what happens to r',SM+'|r1|equal')]],
G7:[[w('the income axis','y|income'),w('the consumption axis',CV)],[w('which way it shifts','down|downward|downwards|lower|falls|fall')],[w('consuming now','now|current|today|present'),w('why it changes','dear|dearer|expensive|cost|costs|save|saving|savings|substitution|later|future')],[w('its name','mpc|propensity')]],
G8:[[w('the investment axis','i|id|i^d|investment|invest'),w('the interest rate axis',RV),w('the shape of the curve',DN+'|downward|mpk|slope|negative')],[...R],[w('what z′ changes','mpk|mp|marginal|mpk\''),w('which way',UP)]],
G9:[[w('the labour panel',WV+'|labour'),w('the output panel','r|interest|output')],[w('which curve moves','supply|ys|y^s'),...R,d('r',RV,DN),d('output',YV,UP)],[...R],[w('which way it shifts','left'),no('right','Check which way it shifts.')],[d('output',YV,UP),d('r',RV,DN),d('the wage',WV,UP),d('employment',NV,UP)],[d('consumption',CV+'|both',UP),d('investment','i|investment|both',UP)]],
G10:[[iq('c<y-t+pH/(1+r)')],[w('the axes',CV+"|c'"),w('where the line drops','vertical|straight down|kink|corner|drops|drop|b')],[w('where they end up','corner|b|kink')],[w('the vertical part','left|in|inward|inwards'),w('the sloping part','down|lower|below|in|inward|inwards|falls')],[d('consumption now',CV+'|current',DN),w('consumption later',SM+"|y'-t'")]],
W1:[[d('productivity','z|productivity|tfp|it',UP)],[d('the marginal product','mpn|mpl|marginal|product',UP)],[w('the marginal product','mpn|mpl|marginal|mpn=w'),w('how it links to demand','demand|nd|hire|hires|mpn=w')],[w('which curve','demand|nd|n^d'),...R],[w('how many it hires',UP),w('the wage it compares at',WV)],[w('something to draw','sketch|graph|diagram|draw|drawing|curve|nd')]],
W2:[[d('taxes','t|tax|taxes|taxation',UP)],[w('the name of the effect','income|poorer|wealth'),d('consumption',CV+'|both',DN),d('leisure',LV+'|both',DN)],[d('output',YV+'|real',UP),w('why output changes','work|working|labour|n|hours|employment|leisure')],[d('private spending',CV+'|private',DN)],[w('how complete it is','part|partly|partial|partially|not fully|incomplete|less|not all')],[d('the wage',WV,DN),{...d('the marginal product','mpn|mpl|marginal',DN),o:1}]],
W3:[[w('what doesn’t matter','timing|when'),w('what it doesn’t change','consumption|interest|r|nothing|effect|affect|matter'),w('what must stay fixed','given|spending|g|path')],[w('what comes later','later|future'),w('what people do','sav|save|saved|savings|present|pv')],[w('who pays and who gains','redistribut|distribut|different|unequal|between|some')],[w('who pays it back','generation|generations|children|die|dead|unborn')],[w('the type of tax','lump|lump-sum|distort|proportional')],[w('the market that goes wrong','credit|borrow|borrowing|imperfect|constraint|constraints|limits')],[free(5)]],
W4:[[w('the net marginal product','mpk|mp|marginal|net|return'),w('which way it shifts','left'),no('right','That is the other effect.')],[w('what happens to capital','k|capital|k\''),w('the marginal product','mpk|mp|marginal|productive|mpk\''),w('which way it shifts','right')],[w('how certain it is',AM+'|opposite|against|work against|ambiguous')],[free(2)]],
W5:[[d('output',YV,UP),d('employment',NV,UP),d('r',RV,DN),d('the wage',WV,UP)],[d('output',YV,UP),d('r',RV,UP),d('the wage',WV,DN)],[d('output',YV+'|both',UP),d('employment',NV+'|both',UP)],[w('how certain it is',AM+'|opposite|unsure|not certain')],[w('consumption',CV),w('investment','i|investment'),w('what it depends on','if|beat|beats|outweigh|outweighs|depends|when|unless')],[free(1)]]};

// Reading maths
const sup={'⁰':0,'¹':1,'²':2,'³':3,'⁴':4,'⁵':5,'⁶':6,'⁷':7,'⁸':8,'⁹':9,'⁻':'-','⁺':'+','ᵅ':'α','ᵈ':'d','ᴰ':'D','ˢ':'s','ᵖ':'p'},sub='₀₁₂₃₄₅₆₇₈₉';
const tidy=s=>s.replace(/ₖ/g,'K').replace(/[₀-₉]/g,c=>sub.indexOf(c)).replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺ᵅᵈᴰˢᵖ]+/g,t=>{const u=[...t].map(c=>sup[c]).join('');return /^[dDsp]$/.test(u)?'^'+u:'^('+u+')'}).replace(/[−–—]/g,'-').replace(/[×·⋅]/g,'*').replace(/÷/g,'/').replace(/[\[{]/g,'(').replace(/[\]}]/g,')').replace(/[′’‘`´]/g,"'").replace(/½/g,'(1/2)').replace(/⅓/g,'(1/3)').replace(/⅔/g,'(2/3)')
 .replace(/≥|=>(?=.*[a-z(])/g,x=>x==='≥'?'>':' ; ').replace(/≤/g,'<').replace(/>=/g,'>').replace(/<=/g,'<').replace(/→|⇒|∴/g,' ; ').replace(/\bbeta\b/gi,'β').replace(/\blambda\b/gi,'λ').replace(/\balpha\b/gi,'α').replace(/\bpi\b/gi,'π').replace(/beta/gi,'β').replace(/lambda/gi,'λ').replace(/alpha/gi,'α')
 .replace(/([A-Za-z])\s*\^\s*\(\s*([dDsS])\s*\)/g,'$1^$2').replace(/√/g,'sqrt').replace(/\*(?=\s*([=<>,;)+\-\/]|$))/g,'').replace(/\s+/g,' ').trim();
const syms={};const symOf=id=>syms[id]||(syms[id]=(SY[id]||'').split('|').filter(Boolean).flatMap(p=>{const[a,b]=p.split(':');return(b?[...b.split(','),a]:[a]).map(z=>[z,a])}).sort((a,b)=>b[0].length-a[0].length));
function lex(s,id){const o=[],Y=symOf(id);let i=0;while(i<s.length){const r=s.slice(i);let t;if(r[0]===' '){i++;continue}if(t=r.match(/^\d+(\.\d+)?%?/)){o.push({n:t[0].endsWith('%')?parseFloat(t[0])/100:+t[0]});i+=t[0].length;continue}if(t=r.match(/^(ln|log|sqrt)/i)){o.push({f:t[0].toLowerCase()==='sqrt'?'sqrt':'ln'});i+=t[0].length;continue}if('+-*/^()'.includes(r[0])){o.push(r[0]);i++;continue}
 const y=Y.find(z=>r.startsWith(z[0]))||Y.find(z=>r.toLowerCase().startsWith(z[0].toLowerCase()));if(!y)throw new Error(r.match(/^[A-Za-z]+|^./)[0]);o.push({v:y[1]});i+=y[0].length}return o}
// tight: 1/3w is read as 1/(3w)
function parse(s,id,tight){const T=lex(s,id);let p=0;const st=t=>t&&(typeof t==='object'||t==='('),V=new Set();
 const E=()=>{let a=M();while(T[p]==='+'||T[p]==='-'){const o=T[p++],l=a,r=M();a=o==='+'?x=>l(x)+r(x):x=>l(x)-r(x)}return a};
 const J=()=>{let a=U();while(st(T[p])){const l=a,r=P();a=x=>l(x)*r(x)}return a};
 const M=()=>{let a=tight?J():U();for(;;){if(T[p]==='*'||T[p]==='/'){const o=T[p++],l=a,r=tight?J():U();a=o==='*'?x=>l(x)*r(x):x=>l(x)/r(x)}else if(!tight&&st(T[p])){const l=a,r=P();a=x=>l(x)*r(x)}else return a}};
 const U=()=>{if(T[p]==='-'){p++;const a=U();return x=>-a(x)}if(T[p]==='+'){p++;return U()}return P()};
 const P=()=>{const a=A();if(T[p]==='^'){p++;let r;if(T[p]==='-'){p++;const q=P();r=x=>-q(x)}else r=P();return x=>Math.pow(a(x),r(x))}return a};
 const A=()=>{const t=T[p++];if(t===undefined)throw new Error('end');if(t==='('){const a=E();if(T[p++]!==')')throw new Error('bracket');return a}if(t.n!==undefined)return()=>t.n;if(t.v){V.add(t.v);return x=>x[t.v]}if(t.f){if(!st(T[p]))throw new Error('end');const a=P();return t.f==='ln'?x=>Math.log(a(x)):x=>Math.sqrt(a(x))}throw new Error(String(t))};
 const f=E();if(p<T.length)throw new Error(T[p]===')'?'bracket':'end');return{f,V,one:T.length===1&&T[0].v}}
const rnd=(a,b)=>a+Math.random()*(b-a);
function env(vs){const x={};for(const v of vs)x[v]=v==='α'?rnd(.25,.75):/^t/.test(v)?rnd(.1,.6):/^y|^h$|^Y/.test(v)?rnd(1.5,3):/^r|^d$/.test(v)?rnd(.05,.9):v==='λ'?-rnd(.3,2):rnd(.4,2.4);return x}
function root(g,x,v){const pts=[];for(let i=0;i<=160;i++)pts.push(Math.exp(-6+i*.0625));const all=v==='λ'||v==='ℒ'||v==='V'||v==='N'||v[0]==='π'||v[0]==='Y'?[...pts.map(z=>-z).reverse(),...pts]:pts;let a=null,fa;for(const z of all){const y={...x,[v]:z},q=g(y);if(!isFinite(q)){a=null;continue}if(a!==null&&fa*q<=0&&Math.sign(a)===Math.sign(z)){let l=a,h=z,fl=fa;for(let k=0;k<90;k++){const mm=(l+h)/2,fm=g({...x,[v]:mm});if(fl*fm<=0)h=mm;else{l=mm;fl=fm}}const s=(l+h)/2;if(Math.abs(g({...x,[v]:s}))<1e-6)return{...x,[v]:s}}a=z;fa=q}return null}
const near=(p,x)=>{const a=p[0].f(x),b=p[1].f(x);return Math.abs(a-b)<=1e-5*(Math.abs(a)+Math.abs(b)+1e-3)};
// Two equations match when each one holds wherever the other does
function same(u,g){const vs=[...new Set([...u[0].V,...u[1].V,...g[0].V,...g[1].V])];const gv=new Set([...g[0].V,...g[1].V]);if(vs.some(v=>!gv.has(v)))return false;let hits=0,off=0;
 for(const[from,to]of[[g,u],[u,g]])for(let k=0,got=0;k<14&&got<4;k++){const fv=[...from[0].V,...from[1].V],v=fv[k%fv.length];if(!v)return false;const x=root(y=>from[0].f(y)-from[1].f(y),env(vs),v);if(!x)continue;got++;if(!near(to,x))return false;hits++}
 for(let k=0;k<6;k++)if(!near(u,env(vs)))off++;return hits>=4&&off>=4}
const RD=(s,id)=>{const o=[];for(const t of[false,true])try{o.push(Object.assign(parse(s,id,t),{t}))}catch(x){if(!t)var er=x}if(!o.length)throw er;return o};
const flip=p=>({...p,f:x=>p.f({...x,'λ':-x['λ']})});
const segs=s=>s.split(/[;,\n]|\.(?=\s|$)|\bso\b|\band\b|\btherefore\b|\bthen\b|\bwhere\b|\bhence\b|\bthus\b/i).map(z=>z.trim()).filter(Boolean);
const strip=z=>z.replace(/\b(borrower|borrow|borrows|lender|lend|lends|neither|if|when|foc|for|constraint|budget|lagrangian|lagrange|savings?|labour|supply|demand|profit|value|max|is)\b\s*:?/gi,m=>/^savings?$/i.test(m)?'':'').replace(/^\s*[:.]+/,'').replace(/[.:]\s*$/,'').trim();
const cut2=z=>{const o=[];if((z.match(/=/g)||[]).length<2)return o;for(let i=1;i<z.length;i++)if(z[i]===' '){const a=z.slice(0,i).trim(),b=z.slice(i).trim();if([a,b].every(q=>q.split('=').length===2&&q.split('=').every(w=>w.trim())))o.push(a,b)}return o};
function eqs(s,id,er){const o=[],S0=segs(s);S0.forEach((z,n)=>{const k=o.length;eq1(z,id,er,o);if(o.length>k)o.last=[k,o.length];const c=cut2(strip(z));if(c.length){const e2=[],m=o.length;c.forEach(q=>eq1(q,id,e2,o));if(o.length>m)o.last=null}});return o}
function eq1(z,id,er,o){for(const _ of[0]){const parts=strip(z).split('=').map(q=>q.trim());if(!parts.some(Boolean))continue;let R;try{R=parts.filter(Boolean).map(q=>RD(q,id))}catch(x){er.push(x.message);continue}if(R.length===1)o.push({one:R[0]});for(let i=0;i<R.length;i++)for(let j=i+1;j<R.length;j++)for(const a of R[i])for(const b of R[j])if(a.t===b.t||R[i].length<2||R[j].length<2)o.push({p:[a,b],t:a.t||b.t,zero:/^0$/.test(parts[parts.length-1])})}}
const goalP=(q,id)=>q.split('=').map(z=>parse(z,id,false));
function doE(g,s,id,ctx,er){const G=goalP(g.q,id),U=eqs(s,id,er),lam=g.q.includes('λ')&&!g.strict;let part=null;
 for(const u of U){const tries=u.p?[[u.p,'']]:u.one.flatMap(o=>[...(g.x?[[[G[0],o],'']]:[]),...(/=0$/.test(g.q)?[[[o,G[1]],'Add “= 0” at the end.']]:[])]);
  for(const[p,note]of tries)for(const sg of lam?[1,-1]:[1]){const q=sg<0?p.map(flip):p;if(!same(q,G))continue;
   if(g.x){const iso=p.some((z,i)=>z.one===g.x&&!p[1-i].V.has(g.x));if(!iso){part={close:`Right so far, but it isn’t finished. Get ${pretty(g.x)} on its own.`};continue}}
   if(lam){if(ctx.lam&&ctx.lam!==sg){part={close:'λ has the opposite sign to your earlier line. Check your signs.'};continue}ctx.lam=sg}
   const nt=[note];if(sg<0)nt.push('Your λ has the opposite sign to the answer’s. That’s fine as long as you keep it that way.');if(u.t&&!same(goodLoose(u,sg),G))nt.push('Put brackets round the whole bottom of the fraction.');if(g.x==='ℒ'&&u.zero)nt.push('Take the “= 0” off this line.');const L=U.last&&U.slice(...U.last).filter(z=>z.p);if(L&&L.length&&!L.includes(u)&&L.every(z=>{const V=new Set(z.p.flatMap(q=>[...q.V])),GV=new Set(G.flatMap(q=>[...q.V]));return V.size===GV.size&&[...V].every(q=>GV.has(q))})&&!L.some(z=>[1,-1].some(k=>same(k<0?z.p.map(flip):z.p,G))))return{close:'The first part is right, but your last step isn’t. Check the signs and powers in it.'};
   return{ok:1,note:nt.filter(Boolean).join(' ')}}}
 if(part)return part;const extra=new Set();const gv=new Set([...G[0].V,...G[1].V]);U.forEach(u=>(u.p||[u.one[0]]).forEach(p=>p.V.forEach(v=>gv.has(v)||extra.add(v))));
 if(extra.size&&U.length===1||extra.size&&g.x)return{msg:`There’s still ${[...extra].map(pretty).join(' and ')} in it.`};if(U.length&&lam&&!/[λ]/.test(s)&&!(id==='M1'&&/l(?!n)/.test(s)))return{msg:'λ is missing.'};return{msg:'That doesn’t match yet. Check the signs, and that every term is there.'}}
const goodLoose=(u,sg)=>u.p;
function pretty(v){return v.replace(/(\d)$/,'<sub>$1</sub>').replace("MPK'",'MP′<sub>K</sub>').replace("'",'′')}
function doQ(g,s,id,er){const mk=(a,b,o)=>x=>(a.f(x)-b.f(x))*(o==='>'?1:-1),gm=g.q.match(/^(.*)([<>])(.*)$/),gf=mk(parse(gm[1],id),parse(gm[3],id),gm[2]);
 for(const z of segs(s)){if(g.who==='borrow'&&/lend/i.test(z)&&!/borrow/i.test(z)||g.who==='lend'&&/borrow/i.test(z)&&!/lend/i.test(z))continue;const pt=strip(z).split(/([<>])/);if(pt.length<3)continue;
  for(let i=0;i+2<pt.length;i+=2)try{for(const a of RD(pt[i],id))for(const b of RD(pt[i+2],id)){const f=mk(a,b,pt[i+1]);let ok=true,sg=new Set();for(let k=0;k<80&&ok;k++){const x=env(symOf(id).map(q=>q[1])),A=gf(x),B=f(x);if(!isFinite(B)||(A>0)!==(B>0)&&Math.abs(A)>1e-6)ok=false;sg.add(A>0)}if(ok&&sg.size===2)return{ok:1}}}catch(x){er.push(x.message)}}
 return{msg:/[<>]/.test(s)?'The inequality isn’t right yet. Check which way it points, and which rate you used.':'Write it as an inequality, with > or <.'}}
function val(s,id,tar,er){for(const p of RD(s,id)){const vs=[...new Set([...p.V,...tar.V])];if([...p.V].some(v=>!tar.V.has(v)))continue;let ok=true;for(let k=0;k<6;k++){const x=env(vs);if(Math.abs(p.f(x)-tar.f(x))>1e-6*(1+Math.abs(tar.f(x))))ok=false}if(ok)return true}return false}
// An expression rather than an equation: equal in value is enough
function doA(g,s,id,er){const z=strip(s.split('=').pop());try{if(val(z,id,parse(g.q,id),er))return{ok:1}}catch(x){er.push(x.message)}return{msg:'That isn’t equal to it yet. Check the signs and the brackets.'}}
function doM(g,s,id,er){const mis=[],ix=s.search(/\bs\s*\.\s*t\b\.?|\bst\b|subject to|such that/i);let a=ix<0?s:s.slice(0,ix),b=ix<0?'':s.slice(ix).replace(/^(s\s*\.\s*t\b\.?|st\b|subject to|such that)\s*:?/i,'');if(!/max/i.test(a))mis.push('the word “max”');a=a.replace(/^.*?max(imi[sz]e)?\b\s*(over\b|by choosing\b|wrt\b)?/i,'').trim();if(/^max/i.test(a))a=a.slice(3);
 let c='',u=a;if(a.includes(':')){const i=a.indexOf(':');c=a.slice(0,i);u=a.slice(i+1)}else{const i=a.search(g.s?/\bU\s*=|\bU\s*\(|ln|log|β/i:/π\s*=|ln|z|\(/i);if(i>0){c=a.slice(0,i);u=a.slice(i)}}
 c=c.replace(/[{}()]/g,' ');let got=new Set();try{for(const z of c.split(/[,&]|\band\b/i)){const t=z.trim();if(t)lex(t,id).forEach(q=>q.v&&got.add(q.v))}}catch(x){}if(!g.c.every(q=>got.has(q)))mis.push('what is being chosen, straight after “max”');
 u=u.replace(/[,;:.]\s*$/,'').replace(/^[^=]*=/,'').replace(/^\{?\s*/,'');const T=parse(g.u,id);let ok=false;try{ok=val(u,id,T,er)}catch(x){}if(!ok)mis.push(g.s?'the utility formula':'the profit formula');
 if(g.s){const two=b.split('=').map(z=>z.trim()),r=two.length>1&&two[0]&&two[1]?doE(e(g.s),b,id,{},[]):{};if(!r.ok)mis.push(b?'the constraint after “s.t.”. It needs both sides and an equals sign':'the constraint, after “s.t.”')}
 const tot=g.s?4:3;return mis.length?{[mis.length<tot-1?'close':'msg']:'Check '+mis.join(', and ')+'.'}:{ok:1}}
function doN(g,s,er){const z=tidy(s).split('=').pop().replace(/[^\d.+\-*\/()% ]/g,' ').trim();let v=NaN;try{v=parse(z,'M7').f({})}catch(x){const t=z.match(/-?\d+(\.\d+)?/g);if(t)v=+t.pop()}return Math.abs(v-g.v)<.035?{ok:1}:{msg:isNaN(v)?'Finish with a number.':'That number isn’t right yet. Check whose rate you used, and that you took off both taxes.'}}

// Reading words
const lev=(a,b)=>{let p=Array.from({length:b.length+1},(_,i)=>i);for(let i=1;i<=a.length;i++){const c=[i];for(let j=1;j<=b.length;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]!==b[j-1]));p=c}return p[b.length]};
const hit=(t,a)=>t===a||(a.length>=4&&t.startsWith(a))||(a.length>=5&&t.length>=5&&lev(t,a)<=(a.length>=8?2:1));
const CUT=new Set(['|','so','because','but','while','whereas','then','as','therefore','since','hence']);
const words=s=>tidy(s).toLowerCase().replace(/\b([12])'s\b/g,'$1').replace(/([a-z])'t\b/g,'$1t').replace(/n t\b/g,'nt').replace(/([a-z])[_^]([a-z])/g,'$1$2').replace(/mp'?\s?k'?(?![a-z])/g,'mpk ').replace(/\b(no|not|doesnt|dont|didnt|without) (any )?(change|move|shift|effect|affected)s?\b/g,' same ').replace(/↑/g,' up ').replace(/↓/g,' down ').replace(/[,.;:\n](?!\d)/g,' | ').replace(/[^a-z0-9αβλπ'|+\-\/=^_%().]/g,' ').replace(/([a-z])\*/g,'$1').split(/\s+/).map(t=>t==='1+r'||/^-?\(1\+r\)$/.test(t)?t:t.replace(/^[(.]+|[).]+$/g,'')).filter(Boolean);
const has=(W,a)=>a.split('|').some(q=>{const z=q.split(' ');if(z.length>1)return W.some((_,i)=>z.every((y,j)=>W[i+j]&&hit(W[i+j],y)));return W.some(t=>hit(t,q)||t.replace(/[_^]/g,'')===q)});
const inC=(t,c)=>c.split('|').some(q=>!q.includes(' ')&&hit(t,q));
function doD(g,W){const V=g.v.split('|'),cl=t=>g.cls.findIndex(c=>inC(t,c)),want=g.cls.findIndex(c=>c===g.want);let seen=false,bad=false;
 for(let i=0;i<W.length;i++){if(!V.some(q=>hit(W[i],q)))continue;seen=true;let f=-1;
  for(let j=i+1;j<Math.min(W.length,i+(g.far?16:9));j++){if(g.far){if(/^(1|2|one|two|first|second)$/.test(W[j]))break}else if(CUT.has(W[j])&&!(W[j]==='|'&&!W.slice(i,j).some(t=>cl(t)>=0)&&j<i+3&&W.slice(j+1,j+4).length&&cl(W[j+1])<0&&W[j+1]&&W[j+1].length<=2))break;const k=cl(W[j]);if(k>=0){f=k;if(/^(not|doesnt|dont|no)$/.test(W[j-1]||'')&&g.cls[2]===SM)f=2;break}}
  if(f<0)for(let j=i-1;j>=Math.max(0,i-3)&&!g.far;j--){if(CUT.has(W[j]))break;const k=cl(W[j]);if(k>=0){f=k;break}}
  if(f===want)return 1;if(f>=0)bad=true}
 return bad?-1:0}
function check(id,i,raw,ctx={}){const c=C[id][i],opts=c.any||[c];if(!raw.trim())return{r:'empty',msg:'Type your line first.'};let best=null;
 for(const goals of opts){const er=[],mis=[],bad=[],notes=[];let ok=0,close=null,total=0;const s=tidy(raw.replace(/\n/g,' ; ')),W=words(raw);
  for(const g of goals){if(g.k!=='x'&&!g.o)total++;let r;
   if(g.k==='e')r=doE(g,s,id,ctx,er);else if(g.k==='q')r=doQ(g,s,id,er);else if(g.k==='m')r=doM(g,s,id,er);else if(g.k==='n')r=doN(g,raw,er);else if(g.k==='a')r=doA(g,s,id,er);
   else if(g.k==='w'){if(has(W,g.a))ok++;else mis.push(g.l);continue}
   else if(g.k==='d'&&g.o){if(doD(g,W)<0)notes.unshift('!Check the direction for '+g.l+'.');continue}
   else if(g.k==='d'){const z=doD(g,W);if(z>0)ok++;else if(z<0)bad.push(g.l);else mis.push(g.l);continue}
   else if(g.k==='x'){if(has(W,g.a))notes.unshift('!'+g.msg);continue}
   else if(g.k==='f'){if(W.filter(t=>t.length>2).length>=Math.max(1,g.c-1))ok++;else mis.push('your own example or view');continue}
   if(r.ok){ok++;if(r.note)notes.push(r.note)}else if(r.close)close=close||r.close;else mis.push('\u0000'+(r.msg||''))}
  const hard=notes.filter(z=>z[0]==='!').map(z=>z.slice(1));let res;
  if(ok===total&&!hard.length)res={r:'ok',msg:notes.join(' '),sc:2};
  else{const math=goals.some(g=>'eqmna'.includes(g.k));if(math){const un=er.find(z=>z!=='end'&&z!=='bracket');const m0=mis.map(z=>z.replace('\u0000','')).filter(Boolean)[0];
    if(!ok&&!close&&er.length&&!goals.some(g=>g.k==='m'))res={r:'read',msg:er[0]==='bracket'?'A bracket isn’t closed.':er[0]==='end'?'That line looks unfinished.':`I can’t read “${un.replace(/[<>&]/g,'')}”. Use the symbols from the question.`,sc:0};
    else res={r:close||ok?'close':'no',msg:close||(ok?'Part of it is right. ':'')+(m0||''),sc:close||ok?1:0}}
   else{const t=[...hard];if(bad.length)t.push('Check the direction for '+bad.join(' and ')+'.');if(mis.length)t.push('You haven’t said anything clear about '+mis.join(', or ')+'.');res={r:ok&&!hard.length&&!bad.length?'close':'no',msg:t.join(' '),sc:ok/total}}}
  if(!best||res.sc>best.sc||(res.sc===best.sc&&best.r==='read'))best=res}
 return best}
// Buttons for each question. A | shows where the cursor lands
const OPS=['( )~(|)','[ ]~[|]','a/b~(|)/()','/',' = ',' + ',' − ','1/( )~1/(|)',' = 0'],KY={
M1:[['C₁','C₂','we','β','λ','r','s','*','ℒ','ln~ln '],['(1+β)','(1+r)'],[...OPS,'max over~max over ','s.t.~ s.t. ']],
M2:[['c','c′','y','y′','t','t′','we','β','r₁','r₂','r','*','ln~ln '],['(1+β)','(1+r)','(1+r₁)','(1+r₂)','(y − t)','(y′ − t′)'],[...OPS,' > ',' < ',' ≤ ',' ≥ ','max over~max over ','s.t.~ s.t. ']],
M3:[['C','l','h','w','π','β','λ','Nˢ','*','ℒ','ln~ln '],['(1+β)','(h − l)'],[...OPS,'max over~max over ','s.t.~ s.t. ']],
M4:[['z','K','N','Nᴰ','w','α','π','MPN'],['(1−α)','(1/α)','^( )~^(|)','^α','^(1−α)~^(1−α)','^(−α)~^(−α)'],[...OPS,'max over~max over ']],
M5:[['Nᵈ','w','z','K','π','MPN','ln~ln '],['1/3','2/3'],[...OPS,'max over~max over ']],
M6:[['K','K′','I','d','r','π','π′','V','MC','MB','MP′K'],['Y','w','N','Y′','w′','N′'],['(1−d)','(1+r)'],OPS],
M7:[['1.2','1.0'],OPS],
G10:[['c','c′','y','t','y′','t′','p','H','r'],['(1+r)','(y − t)'],[...OPS,' ≤ ']]};
// For lines answered in words: the letters each graph or written answer uses, then the words that come up most
const SAY=[' ↑',' ↓',' → ',' so ',' because ',' rises ',' falls ',' stays the same ',' shifts ',' slope '],WK={
G1:['l','C','h','B','F','H','O','I₁','I₂','w₁','w₂','−w₁','−w₂'],G2:['Nᵈ','w','w₁','w₂','N₁*','N₂*','zF(K, Nᵈ)','w₁Nᵈ','w₂Nᵈ','MPN','A','B'],G3:['w','N','r','Nᵈ','Nˢ','w₁','w₂','N₁','N₂'],
G4:['l','C','h','z','G','T','−G','−G/z','PPF₁','PPF₂','PPF₃','I₁','I₂','I₃','A','B','Y'],G5:['c₁','c₂','y₁ − t₁','y₂ − t₂','E₁','E₂','A','IC','−(1+r)','r'],G6:['r','r₁','B₁','B₂','Sᵖ','T','G'],
G7:['Y','C','Cᵈ','r₁','r₂','MPC'],G8:['r','Iᵈ','z′','K′','MP′ₖ','MP′ₖ − d'],G9:['w','N','r','Y','z','Nᵈ','Nˢ','Yˢ','Yᵈ'],G10:['c','c′','y','t','y′','t′','p','H','r','A','B','E'],
W1:['z','N','K','w','Nᵈ','MPN','MPN = w'],W2:['G','T','C','l','N','Y','w','MPN'],W3:['T','G','r','C','B','Sᵖ','t₁','t₂'],W4:['d','I','K′','r','MP′ₖ','MP′ₖ − d'],W5:['z','z′','Y','N','C','I','r','w','Yˢ','Yᵈ']};
const maths=(id,i)=>(C[id][i].any||[C[id][i]]).some(o=>o.some(g=>'eqmna'.includes(g.k)));
const reg=(id,sy,goals,ky)=>{SY[id]=sy;delete syms[id];C[id]=[goals];KY[id]=ky||[OPS]};
return{check,C,reg,tidy,goal:{e,w,d,n,no,UP,DN,a:q=>({k:'a',q}),es:(q,x)=>({k:'e',q,x,strict:1})},KEYS:(id,i)=>(KY[id]&&maths(id,i)?KY[id]:[WK[id]||(KY[id]&&id!=='PQ'?KY[id][0]:0),SAY].filter(Boolean)).map(r=>r.map(k=>{const[a,b]=k.split('~');return[a.trim(),b||a]}))}})();

// Three known wrong answers the keyword marking let through
{const orig=CHECK.check;CHECK.check=(id,i,t,o)=>{const s=String(t).toLowerCase();
 const bad=id==='G3'&&/(\bn\^?_?s\b|labou?r supply)[^,.;]{0,15}(stays|unchanged|same|(does ?n.?t|does not) (move|shift|change))/.test(s)?'N<sup>s</sup> is the curve that shifts.'
  :id==='G7'&&/slope[^,.;]{0,30}interest|interest( rate)?[^,.;]{0,10}slope/.test(s)?'The slope is the MPC, not the interest rate.'
  :id==='W3'&&/\bdistributes?\b/.test(s)&&/lump/.test(s)&&!/distort/.test(s)?'Taxes that are not lump-sum distort choices. That is a different point from redistributing.':'';
 const r=orig(id,i,t,o);return bad?{...r,r:'no',msg:bad}:r}}
