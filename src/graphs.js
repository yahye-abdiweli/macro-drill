// Build the graph: every graph is checked against the slide or official answer named in its item.
// Coordinates run 0 to 100 across and up. Steps: pick = words, place = tap the right line or point on the graph.
const G={};
const seg=(...p)=>p,fn=(f,a,b,n=50)=>Array.from({length:n+1},(_,i)=>{const x=a+(b-a)*i/n;return[x,f(x)]}),
 bz=(p,q,r,n=50)=>Array.from({length:n+1},(_,i)=>{const t=i/n,u=1-t;return[u*u*p[0]+2*u*t*q[0]+t*t*r[0],u*u*p[1]+2*u*t*q[1]+t*t*r[1]]}),
 mv=(c,dx,dy=0)=>c.map(p=>[p[0]+dx,p[1]+dy]),
 tan=(x,y,m,a,b)=>fn(z=>y*Math.pow(x/z,m*x/y),a,b), // indifference curve that touches slope -m at (x,y)
 hit=(A,B)=>{for(let i=1;i<A.length;i++)for(let j=1;j<B.length;j++){const[a,b]=A[i-1],[c,d]=A[i],[e,f]=B[j-1],[g,h]=B[j],D=(c-a)*(h-f)-(d-b)*(g-e);if(!D)continue;const t=((e-a)*(h-f)-(f-b)*(g-e))/D,u=((e-a)*(d-b)-(f-b)*(c-a))/D;if(t>=0&&t<=1&&u>=0&&u<=1)return[a+t*(c-a),b+t*(d-b)]}return null};
