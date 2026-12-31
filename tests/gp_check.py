from playwright.sync_api import sync_playwright as P
import datetime
exec(open('tom.py').read().split('with P()')[0].split("U=")[0]);U='file:///home/claude/work/t/next.html'
src=open('tom.py').read();exec(src[src.index("A={"):src.index("with P()")])
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome')
    for day,w in((1,360),(2,1200),(4,1200),(5,360),(7,1200),(8,360),(9,1200),(11,1200)):
        g=b.new_page(viewport=dict(width=w,height=900));er=[];g.on('pageerror',lambda e:er.append(str(e)));g.clock.install(time=datetime.datetime(2027,1,day,9,0))
        X=__import__('copy').deepcopy(S)
        if day>2:
            for k in list(X['i'])+['W5']:X['i'][k]={'l':'2026-12-31','p':'2027-01-02','v':'2027-01-02','last':'2027-01-02','a':3,'u':9}
        if day==8:X['nq']={'n1':{'s':6,'n':6,'r':1,'w':[],'d':'2027-01-05','u':1},'n2':{'s':4,'n':6,'r':1,'w':[1,2],'d':'2027-01-08','u':1}}
        g.goto(U);g.evaluate("s=>localStorage.macro623=JSON.stringify(s)",X);g.goto('about:blank');g.goto(U+'#today')
        print('---',day,'Jan |',g.inner_text('.top h1'),'|',g.inner_text('.phead h2'),'|',[t.replace('\n',' ')[:58] for t in g.locator('.plan .task').all_inner_texts()]);print('  tomorrow:',g.inner_text('.tmrw summary') if g.locator('.tmrw').count() else '', '| over:',[t for t in g.locator('.plan p.s').all_inner_texts() if 'Too much' in t])
        for h in('today','plan','gaps','report','new','day-2027-01-01' if day>1 else 'progress'):
            g.goto(U+'#'+h);assert g.evaluate('document.documentElement.scrollWidth')<=w,h
        if day==5:
            g.goto(U+'#today');g.locator('.task',has_text='Gap').first.click();print('  opens',g.url[-7:]);g.goto(U+'#plan');g.screenshot(path='sl/plan5.png',full_page=True)
            g.goto(U+'#paper');g.click('#twp');print('  paper',[t.split('\n')[0] for t in g.locator('[data-tw]').all_inner_texts()])
            g.goto(U+'#new-c3');g.click('[data-ans]');g.click('[data-sv]');print('  combo',g.locator('[data-pt1]').count());g.goto(U+'#gap-n18');g.click('#gl');g.locator('.gfs').screenshot(path='sl/n18.png')
        print('  errors',er)
