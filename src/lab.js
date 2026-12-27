// Live graphs. draw(p) returns panels of curves and points, plus the numbers to read off. Numbers are made up; the directions are the point.
const seq=(a,b,n=60)=>Array.from({length:n+1},(_,i)=>a+(b-a)*i/n),ic=(c1,c2,b,xm)=>{const U=Math.log(c1)+b*Math.log(c2);return seq(c1*.3,xm).map(x=>[x,Math.exp((U-Math.log(x))/b)])};
const LABS=[
{id:'M1',also:['M1'],t:'Saving over two periods',ask:'Slide r. Before you do: will savings go up, down or stay?',end:'Savings never move when r moves. Only C₂ does. Now slide β and see what does change them.',
s:[['r','Interest rate r',0,1,.05,.2],['b','Patience β',.2,1,.05,.6],['we','Income now, we',60,120,5,100]],
draw:p=>{const c=p.we/(1+p.b),d=(p.we-c)*(1+p.r);return{panels:[{x:'C₁',y:'C₂',xm:130,ym:140,c:[[[[p.we,0],[0,p.we*(1+p.r)]],'a'],[ic(c,d,p.b,130),'b']],pt:[[p.we,0,'E'],[c,d,'A']]}],out:[['C₁*',c],['C₂*',d],['Savings s*',p.we-c]]}}},
{id:'G1',also:['M3','G1'],t:'Work or leisure',ask:'Slide the wage up. Will they work more or less?',end:'With no profit income, hours don’t change: the two effects cancel. Add profit π, then slide the wage again.',
s:[['w','Real wage w',5,15,.5,8],['pi','Profit income π',0,60,5,0]],
draw:p=>{const h=16,l=(p.w*h+p.pi)/(2*p.w),C=p.w*l;return{panels:[{x:'Leisure l',y:'C',xm:18,ym:300,c:[[[[h,0],[h,p.pi],[0,p.w*h+p.pi]],'a'],[ic(l,C,1,18),'b']],pt:[[h,p.pi,'B'],[l,C,'A']]}],out:[['Leisure l*',l],['Labour supply Nˢ',h-l],['Consumption C',C]]}}},
{id:'G2',also:['M4','M5','G2','W1'],t:'How many workers to hire',ask:'Cut the wage. Does the cost line get steeper or flatter?',end:'Flatter line, touching point further right, more workers. The best point is always where the slopes match: MPN = w.',
s:[['w','Real wage w',4,8,.25,6],['z','Productivity z',.8,1.2,.05,1]],
draw:p=>{const N=(10*p.z/p.w)**2,f=n=>20*p.z*Math.sqrt(n),R=f(N);return{panels:[{x:'Nᵈ',y:'Revenue, cost',xm:12,ym:90,c:[[seq(0,12).map(n=>[n,f(n)]),'a'],[[[0,0],[12,12*p.w]],'b'],[[[0,R-p.w*N],[12,R+p.w*(12-N)]],'d'],[[[N,0],[N,R]],'d']],pt:[[N,R,'A'],[N,p.w*N,'B']]}],out:[['Workers N*',N],['MPN at A',10*p.z/Math.sqrt(N)],['Profit AB',R-p.w*N]]}}},
{id:'G5',also:['G5','M7','W3'],t:'A tax rise now, a tax cut later',ask:'Raise tax now. Does the lender consume less?',end:'E slides up the same line and A never moves. Savings take the whole hit. That is Ricardian equivalence.',
s:[['t','Extra tax now',0,25,1,0]],
draw:p=>{const r=.25,a=100-p.t,b=50+p.t*(1+r);return{panels:[{x:'Consumption now',y:'Consumption later',xm:150,ym:190,c:[[[[140,0],[0,175]],'a'],[ic(70,87.5,1,150),'b']],pt:[[70,87.5,'A'],[a,b,'E']]}],out:[['Consumption now',70],['Income after tax now',a],['Savings',a-70]]}}},
{id:'G3',also:['G3'],t:'Interest rate and the labour market',ask:'Raise r. Which curve moves, and which way?',end:'Only Nˢ moves, to the right: working now is worth more compared with later. N up, w down.',
s:[['r','Real interest rate r',1,9,.5,4]],
draw:p=>{const k=.5*(p.r-4),w=(12-k)/2,N=12-w;return{panels:[{x:'N',y:'w',xm:12,ym:12,c:[[[[0,12],[12,0]],'a','Nᵈ'],[[[Math.max(0,k),Math.max(0,-k)],[12,12-k]],'b','Nˢ']],pt:[[N,w,'']]}],out:[['Real wage w',w],['Employment N',N]]}}},
{id:'G9',also:['G9','W5','G8'],t:'Productivity: now, later or for good',ask:'Raise z now. What happens to r?',end:'Now only: r falls. Later only: r rises and w falls. Both at once is a permanent rise: Y and N rise for certain, but r and w can go either way. This picture shows one case.',
s:[['z','z now',0,3,.25,0],['f','z′ later',0,3,.25,0]],
draw:p=>{const r=5+(p.f-1.5*p.z)/1.2,Y=10+1.5*p.z+.4*(r-5),k=.3*(r-5),w=(12+p.z-k)/2,N=12+p.z-w;return{panels:[
{x:'N',y:'w',xm:14,ym:14,c:[[[[0,12+p.z],[12+p.z,0]],'a','Nᵈ'],[[[Math.max(0,k),Math.max(0,-k)],[13,13-k]],'b','Nˢ']],pt:[[N,w,'']]},
{x:'Y',y:'r',xm:20,ym:10,c:[[[[10+1.5*p.z-2,0],[10+1.5*p.z+2,10]],'b','Yˢ'],[[[6+p.f,10],[14+p.f,0]],'a','Yᵈ']],pt:[[Y,r,'']]}],out:[['Output Y',Y],['Interest rate r',r],['Real wage w',w],['Employment N',N]]}}},
{id:'G10',also:['G10'],t:'House prices and the borrowing limit',ask:'Cut the house price. What happens to consumption now?',end:'The corner moves left, and consumption now falls by the fall in pH/(1+r). Consumption later doesn’t move.',
s:[['p','House value pH',0,60,5,60]],
draw:p=>{const r=.2,m=50+p.p/(1+r);return{panels:[{x:'c',y:'c′',xm:130,ym:180,c:[[[[0,40+m*1.2],[m,40],[m,0]],'a'],[ic(m,40,.3,130),'b']],pt:[[m,40,'B'],[50,40+p.p,'E']]}],out:[['Consumption now c',m],['Consumption later c′',40],['Borrowing',m-50]]}}}
];
