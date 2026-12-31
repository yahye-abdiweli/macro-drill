from playwright.sync_api import sync_playwright as P
import datetime
U='file:///home/claude/work/t/next.html'
ids='M1 M3 M4 M5 M7 G1 G2 G4 G5 W1 W2'.split()
S={'i':{k:{'l':'2026-12-29','p':'2026-12-29','last':'2026-12-29','a':1,'u':1} for k in ids},'c':{},'d':{},'m':{},'g':{},'k':{}}
S['i']['M1']['v']='2026-12-30'
allid=[f'M{i}' for i in range(1,8)]+[f'G{i}' for i in range(1,11)]+[f'W{i}' for i in range(1,6)]
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome')
    for w in(390,1200):
        g=b.new_page(viewport=dict(width=w,height=900));er=[];g.on('pageerror',lambda e:er.append(str(e)));g.clock.install(time=datetime.datetime(2026,12,31,10,0))
        g.goto(U);g.evaluate("s=>localStorage.macro623=JSON.stringify(s)",S);g.goto('about:blank');g.goto(U+'#today')
        ov=lambda t:print('OVERFLOW',t) if g.evaluate('document.documentElement.scrollWidth')>w else None
        ov('today');g.locator('.plan').screenshot(path=f'plan_{w}.png')
        if w==390:print(g.inner_text('.plan')[:2600])
        for x in allid:
            g.goto(U+'#q-'+x);g.wait_for_selector('.szs');ov(x);t=' | '.join(g.locator('.szs').all_inner_texts()).replace('\n',' | ')
            if w==390:print(x,t)
            if x in('G6','M2'):g.screenshot(path=f'item_{x}_{w}.png')
            g.click(f'[data-learn={x}]');s=g.inner_text('.szl');ov(x+' learn')
            assert s.split(': ')[1].rstrip('.') in t,(s,t)
            if x=='M2':g.screenshot(path=f'learn_{w}.png');print(g.locator('p.s:has(.szl)').inner_text())
            g.goto(U+'#all');g.goto(U+'#q-'+x);g.click(f'[data-blank={x}]');s=g.inner_text('.szl b');assert s in t,(s,t);ov(x+' blank')
            if x=='M2':g.screenshot(path=f'blank_{w}.png')
            if x[0]=='G':
                g.goto(U+'#all');g.goto(U+'#q-'+x);g.click(f'[data-build={x}]');s=g.inner_text('.szl');assert s.rstrip('.') in t,(s,t);ov(x+' build')
                if x=='G6':g.screenshot(path=f'build_{w}.png')
        # walk all of W4: lesson, gaps, changed question, then a blank test marked by hand with one miss, then the missed-line lesson
        g.goto(U+'#all');g.goto(U+'#q-W4');g.click('[data-learn=W4]')
        n=0
        while g.query_selector('#cur'):
            if g.query_selector('#ti'):
                g.fill('#ti',f'my guess number {n} is lower cost');g.click('#sh')
                if g.query_selector('#ti'):g.click('#sh')
                n+=1
            g.click('#nx')
        print('typed',n,'| gaps screen:',g.locator('section > p').first.inner_text())
        gp=len(g.query_selector_all('[data-gp]'))
        while g.query_selector('[data-gi]'):g.fill('[data-gi]','a guess at it');g.click('[data-gp]')
        g.click('#gd');print('gaps',gp,'|',g.inner_text('.s'));g.click('[data-o="0"]');print(g.locator('#fb p').last.inner_text())
        g.click('[data-blank=W4]');g.clock.run_for(301000);g.click('#mk');g.click('#bf')
        for i,m in enumerate(g.query_selector_all('.mk')):m.query_selector('.x' if i==0 else '.g').click()
        g.click('#fin');g.click('#lm');print(g.locator('p.s:has(.szl)').inner_text())
        g.goto(U+'#today');ov('end');print(w,'errors',er)
