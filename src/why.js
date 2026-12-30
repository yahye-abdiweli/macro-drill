// The "because" lines. Each one is short points, in order, that join into a full answer. s: where the points come from.
// p: [prompt, point, checks]. A check is [name, words] or [name, variable words, U/D/S for the direction]
const Nn='n|nd|labour|labor|employment|hours|workers|hire|hires|demand|it',Cc='c|cd|c1|consumption|consume|both|they',Ll='l|leisure|both',Rr='r|interest',Ww='w|wage';
const WHY={
M1:{12:{s:'Seminar answer: s* doesn’t depend on r. The two effects are the “why”',p:[
 ['What happens to s*, and how can you tell?','No change, because r isn’t in s*',[['what happens to s*','same|no|not|nothing|unchang|constant'],['how you can tell','r|interest']]],
 ['Substitution effect: do they save more or less, and why?','Substitution effect: save more, because future consumption is now cheaper',[['more or less','more|up|rise|increas|higher'],['why','cheap|cheaper|dear|dearer|expensive|earn|earns|pays|return|reward|price|worth']]],
 ['Income effect: do they save more or less, and why?','Income effect: save less, because a saver is better off and needs less saving for the same future consumption',[['more or less','less|down|fall|falls|decreas|lower|reduc'],['why','better|richer|rich|wealthier|need|needs']]],
 ['When do these two cancel exactly? There are two conditions.','They cancel with log utility and no period 2 income',[['the type of utility','log|ln|logs'],['the income condition','period|income|future|later|second']]]],
 j:'Savings don’t change, because r isn’t in s*. The substitution effect says save more, because future consumption is now cheaper. The income effect says save less, because a saver is better off and needs less saving for the same future consumption. With log utility and no period 2 income, the two cancel exactly.'}},
M4:{5:{s:'Seminar answer and hint, T1 04, p.2',p:[
 ['The wage rises. What happens to labour demand?','When w rises, N<sup>D</sup> falls',[['what changes first',Ww],['what happens to labour demand',Nn,'D']]],
 ['Where does your formula show that?','w is on the bottom of the fraction',[['where w is','bottom|denominator|below|under|underneath|divide|divided|dividing']]],
 ['So what shape is the labour demand curve?','The curve slopes down',[['the slope','down|downward|downwards|negative|negatively']]]],
 j:'When w rises, N<sup>D</sup> falls, because w is on the bottom of the fraction. So the labour demand curve slopes down.'}},
M5:{4:{s:'Last year’s official answer, Section A Q2',p:[
 ['The wage rises. What happens to labour demand?','When w rises, N<sup>d</sup> falls',[['what changes first',Ww],['what happens to labour demand',Nn,'D']]],
 ['Where does your formula show that?','N<sup>d</sup> = 1/(3w), so w is on the bottom',[['the formula, or where w is','bottom|denominator|below|under|underneath|divide|divided|1/3w|1/(3w)|1/(3w|3w']]],
 ['So what shape is the labour demand curve?','The curve slopes down',[['the slope','down|downward|downwards|negative|negatively']]]],
 j:'Since N<sup>d</sup> = 1/(3w), when w rises N<sup>d</sup> falls. So the labour demand curve slopes down.'}},
M7:{6:{s:'Seminar answer, T3 04',p:[
 ['Consumer 1: what happens to lifetime income, and so to consumption?','Consumer 1’s lifetime income is unchanged, so consumption is unchanged',[['what happens','same|unchang|no|nothing|constant']]],
 ['So what does consumer 1 do with the tax cut?','Consumer 1 saves the whole cut to pay the later tax',[['what they do with it','save|saves|saved|saving|savings']]],
 ['Consumer 2: what happens to lifetime income, and so to consumption?','Consumer 2’s lifetime income rises, so consumption rises in both years',[['what happens','rise|rises|more|higher|up|increas']]]],
 j:'Consumer 1’s lifetime income is unchanged, so they consume the same and save the whole cut to pay the later tax. Consumer 2’s lifetime income rises, so they consume more in both years.'},
 7:{s:'Seminar answer, T3 04, and slides, T3 01, p.49',p:[
 ['Compare the rate consumer 2 pays with the rate the government pays.','Consumer 2 borrows at 20%, and the government at 0%',[['how the rates compare','higher|more|20|20%|lower|cheaper|less|0%|0|different']]],
 ['So what is the tax cut worth to consumer 2?','The tax cut works like a cheap loan, so their lifetime income rises',[['what it is to them','loan|cheap|cheaper|lifetime|income|wealth|better|gain|gains']]]],
 j:'Consumer 2 borrows at 20%, but the government borrows at 0%. So the tax cut works like a cheap loan, and their lifetime income rises.'}},
G1:{4:{s:'Slides, T1 01, p.22',p:[
 ['The wage rises. What has happened to the price of leisure?','Leisure costs more',[['the price of leisure','more|dear|dearer|expensive|rise|rises|higher|up|increas']]],
 ['So what does the substitution effect do to l and to C?','l falls and C rises',[['leisure',Ll,'D'],['consumption','c|consumption|consume','U']]]],
 j:'Substitution effect: leisure now costs more, so they swap leisure for consumption. l falls and C rises.'},
 5:{s:'Slides, T1 01, p.22',p:[
 ['What has the higher wage made them?','They are richer',[['what they have become','rich|richer|wealth|wealthier|better']]],
 ['Leisure and consumption are both normal goods. So what happens to them?','C and l both rise',[['consumption and leisure','rise|rises|more|up|increas|higher'],['which ones','both|l|leisure']]]],
 j:'Income effect: they are richer, and both are normal goods, so C and l both rise.'},
 6:{s:'Slides, T1 01, p.22',p:[
 ['What is certain, and why?','C rises, because both effects push it up',[['consumption',Cc,'U'],['why','both|two|effects|same direction|agree']]],
 ['What is uncertain, and why?','l may rise or fall, because the two effects are opposite',[['what is uncertain','l|leisure|labour|hours|work'],['why','opposite|against|opposing|disagree|conflict|different|each other']]]],
 j:'C must rise, because both effects push it up. l may rise or fall, because the two effects are opposite. So labour supply may rise or fall too.'}},
G2:{3:{s:'Last year’s official answer, Section A Q1',p:[
 ['What is profit on this graph?','Revenue zF(K, N<sup>d</sup>) minus variable cost wN<sup>d</sup>, the gap between the two',[['what profit is','revenue|gap|difference|distance|between|minus|zf']]],
 ['Where is profit biggest?','Where MPN = w, so the two slopes match',[['the condition','mpn|marginal|slope|slopes|mpn=w']]],
 ['So what do A, B and N* show?','The biggest profit is the distance AB, and N* is the labour hired',[['what AB is','ab|distance|profit|gap|a'],['what N* is','n|labour|labor|hire|hired|workers|employment']]]],
 j:'zF(K, N<sup>d</sup>) is revenue and wN<sup>d</sup> is variable cost, so profit is the gap between them. It is biggest where MPN = w. That profit is the distance AB, and it gives the labour hired, N*.'},
 5:{s:'Last year’s official answer, Section A Q1',p:[
 ['The wage falls. What happens to the cost line?','The cost line’s slope falls, so it gets flatter',[['the cost line','flat|flatter|shallow|shallower|less steep|falls|lower|smaller']]],
 ['What is the condition for the best point now?','MPN = w<sub>2</sub>',[['the condition','mpn|marginal|slope|slopes|mpn=w2|mpn=w']]],
 ['So what happens to the labour hired?','The labour hired rises to N<sub>2</sub>*, above N<sub>1</sub>*',[['labour hired','rise|rises|more|higher|up|increas|right|above|larger|greater']]]],
 j:'The slope of the cost line falls, so it gets flatter. Profit is now biggest where MPN = w<sub>2</sub>. That is further right, so the labour hired rises.'}},
G3:{2:{s:'Slides, T5 01, p.10',p:[
 ['r has risen. What can they get by saving pay they earn now?','Pay saved now earns more interest',[['what they gain','more|interest|higher|earn|earns|return|grow|grows']]],
 ['So which is worth more, working now or working later?','Working now is worth more, compared with later',[['which one','now|today|current|present']]],
 ['So what do they do?','They supply more labour now',[['what they supply','more|rise|rises|increas|up|right|higher']]]],
 j:'Pay saved now earns more interest, so working now is worth more compared with later. People swap future work for work today, so N<sup>s</sup> shifts right.'}},
G4:{4:{s:'Seminar answer, T2 04, points 5 and 9',p:[
 ['G is fixed and G = zT. What happens to the taxes needed?','The taxes needed fall to G/z',[['taxes','fall|falls|less|lower|down|g/z|decreas|smaller|fewer']]],
 ['Which effect is that on people?','An extra income effect',[['the name of the effect','income']]],
 ['So what happens to C and l?','C and l both rise',[['which way','rise|rises|more|up|increas|higher']]]],
 j:'The same G now needs less tax, only G/z. That is an extra income effect, so C and l both rise from B to C.'},
 5:{s:'Seminar answer, T2 04, point 10',p:[
 ['Consumption?','C rises',[['which way','rise|rises|more|up|increas|higher']]],
 ['Output, and why?','Y rises, because Y = C + G and G is fixed',[['which way','rise|rises|more|up|increas|higher'],['why','g|c|fixed|c+g|y=c+g']]],
 ['Employment, and why?','Employment is ambiguous, because the income and substitution effects are opposite',[['how certain it is','may|might|either|ambiguous|depends|uncertain|unclear|could|unknown|cant|not certain'],['why','effect|effects|opposite|income|substitution|leisure']]]],
 j:'C rises. Y = C + G and G is fixed, so Y rises too. Employment is ambiguous, because the income and substitution effects on leisure are opposite.'}},
G5:{3:{s:'Last year’s official answer, Section B Q1',p:[
 ['Tax rises in period 1. What happens to income after tax now?','Income after tax now falls from y<sub>1</sub> − t<sub>1</sub> to y<sub>1</sub> − t<sub>11</sub>',[['income after tax','fall|falls|less|lower|down|decreas|smaller|reduc']]],
 ['Do they consume a different amount? Why?','They consume the same, because their preferences and lifetime wealth haven’t changed',[['what happens to consumption','same|no|not|nothing|unchang'],['why','preference|preferences|wealth|lifetime|tastes|line|present']]],
 ['So what happens to savings?','Savings fall',[['savings','fall|falls|less|lower|down|decreas|smaller|reduc']]]],
 j:'Income after tax now falls from y<sub>1</sub> − t<sub>1</sub> to y<sub>1</sub> − t<sub>11</sub>, so E<sub>1</sub> moves to E<sub>2</sub>. Preferences and lifetime wealth haven’t changed, so they consume the same as before. So savings fall. Savings are (y<sub>1</sub> − t<sub>1</sub>) − c<sub>1</sub>.'},
 4:{s:'Last year’s official answer, Section B Q1',p:[
 ['Does Ricardian equivalence apply? Why?','Yes, because its assumptions hold here',[['yes or no','yes|holds|hold|applies|apply|does'],['why','assumption|assumptions|lump|lump-sum|wealth|lifetime|present|same|hold|holds|rate|timing']]],
 ['What has changed about the taxes, and what hasn’t?','Only their timing. Their present value is the same',[['what has changed','timing|when|time'],['what hasn’t','present|pv|total|lifetime|value|same|wealth']]],
 ['So what happens to consumption?','Consumption doesn’t change',[['consumption','same|no|not|nothing|unchang|doesnt']]]],
 j:'Yes, because the assumptions of the theorem hold. Only the timing of taxes changes, and their present value is the same, so consumption doesn’t change.'}},
G6:{2:{s:'Slides, T3 01, p.43–47',p:[
 ['Taxes are cut now. What do households know will happen later?','Taxes will rise by the same present value',[['what comes later','rise|rises|higher|increas|up|more|pay|repay|tax|taxes']]],
 ['So what happens to their lifetime wealth?','Lifetime wealth doesn’t change',[['lifetime wealth','same|no|not|nothing|unchang|doesnt']]],
 ['So what do they do with the tax cut?','They save all of the tax cut',[['what they do','save|saves|saved|saving|savings']]]],
 j:'Households know taxes will rise later by the same present value. Their lifetime wealth doesn’t change, so they save the whole cut, and S<sup>p</sup> shifts right by the same amount as B.'}},
G7:{2:{s:'Slides, T5 01, p.14',p:[
 ['r rises. What has happened to the price of consuming now, compared with later?','Consuming now is dearer',[['the price of consuming now','dear|dearer|more|expensive|higher|rise|rises|costs|up']]],
 ['What is this effect called?','Intertemporal substitution',[['the name of the effect','substitution|intertemporal|substitute']]],
 ['So what happens to C<sup>d</sup> at each Y?','C<sup>d</sup> falls at every Y',[['which way','fall|falls|less|down|lower|decreas|reduc|shifts down']]]],
 j:'A higher r makes consuming now dearer compared with later. By intertemporal substitution, people want less consumption now at every Y, so C<sup>d</sup> shifts down.'}},
G8:{2:{s:'Slides, T5 01, p.29–32',p:[
 ['What does a higher z′ do to MP′<sub>K</sub>?','A higher z′ raises MP′<sub>K</sub>',[['which way','rise|rises|raise|raises|more|higher|up|increas|larger']]],
 ['What is the investment rule?','MP′<sub>K</sub> − d = r',[['both sides of the rule','mpk|marginal|mp|mpk-d|mpk-d=r'],['the interest rate','r|interest|mpk-d=r|d=r|=r']]],
 ['So what do firms do at every r?','Firms invest more at every r',[['what they do','more|rise|rises|up|increas|right|higher']]]],
 j:'A higher z′ raises the future marginal product of capital. Firms invest until MP′<sub>K</sub> − d = r, so at every r they invest more, and the schedule shifts right.'}},
G9:{3:{s:'Slides, T5 01, p.10 and p.58–59',p:[
 ['What happened to r in the output market?','r fell',[['which way','fall|falls|fell|lower|down|decreas|less']]],
 ['So is working now worth more or less, compared with later?','Working now is worth less, compared with later',[['which way','less|lower|fall|falls|down|decreas']]],
 ['So which way does labour supply shift?','N<sup>s</sup> shifts left a little',[['which way','left']]]],
 j:'r has fallen, so working now is worth less compared with later. So N<sup>s</sup> shifts left a little.'},
 5:{s:'Slides, T5 01, p.58; seminar answer, T5 04',p:[
 ['What happens to C, and why?','C rises, because r is lower and income is higher',[['which way','rise|rises|more|up|increas|higher'],['why','r|interest|income']]],
 ['What happens to I, and why?','I rises, because r is lower',[['which way','rise|rises|more|up|increas|higher'],['why','r|interest|cheap|cheaper|borrow|borrowing']]]],
 j:'C rises, because r is lower and income is higher. I rises, because r is lower.'}},
G10:{4:{s:'Slides, T4 01, p.24–25',p:[
 ['p falls. What happens to the most they can borrow?','The most they can borrow, pH/(1+r), falls',[['which way','fall|falls|less|lower|down|decreas|smaller|reduc|tighter|tightens']]],
 ['So what happens to c, and by how much?','c falls by the fall in pH/(1+r)',[['which way','fall|falls|less|lower|down|decreas|drop|drops'],['by how much','ph|ph/(1+r)|ph/(1+r|same|one|all|amount|full']]],
 ['What happens to c′, and why?','c′ stays at y′ − t′, because all of pH goes on repaying the loan',[['what happens','same|no|not|nothing|unchang|stay|stays|constant'],['why','repay|repays|repaying|pay|pays|loan|debt|house|ph']]]],
 j:'The most they can borrow, pH/(1+r), falls. They are at their limit, so c falls by the same amount. c′ stays at y′ − t′, because all of pH goes on repaying the loan.'}}};