const pk=(q,o,add,say)=>({q,pick:o,add,say}),pl=(q,right,wrong,add,say,pan=0)=>({q,right,wrong,add,say,pan});
const cu=(c,cl,t,at)=>({c,cl,t,at}),pt=(p,t,o)=>({p,t,o}),dr=(d,tx,ty)=>({d,tx,ty}),ln=(s,t,at)=>({s,t,at}),xl=x=>({x}),yl=y=>({y}),tx=(w,at)=>({w,at});
{ // G1, T1 01 slide 23
 const h=80,b=25,m1=(60-b)/h,m2=(88-b)/h,l=45,F=[l,b+m1*(h-l)],H=[l,b+m2*(h-l)],I1=tan(...F,m1,14,92),I2=tan(...H,m2,20,92),k=m1*F[0]/F[1],ox=Math.pow(k*F[1]*Math.pow(l,k)/m2,1/(k+1)),O=[ox,F[1]*Math.pow(l/ox,k)],J=O[1]+m2*ox,B=[h,b];
 G.G1={steps:[
 pk('What goes along the bottom?',['Leisure, l','Labour, N','The real wage, w','Income, Y'],[xl('Leisure, l')],'Leisure, not labour. Labour is whatever is left: h − l.'),
 pk('What goes up the side?',['Consumption, C','The real wage, w','The interest rate, r','Leisure, l'],[yl('Consumption, C')],'The wage is the slope of the line, not an axis.'),
 pl('The most leisure they can take is h. Which piece shows that limit?',{c:seg([h,0],B)},[{c:seg([0,b],B),why:'That would fix consumption at one level, whatever they do.'},{c:seg([h,0],[0,60]),why:'That is a sloping budget line. The limit on time is straight up at h.'}],[cu(seg([h,0],B),'a'),pt(B,'B',[8,2]),dr([h,0],'h')],'At h they do no work, so they consume only their non-wage income, at B.'),
 pl('Which is the first budget line, with wage w₁?',{c:seg(B,[0,60])},[{c:seg(B,[0,8]),why:'Less leisure means more work and pay, so consumption must rise to the left.'},{c:seg([h,0],[0,48]),why:'That starts at zero. With no work they still have their non-wage income at B.'}],[cu(seg(B,[0,60]),'a','slope −w₁',[2,48])],'From B up to the left. Its slope is −w₁.'),
 pl('Where does the best indifference curve go?',{c:I1},[{c:tan(l,F[1]-9,m1*.8,14,92),why:'That cuts the line, so they could reach a higher curve.'},{c:tan(l+4,F[1]+14,m1,20,92),why:'That never reaches the line, so they can’t afford it.'}],[cu(I1,'b','I₁',[13,82]),pt(F,'F',[7,-13]),dr(F,'l₁','C₁')],'It just touches the line, at F.'),
 pl('The real wage rises to w₂. Which is the new line?',{c:seg(B,[0,88])},[{c:seg([h,43],[0,78]),why:'A parallel shift is more non-wage income, not a higher wage.'},{c:seg(B,[0,42]),why:'That is flatter, so it shows a wage fall.'}],[cu(seg(B,[0,88]),'a','slope −w₂',[2,95])],'Steeper, turning at the same B.'),
 pl('Where is the new best point?',{p:H},[{p:B,why:'That is no work at all. They can do better.'},{p:F,why:'F is now below the line. They can afford a higher curve.'}],[cu(I2,'b','I₂',[29,82]),pt(H,'H',[8,9]),dr(H,null,'C₂')],'I₂ touches the new line at H.'),
 pl('Which line splits the two effects?',{c:seg([0,J],[h,J-m2*h])},[{c:seg([0,H[1]+m1*l],[h,H[1]-m1*(h-l)]),why:'That has the old slope. The split uses the new wage and the old curve.'},{c:seg(B,[0,74]),why:'That starts at B, so it is just a smaller wage rise.'}],[ln(seg([0,J],[h,J-m2*h])),pt(O,'O',[-16,-10])],'New slope, touching the old curve I₁, at O.'),
 pk('F to O is the…',['Substitution effect','Income effect','Total effect','Tax effect'],[],'Same happiness, new wage. Leisure now costs more.'),
 pk('O to H is the…',['Income effect','Substitution effect','Total effect','Price effect'],[],'Same wage, more happiness. A parallel move out.')],
 desc:[['Consumption','Up'],['Leisure','Unclear'],['Labour supply','Unclear']],note:'On the slide, F and H have the same leisure, so the two effects cancel in that drawing. In general, leisure could go either way.',
 why:['The real wage rises, so an hour of leisure now costs more.','Substitution effect, F to O: less leisure and more consumption.','The higher wage also makes them better off.','Income effect, O to H: more consumption and more leisure.','So consumption rises for certain, but labour supply could rise or fall.']};
}
{ // G2, T1 09 and past paper solution p.2-3
 const f=n=>9.5*Math.sqrt(n),w1=.72,w2=.55,n1=(4.75/w1)**2,n2=(4.75/w2)**2,A=[n1,f(n1)],D=[n2,f(n2)],R=fn(f,0,100,250),T=(n,w,a,b)=>fn(x=>f(n)+w*(x-n),a,b,2);
 G.G2={steps:[
 pk('What goes along the bottom?',['Labour, Nᵈ','The real wage, w','Capital, K','Leisure, l'],[xl('Labour, Nᵈ')],'The firm chooses how much labour to hire.'),
 pk('What goes up the side?',['Revenue and variable cost','The real wage, w','The interest rate, r','Labour, N'],[yl('Revenue, variable cost')],'Both are measured in output, so they share one axis.'),
 pl('Which is revenue, zF(K, Nᵈ)?',{c:R},[{c:seg([0,0],[100,95]),why:'A straight line means every worker adds the same. MPN falls as you hire more.'},{c:fn(x=>.0095*x*x,0,100),why:'That gets steeper, so each worker would add more than the last.'}],[cu(R,'a','zF(K, Nᵈ)',[70,97])],'It rises and flattens, because MPN falls.'),
 pl('Which is variable cost, wNᵈ?',{c:seg([0,0],[100,72])},[{c:seg([0,30],[100,72]),why:'With no workers there is no wage bill, so it starts at zero.'},{c:seg([0,45],[100,45]),why:'That doesn’t change with N. More workers cost more.'}],[cu(seg([0,0],[100,72]),'b','w₁Nᵈ',[88,60])],'Straight from the origin, with slope w₁.'),
 pl('Where is profit biggest?',{p:A},[{p:[97,f(97)],why:'That is close to the most output, not the most profit. The gap is smaller there.'},{p:[9,f(9)],why:'The curve is steeper than the line here, so one more worker still adds to profit.'}],[ln(T(n1,w1,12,84)),pt(A,'A',[-14,12]),pt([n1,w1*n1],'B',[7,-13]),dr(A,'N₁*')],'Where a line parallel to the cost line just touches the curve. Profit is AB.'),
 pk('What is true at N₁*?',['MPN = w','Revenue = cost','MPN = 0','Profit = 0'],[],'The two slopes are equal.'),
 pl('The real wage falls to w₂. Which is the new cost line?',{c:seg([0,0],[100,55])},[{c:seg([0,0],[85,88]),why:'This is the trap: steeper is a wage rise. The past paper solution’s drawing tilts this way, but its text says flatter.'},{c:seg([22,0],[100,56]),why:'It still starts at the origin. Only the slope changes.'}],[cu(seg([0,0],[100,55]),'b','w₂Nᵈ',[88,43])],'Flatter, still from the origin.'),
 pl('Where is profit biggest now?',{p:D},[{p:[22,f(22)],why:'The curve is much steeper than the new line here, so hire more.'},{p:A,why:'At A, MPN is still w₁, which is above w₂. One more worker adds more than they cost.'}],[ln(T(n2,w2,44,100)),pt(D,'A₂',[-16,12]),dr(D,'N₂*')],'Further right, where the slope of the curve has fallen to w₂.')],
 desc:[['Labour demanded','Up'],['Slope of the cost line','Down'],['MPN at the best point','Down'],['Profit','Up']],
 why:['Profit is revenue minus the wage bill: the gap between the curve and the line.','The gap is biggest where the slopes are equal, so MPN = w.','The real wage falls, so the cost line gets flatter.','At the old N₁*, MPN is now above the wage, so one more worker adds more than they cost.','The firm hires more until MPN falls to the new wage, so labour demanded rises.']};
}
{ // G3, T5 01 slides 12 and 43
 const D=bz([12,92],[34,36],[92,14]),S=bz([8,18],[46,28],[70,90]),S2=mv(S,18),a=hit(D,S),b=hit(D,S2);
 G.G3={steps:[
 pk('What goes along the bottom?',['Employment, N','Output, Y','The interest rate, r','Leisure, l'],[xl('Employment, N')],'This is the current labour market.'),
 pk('What goes up the side?',['The real wage, w','The interest rate, r','Consumption, C','Output, Y'],[yl('Real wage, w')],'r is not on an axis here. That is why a change in r shifts a curve.'),
 pl('Which is labour demand, Nᵈ?',{c:D},[{c:mv(S,10),why:'That slopes up. A higher wage makes firms hire less.'},{c:seg([50,6],[50,94]),why:'Vertical means the wage doesn’t matter to firms.'}],[cu(D,'a','Nᵈ',[86,20])],'Down, because it is the MPN curve and MPN falls.'),
 pl('Which is labour supply at r₁?',{c:S},[{c:seg([8,50],[92,50]),why:'Flat means people supply any amount at one wage.'},{c:mv(D,14),why:'That slopes down. On the slide, a higher wage means more work.'}],[cu(S,'b','Nˢ(r₁)',[56,95]),pt(a,'',[0,0]),dr(a,'N₁','w₁')],'Up, crossing demand at w₁ and N₁.'),
 pl('r rises to r₂. What moves?',{c:S2},[{c:mv(S,-16),why:'Left would mean people work less now. A higher r makes working now worth more.'},{c:mv(D,16),why:'That is labour demand. Firms hire until MPN = w, and r isn’t in that.'}],[cu(S2,'b','Nˢ(r₂)',[78,95]),pt(b,'',[0,0]),dr(b,'N₂','w₂')],'Labour supply shifts right.')],
 desc:[['Employment, N','Up'],['Real wage, w','Down'],['Labour demand curve','Same']],
 why:['The real interest rate rises.','Pay earned now can be saved at a better return, so working now is worth more compared with working later.','People supply more labour now at every wage: Nˢ shifts right.','Labour demand doesn’t move, because firms hire until MPN = w.','So the real wage falls and employment rises.']};
}
{ // G4, T2 04 p.1
 const h=85,g=28,z=1.5,a1=(42+g)/Math.pow(h,.6),P=(a,c)=>fn(l=>a*Math.pow(h-l,.6)-c,0,h),y=(a,c,l)=>a*Math.pow(h-l,.6)-c,s=(a,l)=>.6*a*Math.pow(h-l,-.4),a2=a1*z,P1=P(a1,g),P2=P(a2,g),P3=P(a2,g/z),A=[40,y(a1,g,40)],B=[40,y(a2,g,40)],C=[46,y(a2,g/z,46)];
 G.G4={lo:-36,steps:[
 pk('What goes along the bottom?',['Leisure, l','Labour, N','Productivity, z','Taxes, T'],[xl('Leisure, l')],'The PPF is drawn against leisure.'),
 pk('What goes up the side?',['Consumption, C','Output, Y','Government spending, G','The real wage, w'],[yl('Consumption, C')],'Leave space below zero. You need it for −G.'),
 pl('Which is the first PPF? The equation is C = zF(K, h − l) − G.',{c:P1},[{c:P(a1*.72,0),why:'That ends at zero. With no work, output is zero but G still has to be paid for.'},{c:mv(P(a1*.72,0),0,30).filter(p=>p[1]>0),why:'That ends above zero, so they would consume without producing anything.'}],[cu(P1,'a','PPF₁',[2,29]),dr([h,-g],null,'−G'),tx('h',[h,-1])],'When l = h, output is zero, so it ends at −G.'),
 pl('Where is the equilibrium?',{p:A},[{p:[0,42],why:'That is no leisure at all.'},{p:[h,-g],why:'That is no work at all, with negative consumption.'}],[cu(tan(...A,s(a1,40),14,84),'b','I₁',[78,13]),pt(A,'A',[-15,-10])],'Where an indifference curve just touches PPF₁.'),
 pl('First the benchmark: z rises and T = G. Which is PPF₂?',{c:P2},[{c:mv(P1,0,26),why:'A parallel shift up is a tax cut. Higher z makes each hour of work produce more.'},{c:P(a1*.75,g),why:'That is lower, so z has fallen.'}],[cu(P2,'a','PPF₂',[2,63])],'Higher and steeper, but from the same −G.'),
 pl('In the official answer, the two effects on leisure cancel here. Where is B?',{p:B},[{p:[20,y(a2,g,20)],why:'That has less leisure, so the substitution effect would be bigger.'},{p:[60,y(a2,g,60)],why:'That has more leisure, so the income effect would be bigger.'}],[cu(tan(...B,s(a2,40),16,96),'b','I₂',[88,28]),pt(B,'B',[-15,-10]),ln(seg(A,B))],'Straight above A: more consumption, same leisure.'),
 pk('But here G = zT. What tax is needed for the same G?',['G/z','G','zG','Nothing'],[],'Each unit of tax now makes z units of government goods.'),
 pl('So which is PPF₃?',{c:P3},[{c:P2,why:'That is still T = G. Here the government only needs G/z.'},{c:mv(P2,0,-13),why:'That is lower. A smaller tax leaves more to consume.'}],[cu(P3,'a','PPF₃',[1,98]),dr([h,-g/z],null,'−G/z')],'PPF₂ moved straight up, ending at −G/z.'),
 pl('Where is the new equilibrium?',{p:C},[{p:[22,y(a2,g/z,22)],why:'That has less leisure than B. A pure income effect means more leisure.'},{p:[66,y(a2,g/z,66)],why:'Consumption is lower than at B. An income effect raises both.'}],[cu(tan(...C,s(a2,46),20,98),'b','I₃',[91,41]),pt(C,'C',[8,8])],'Up and to the right of B: more of both.')],
 desc:[['Consumption, A to C','Up'],['Output','Up'],['Taxes needed','Down'],['Employment, in general','Unclear']],note:'The official answer says leisure falls by less, or rises by more, than in the benchmark.',
 why:['Higher z lets firms produce more, so the PPF moves out.','That has income and substitution effects, which cancel on leisure in the benchmark, A to B.','The government also needs less tax for the same G, because T = G/z.','This is an extra income effect, so consumption and leisure rise, B to C.','Consumption rises, and Y = C + G rises because G is fixed. Employment is ambiguous in general.']};
}
{ // G5, past paper solution p.5-6
 const m=1.25,Y=x=>90-m*x,L=seg([0,90],[72,0]),A=[30,Y(30)],E1=[58,Y(58)],E2=[46,Y(46)];
 G.G5={steps:[
 pk('What goes along the bottom?',['Current consumption','Future consumption','Savings','The interest rate, r'],[xl('Current consumption')],'Now along the bottom.'),
 pk('What goes up the side?',['Future consumption','Current consumption','Leisure','The interest rate, r'],[yl('Future consumption')],'Later up the side.'),
 pl('One interest rate for saving and borrowing. Which is the budget line?',{c:L},[{c:seg([0,70],[40,48],[60,0]),why:'A kink appears when borrowing and lending rates differ. Here there is one rate.'},{c:seg([0,10],[90,85]),why:'That slopes up. Consuming more now has to mean less later.'}],[cu(L,'a','slope −(1+r)',[4,90])],'Straight and downward. Giving up 1 now gives 1+r later.'),
 pl('This person is a lender. Where is their endowment E₁?',{p:E1},[{p:[12,Y(12)],why:'That is little income now and a lot later, which makes a borrower.'},{p:[66,46],why:'That is off the line. The endowment is always on it.'}],[pt(E1,'E₁',[9,4]),dr(E1,'y₁−t₁','y₂−t₂')],'Low on the line: a lot of income now, less later.'),
 pl('Where does a lender choose to consume?',{p:A},[{p:[67,Y(67)],why:'That is more consumption now than income now, so they would be borrowing.'},{p:[34,72],why:'That is outside the line, so they can’t afford it.'}],[cu(tan(...A,m,15,82),'b','IC',[77,24]),pt(A,'A',[9,7]),dr(A,'c₁','c₂')],'Up and to the left of E₁. Savings are (y₁ − t₁) − c₁.'),
 pl('Tax rises now and falls later by the same present value. Where is the new endowment?',{p:E2},[{p:[67,Y(67)],why:'That is more income now. A tax rise means less now.'},{p:[46,E1[1]],why:'That is inside the line, so lifetime wealth would be lower. The later tax cut makes up for it.'}],[pt(E2,'E₂',[9,4]),dr(E2,'y₁−t₁₁','y₂−t₂₂')],'Up the same line: less now, more later.'),
 pk('What happens to the chosen point A?',['It stays where it is','It moves up the line with E','It moves to a lower line','It moves to E₂'],[],'Same line and same preferences, so the same choice.')],
 desc:[['Income after tax now','Down'],['Consumption now','Same'],['Consumption later','Same'],['Savings','Down'],['Lifetime wealth','Same']],
 why:['Tax rises now and falls later by the same present value.','Lifetime wealth is unchanged, so the budget line doesn’t move.','The endowment moves up the same line, from E₁ to E₂.','Preferences haven’t changed, so the consumer still chooses A.','Income now is lower but consumption now is the same, so savings fall.','So Ricardian equivalence applies: the timing of taxes doesn’t change consumption.']};
}
{ // G6, T3 01 slide 47
 const S=bz([8,18],[46,30],[78,90]),v=x=>seg([x,2],[x,92]),b1=38,b2=54,S2=mv(S,16),p1=hit(S,v(b1)),p2=hit(S2,v(b2));
 G.G6={steps:[
 pk('What goes along the bottom?',['Quantity of credit','Output, Y','Consumption, C','Employment, N'],[xl('Quantity of credit')],'This is the market for borrowing and lending.'),
 pk('What goes up the side?',['The real interest rate, r','The real wage, w','Taxes, T','Consumption, C'],[yl('Real interest rate, r')],'r is the price of credit.'),
 pl('Which is government borrowing, B₁?',{c:v(b1)},[{c:seg([5,38],[92,38]),why:'Flat would mean borrowing any amount at one rate.'},{c:bz([10,88],[30,40],[88,14]),why:'On the slide, the government borrows a fixed amount, whatever r is.'}],[cu(v(b1),'a','B₁',[b1-3,97])],'Vertical: a fixed amount.'),
 pl('Which is private saving, Sᵖ₁?',{c:S},[{c:bz([8,86],[32,36],[86,12]),why:'That slopes down. On the slide, a higher r means more saving.'},{c:v(66),why:'Vertical would mean saving doesn’t depend on r.'}],[cu(S,'b','Sᵖ₁',[69,95]),pt(p1,'',[0,0]),dr(p1,null,'r₁')],'Upward. They cross at r₁.'),
 pl('Current taxes are cut, with the same G. Where does B go?',{c:v(b2)},[{c:v(20),why:'That is less borrowing. Lower tax means the government needs to borrow more.'},{c:mv(S,-14),why:'That is private saving moving left. Start with the government.'}],[cu(v(b2),'a','B₂',[b2-3,97])],'Right, to B₂.'),
 pl('What does private saving do under Ricardian equivalence?',{c:S2},[{c:mv(S,7),why:'That is only part of the tax cut, so r would rise. They save all of it.'},{c:mv(S,-14),why:'That is less saving. They know a tax rise is coming.'}],[cu(S2,'b','Sᵖ₂',[86,95]),pt(p2,'',[0,0]),ln(seg([0,p1[1]],p2))],'Right by the same amount, so they cross at the same r₁.')],
 desc:[['Government borrowing','Up'],['Private saving','Up'],['Interest rate, r','Same'],['Consumption','Same']],
 why:['Current taxes are cut and government spending is unchanged.','The government borrows more, so B shifts right.','Households expect a tax rise later of equal present value, so their lifetime wealth is unchanged.','They don’t consume more. They save the whole tax cut, so Sᵖ shifts right by the same amount.','So r and consumption stay the same.']};
}
{ // G7, T5 01 slide 16
 const C=bz([0,34],[42,78],[96,92]);
 G.G7={steps:[
 pk('What goes along the bottom?',['Current income, Y','The interest rate, r','Employment, N','Investment, I'],[xl('Current income, Y')],'r is not on either axis.'),
 pk('What goes up the side?',['Demand for current consumption, Cᵈ','The interest rate, r','Output supply, Yˢ','Savings'],[yl('Consumption demand, Cᵈ')],'How much people want to consume at each income.'),
 pl('Which is consumption demand at r₁?',{c:C},[{c:bz([0,86],[40,50],[96,16]),why:'That falls with income. People consume more when income is higher.'},{c:seg([0,45],[96,45]),why:'That doesn’t respond to income at all.'}],[cu(C,'b','Cᵈ(r₁)',[80,97])],'It rises, gets flatter and starts above zero.'),
 pk('What is the slope of this curve?',['The marginal propensity to consume','The real interest rate','The marginal product of labour','The saving rate'],[],'Extra consumption from one more unit of income.'),
 pl('r rises to r₂. Where does the curve go?',{c:mv(C,0,-20)},[{c:mv(C,0,14),why:'That is more consumption now. A higher r makes consuming now dearer.'},{p:C[14],why:'That is a move along the curve, which needs a change in Y. r isn’t on an axis.'}],[cu(mv(C,0,-20),'b','Cᵈ(r₂)',[80,62])],'Down, at every income.')],
 desc:[['Consumption demand at each Y','Down'],['Current income, Y (held fixed here)','Same']],
 why:['The real interest rate rises.','Each unit consumed now gives up more consumption later, so consuming now is dearer.','People want to consume less now and save more, at every level of income.','r is not on an axis, so the whole curve shifts down.']};
}
{ // G8, T5 01 slide 32
 const I=bz([8,92],[16,30],[80,12]),I2=mv(I,18,6);
 G.G8={steps:[
 pk('What goes along the bottom?',['Investment, Iᵈ','Capital, K','Output, Y','Employment, N'],[xl('Investment, Iᵈ')],'The firm chooses how much to invest.'),
 pk('What goes up the side?',['The real interest rate, r','The real wage, w','Productivity, z','Depreciation, d'],[yl('Real interest rate, r')],'r is on the axis, so a change in r is a move along the curve.'),
 pl('Which is the optimal investment schedule?',{c:I},[{c:bz([8,14],[60,24],[84,90]),why:'That slopes up. A higher r makes investment less worthwhile.'},{c:seg([45,5],[45,94]),why:'Vertical would mean r doesn’t matter to firms.'}],[cu(I,'b','MP′ₖ₁ − d',[62,8])],'Down. More investment lowers the future marginal product of capital.'),
 pk('What does the curve show?',['The rule MP′ₖ − d = r','The rule MPN = w','Y = C + G','The value of the firm'],[],'For each r, read off the best investment.'),
 pl('Future productivity z′ is expected to rise. What happens?',{c:I2},[{c:mv(I,-6,-10).filter(p=>p[0]>=0&&p[1]>=0),why:'That is less investment at every r. Higher z′ makes capital more useful.'},{p:I[34],why:'That is a move along the curve, which needs a change in r.'}],[cu(I2,'b','MP′ₖ₂ − d',[66,38])],'Right: more investment at every r.')],
 desc:[['Future marginal product of capital','Up'],['Investment at each r','Up']],
 why:['Future productivity z′ is expected to rise.','So the future marginal product of capital, MP′ₖ, will be higher.','At the old level of investment, MP′ₖ − d is now above r, so more investment pays.','Firms invest more at every r, so the schedule shifts right.']};
}
{ // G9, T5 01 slide 59
 const D=bz([12,72],[26,22],[80,8]),D2=mv(D,26,6),S=bz([10,18],[52,30],[84,84]),S2=mv(S,-6,3),a=hit(D,S),b=hit(D2,S2),Yd=bz([22,90],[34,34],[88,12]),Y1=bz([4,28],[44,42],[76,94]),Y2=mv(Y1,18,-10),c=hit(Yd,Y1),d=hit(Yd,Y2);
 G.G9={pans:['(a) Labour market','(b) Output market'],steps:[
 pk('Panel (a), the labour market. Which axes?',['N along the bottom, w up the side','w along the bottom, N up the side','N along the bottom, r up the side','Y along the bottom, w up the side'],[xl('Employment, N'),yl('Real wage, w')],'The same labour market as G3.'),
 {...pk('Panel (b), the output market. Which axes?',['Y along the bottom, r up the side','Y along the bottom, w up the side','N along the bottom, r up the side','r along the bottom, Y up the side'],[xl('Output, Y'),yl('Interest rate, r')],'The interest rate balances output supply and demand.'),pan:1},
 {...pl('In (a), which is labour supply at r₁?',{c:S},[{c:D,why:'That slopes down, so it is labour demand.'}],[cu(S,'b','Nˢ(r₁)',[82,76]),cu(D,'a','Nᵈ₁',[7,78]),pt(a,'',[0,0]),dr(a,'N₁','w₁')],'Supply up, demand down, crossing at w₁ and N₁.')},
 pl('In (b), which is output supply?',{c:Y1},[{c:Yd,why:'That slopes down, so it is output demand.'}],[cu(Y1,'b','Yˢ₁',[70,98]),cu(Yd,'a','Yᵈ',[16,95]),pt(c,'',[0,0]),dr(c,'Y₁','r₁')],'Supply up, demand down, crossing at r₁ and Y₁.',1),
 pl('Current z rises, for this period only. What moves in (b)?',{c:Y2},[{c:mv(Yd,16,4),why:'That is output demand. Demand moves when future z′ rises, not current z.'},{c:mv(Y1,-14,8).filter(p=>p[0]>=0&&p[1]<=100),why:'Left is less output. Higher z means more output at every r.'}],[cu(Y2,'b','Yˢ₂',[90,86]),pt(d,'',[0,0]),dr(d,'Y₂','r₂')],'Output supply shifts right. r falls and Y rises.',1),
 pl('Back in (a), what does higher z do to labour demand?',{c:D2},[{c:mv(D,-9,-6).filter(p=>p[0]>=0&&p[1]>=0),why:'That is less hiring. Higher z raises MPN.'}],[cu(D2,'a','Nᵈ₂',[34,84])],'Right, because MPN is higher at every N.'),
 pl('r has fallen. What does labour supply do?',{c:S2},[{c:mv(S,12,-6),why:'That is what a rise in r does. Here r fell.'},{c:mv(S,-30,12).filter(p=>p[0]>=0&&p[1]<=100),why:'Right direction but too far. The slide shows a small shift, so N still rises.'}],[cu(S2,'b','Nˢ(r₂)',[62,90]),pt(b,'',[0,0]),dr(b,'N₂','w₂')],'Left, but only a little.')],
 desc:[['Output, Y','Up'],['Interest rate, r','Down'],['Real wage, w','Up'],['Employment, N','Up'],['Consumption, C','Up'],['Investment, I','Up']],
 why:['Current productivity rises, for this period only.','More output is produced at every r, so Yˢ shifts right. r falls and Y rises.','Higher z raises MPN, so labour demand shifts right.','The lower r makes working now worth a little less, so labour supply shifts left slightly.','The real wage rises. Employment rises too, because the demand shift is bigger.','Lower r and higher income raise both consumption and investment.']};
}
{ // G10, T4 01 slides 24-25
 const m=50/70,lo=38,B=[70,lo],E=[28,68],x2=46,F=lo+m*x2,Gp=[x2,lo],L1=seg([0,88],B,[70,0]),L2=seg([0,F],Gp,[x2,0]);
 G.G10={steps:[
 pk('What goes along the bottom?',['Current consumption, c','Future consumption, c′','House price, p','Housing, H'],[xl('Current consumption, c')],'The same axes as every two-period graph.'),
 pk('What goes up the side?',['Future consumption, c′','Current consumption, c','The interest rate, r','House price, p'],[yl('Future consumption, c′')],'Later up the side.'),
 pk('What is the most they can consume now?',['y − t + pH/(1+r)','y − t','y − t + pH(1+r)','pH'],[],'Income after tax plus the most the house lets them borrow.'),
 pl('Which budget line shows that limit?',{c:L1},[{c:seg([0,88],[100,88-m*100]),why:'That has no limit on borrowing.'},{c:seg([0,88],E,[28,0]),why:'That stops at the endowment, so they couldn’t borrow at all. The house lets them borrow some.'}],[cu(L1,'a'),pt([0,88],'A',[8,4]),dr([0.01,lo],null,'y′−t′')],'Down to B, then straight down at the limit.'),
 pl('Where is the endowment E, before any borrowing?',{p:E},[{p:B,why:'That is with the most borrowing the house allows.'},{p:[52,20],why:'That is inside the line. The endowment is on it.'}],[pt(E,'E',[8,7]),dr(E,'y−t','y′−t′+pH')],'On the line, at c = y − t.'),
 pl('They want to consume a lot now. Where do they end up?',{p:B},[{p:E,why:'That is no borrowing. They want more now than that.'},{p:[86,24],why:'That is past the limit, so nobody will lend it to them.'}],[cu(tan(...B,1.7,46,96),'b','I₁',[88,24]),pt(B,'B',[9,6])],'At the corner B. They would like more, but the limit stops them.'),
 pl('The house price p falls. Which is the new line?',{c:L2},[{c:seg([0,99],[86,lo],[86,0]),why:'That lets them borrow more. The house is now worth less.'},{c:seg([0,88],[x2,88-m*x2],[x2,0]),why:'The limit does move left, but wealth is lower too, so the sloping part moves down.'}],[cu(L2,'a'),pt([0,F],'F',[8,-13])],'The sloping part moves down and the limit moves left.'),
 pl('Where do they end up now?',{p:Gp},[{p:B,why:'B is now out of reach.'},{p:[18,F-m*18],why:'They still want as much as possible now, so they go to the corner.'}],[cu(tan(...Gp,2,31,76),'b','I₂',[66,12]),pt(Gp,'G',[9,6])],'At the new corner G, at the same height as before.')],
 desc:[['Consumption now, c','Down'],['Consumption later, c′','Same'],['Borrowing','Down'],['Lifetime wealth','Down']],
 why:['The house price falls, so the house is worth less as collateral.','Lenders will lend less, so the limit y − t + pH/(1+r) falls.','The consumer was already at the limit, so they have to borrow less.','Current consumption falls by the whole fall in pH/(1+r).','Future consumption stays at y′ − t′, because the house still goes to repaying the loan.']};
}
