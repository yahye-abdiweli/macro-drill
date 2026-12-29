// The finished graph for a lesson: drawn from the same pieces as "Build the graph", up to the line you have reached.
// AT: after each line of the lesson, how many pieces of the graph are drawn. A line that adds nothing keeps the last picture.
const AT={G1:[3,5,7,8,9,10,10],G2:[2,4,6,6,8,8],G3:[4,5,5,5],G4:[4,6,9,9,9,9],G5:[4,5,7,7,7],G6:[4,5,6,6],G7:[3,5,5,5],G8:[3,5,5],G9:[4,5,6,7,7,7],G10:[0,4,6,8,8],M5:[0,0,0,0,0,1],W1:[0,0,1,2,2,2],W2:[1,2,2,2,2,2]};
const FG={};
{const D=bz([10,94],[20,24],[94,10]);
 FG.M5={steps:[{add:[xl('Labour, Nᵈ'),yl('Real wage, w'),cu(D,'a','Nᵈ = 1/(3w)',[60,30]),pt(D[16],'',[0,0]),dr(D[16],'N₂','w₂'),pt(D[30],'',[0,0]),dr(D[30],'N₁','w₁')]}]};
 const E=bz([10,80],[24,26],[78,10]),E2=mv(E,18,8),wy=34,on=c=>c.reduce((a,p)=>Math.abs(p[1]-wy)<Math.abs(a[1]-wy)?p:a),a=on(E),b=on(E2);
 FG.W1={steps:[{add:[xl('Labour, N'),yl('Real wage, w'),cu(E,'a','Nᵈ₁ = MPN₁',[1,86]),ln(seg([0,wy],[96,wy])),pt(a,'',[0,0]),dr(a,'N₁','w')]},{add:[cu(E2,'b','Nᵈ₂ = MPN₂',[31,92]),pt(b,'',[0,0]),dr(b,'N₂',null)]}]};
 const h=85,g=14,g2=30,k=(40+g)/Math.pow(h-46,.6),P=c=>fn(l=>k*Math.pow(h-l,.6)-c,0,h,90),y=(c,l)=>k*Math.pow(h-l,.6)-c,s=l=>.6*k*Math.pow(h-l,-.4),A=[46,y(g,46)],B=[38,y(g2,38)];
 FG.W2={lo:-36,steps:[{add:[xl('Leisure, l'),yl('Consumption, C'),cu(P(g),'a','PPF₁',[4,76]),dr([h,-g],null,'−G₁'),tx('h',[h+1,-1]),cu(tan(...A,s(46),24,96),'b','I₁',[92,30]),pt(A,'A',[8,8]),dr(A,'l₁','C₁'),cu(P(g2),'a','PPF₂',[2,36]),dr([h,-g2],null,'−G₂')]},{add:[cu(tan(...B,s(38),17,90),'b','I₂',[91,12]),pt(B,'B',[-16,-14]),dr(B,'l₂','C₂')]}]}}