// Written questions are already one point a line, so they only need joining up
const JOIN={
W1:['Last year’s official answer, Section C Q2','If total factor productivity z rises, the marginal product of labour rises at every quantity of labour. The marginal product of labour curve is the firm’s labour demand curve, because firms hire until MPN = w. So labour demand shifts right, and the firm hires more at every real wage.'],
W2:['Last year’s official answer, Section C Q1, plus the wage from the slides','If government spending rises, taxes rise too. That is a negative income effect, so consumption and leisure both fall. Less leisure means more work, so real GDP rises. The fall in consumption is crowding out. It is only partial, because Y rises, but by less than G. More labour lowers MPN, so the real wage falls.'],
W3:['Slides, T3 01, p.44–49. The last sentence is Claude’s suggestion','For a given path of government spending, the timing of taxes doesn’t change consumption or r. A tax cut now means a tax rise later of the same present value, so people save the cut. It can fail in four ways: tax changes redistribute between consumers, the debt is paid by future generations, taxes aren’t lump-sum so they distort choices, or credit markets are imperfect and people borrow at a higher rate than the government. In the UK now it is a useful benchmark, but many households face borrowing limits, so the timing of taxes is likely to matter.'],
W4:['Seminar answer, T5 04','There are two effects. The direct effect: a higher d lowers MP′<sub>K</sub> − d, because less of the capital is left at the end, so the investment schedule shifts left. The indirect effect: K′ = (1−d)K + I, so less old capital survives. A smaller K′ means a higher MP′<sub>K</sub>, so the schedule shifts right. They work in opposite directions, so at a given r, investment may rise or fall. An example is equipment going out of date faster, or new environmental rules.'],
W5:['Seminar answer, T5 04','A temporary rise in z raises output and employment, raises the real wage and lowers r, so C and I both rise. A rise in future z′ shifts output demand right, so output, employment and r rise, and the real wage falls. A permanent rise combines the two. Output and employment rise for certain. r and the real wage may go either way. I rises if the higher MP′<sub>K</sub> outweighs any rise in r, and C rises if higher income does. An example is the invention of electricity.']};
const whyOf=(id,i)=>WHY[id]&&WHY[id][i];
const joinBox=(s,j)=>`<div class="jn"><b>Joined up, for the exam</b><p>${j}</p><p class="s">${s}. Learn the points, not the exact words.</p></div>`;
const allJoins=id=>JOIN[id]?joinBox(...JOIN[id]):WHY[id]?Object.values(WHY[id]).map(w=>joinBox(w.s,w.j)).join(''):'';
const ptCheck=(q,raw)=>{const G=CHECK.goal;CHECK.reg('PQ','r',q[2].map(c=>c.length===3?G.d(c[0],c[1],{U:G.UP,D:G.DN}[c[2]]):G.w(c[0],c[1])),[[]]);return CHECK.check('PQ',0,raw.replace(/=/g,' = '),{})};
