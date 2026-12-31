import base64,io,json
from PIL import Image
p='/home/claude/pack/';im={}
for k in ['lender']:
    i=Image.open(p+k+'.png').convert('RGB')
    if i.width>1100: i=i.resize((1100,round(i.height*1100/i.width)),Image.LANCZOS)
    b=io.BytesIO(); i.quantize(64).save(b,'PNG'); im[k]='data:image/png;base64,'+base64.b64encode(b.getvalue()).decode()
h=open('page.html').read().replace('/*SYNC*/',open('sync.js').read()).replace('/*DATA*/',open('data.js').read()).replace('/*MORE*/',open('more.js').read()).replace('/*EXTRA*/',open('extra.js').read()).replace('/*WHICH*/',open('which.js').read()).replace('/*BUILDC*/',open('build_cards.js').read()).replace('/*GRAPHS*/',open('graphs.js').read()).replace('/*PRACTICE*/',open('practice.js').read()).replace('/*CHECK*/',open('check.js').read()).replace('/*TEACH*/',open('teach.js').read()).replace('/*WHY*/',open('why.js').read()).replace('/*GENGINE*/',open('gengine.js').read()).replace('/*FULLG*/',open('fullgraph.js').read()).replace('/*GAPS*/',open('gaps.js').read()).replace('/*DAYS*/',open('days.js').read()).replace('/*LAB*/',open('lab.js').read()).replace('/*IMG*/{}',json.dumps(im))
open((__import__('sys').argv+['/home/claude/out/EC3623 Macro Drill.html'])[1],'w').write(h);print(len(h)//1024,'KB')