// What every label means. These are the marks an examiner can tick
const KEYG={
G1:[['l','leisure'],['C','consumption'],['h','all the time they have, so the most leisure'],['B','no work at all: only non-wage income'],['slope −w₁, −w₂','the old and new real wage'],['I₁, I₂','indifference curves'],['F','best choice at the old wage'],['H','best choice at the new wage'],['O','new slope on the old curve. F to O is substitution, O to H is income']],
G2:[['Nᵈ','labour the firm hires'],['zF(K, Nᵈ)','revenue. Its slope is MPN'],['w₁Nᵈ, w₂Nᵈ','the wage bill at the old and the lower wage. The slope is the wage'],['Dashed lines','parallel to the cost lines, touching the curve where MPN = w'],['A, B','AB is the biggest profit at w₁'],['N₁*, N₂*','labour demanded before and after the wage falls']],
G3:[['N','current employment'],['w','current real wage'],['Nᵈ','labour demand. It doesn’t move'],['Nˢ(r₁), Nˢ(r₂)','labour supply at the old and the higher interest rate'],['w₁, N₁','before'],['w₂, N₂','after: lower wage, more employment']],
G4:[['l','leisure'],['C','consumption'],['h','all the time they have'],['PPF₁','before z rises, ending at −G'],['PPF₂','z rises but taxes still equal G. Same −G'],['PPF₃','taxes are only G/z, so it ends at −G/z'],['A to B','benchmark: more C, same l'],['B to C','extra income effect: more C and more l']],
G5:[['slope −(1+r)','one unit less now gives 1 + r more later'],['E₁','income after tax: y₁ − t₁ now, y₂ − t₂ later'],['A','what they choose: c₁ and c₂'],['IC','indifference curve'],['E₂','income after the tax rise now and the cut later'],['Savings','the gap from c₁ to y₁ − t₁']],
G6:[['r','real interest rate'],['B₁, B₂','government borrowing before and after the tax cut'],['Sᵖ₁, Sᵖ₂','private saving before and after'],['r₁','the interest rate, the same both times']],
G7:[['Y','current income'],['Cᵈ','demand for current consumption goods'],['Cᵈ(r₁)','at the old interest rate'],['Cᵈ(r₂)','at the higher one: lower at every Y'],['Slope','the MPC, marginal propensity to consume']],
G8:[['Iᵈ','demand for investment goods'],['r','real interest rate'],['MP′ₖ₁ − d','net marginal product of future capital: the investment schedule'],['MP′ₖ₂ − d','after future productivity z′ rises']],
G9:[['Nᵈ₁, Nᵈ₂','labour demand before and after z rises'],['Nˢ(r₁), Nˢ(r₂)','labour supply before and after r falls'],['Yˢ₁, Yˢ₂','output supply before and after'],['Yᵈ','output demand. It doesn’t move'],['w, N, r, Y','₁ is before, ₂ is after']],
G10:[['c, c′','consumption now and later'],['A, B','the budget line, dropping straight down at the borrowing limit'],['E','income before any borrowing: y − t now, y′ − t′ + pH later'],['pH','what the house is worth later'],['I₁, I₂','indifference curves, through the corners'],['F, G','the new line and corner after p falls']],
M5:[['w','real wage'],['Nᵈ','labour demanded'],['w₁ to w₂','the wage rises'],['N₁ to N₂','so labour demanded falls, along the curve']],
W1:[['w','real wage, held the same'],['Nᵈ₁ = MPN₁','labour demand before z rises'],['Nᵈ₂ = MPN₂','after: MPN is higher at every N'],['N₁ to N₂','the firm hires more at the same wage']],
W2:[['PPF₁, PPF₂','before and after G rises. They end at −G₁ and −G₂'],['A, B','the equilibrium before and after'],['C₁ to C₂','consumption falls: this is the crowding out'],['l₁ to l₂','leisure falls, so people work more and output rises']]};
const gOf=id=>FG[id]||G[id],nAt=(id,i)=>AT[id]?AT[id][i]:0;
function fullGraph(id,k,t){const g=gOf(id);if(!g||!k)return '';const P=(g.pans||['']).map(()=>[]);g.steps.slice(0,k).forEach(s=>P[s.pan||0].push(...s.add));const d=drawer(g,id);return `<div class="fg">${t?`<b>${t}</b>`:''}<div class="gfs${g.pans?' two':''}">${P.map((_,i)=>d.svg(P,i)).join('')}</div>${k>=g.steps.length?`<details class="gk"><summary>What each label means</summary><dl>${KEYG[id].map(q=>`<div><dt>${q[0]}</dt><dd>${q[1]}</dd></div>`).join('')}</dl></details>`:''}</div>`}
const allGraph=(id,t='The finished graph')=>gOf(id)?fullGraph(id,gOf(id).steps.length,t):'';
