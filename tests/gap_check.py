from playwright.sync_api import sync_playwright as P
import datetime
U='file:///home/claude/work/t/next.html'
S={'i':{'M4':{'l':'2026-12-28','p':'2026-12-30','v':'2026-12-30','last':'2026-12-30','a':2,'u':5},'G8':{'l':'2026-12-31','p':'2026-12-31','last':'2026-12-31','a':1,'u':9},'W4':{'l':'2026-12-31','f':1,'m':1,'last':'2026-12-31','a':1,'u':9,'w':['Together']}},'h':[{'u':1798740000000,'x':'G8','n':1,'p':'B','t':[['downward shift','no']],'y':1},{'u':1798740000001,'x':'M1','n':4,'p':'B','t':[['1/C1 + λ = 0','ok']],'y':1}],'c':{},'d':{},'m':{},'g':{},'k':{}}
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome')
    for w in(360,1200):
        g=b.new_page(viewport=dict(width=w,height=900));er=[];g.on('pageerror',lambda e:er.append(str(e)));g.clock.install(time=datetime.datetime(2026,12,31,21,0))
        g.goto(U);g.evaluate("s=>{localStorage.macro623=JSON.stringify(s);localStorage['macro623.tw']='{\"m\":{\"3\":1,\"5\":0}}'}",S);g.goto('about:blank');g.goto(U+'#today')
        ov=lambda t:print('OVERFLOW',t) if g.evaluate('document.documentElement.scrollWidth')>w else None
        ov('today');g.screenshot(path=f'sl/today_{w}.png');
        g.goto(U+'#gaps');ov('gaps');n=g.locator('a.li').count();print('gaps',n)
        for i in range(1,n+1):
            g.goto(U+f'#gap-n{i}');ov(f'n{i}');g.click('#gl')
            while g.inner_text('#gn')=='Next':g.click('#gn')
            ov(f'n{i} teach')
            if g.locator('.gfs').count():g.locator('.gfs').screenshot(path=f'sl/g{w}_{i:02}.png')
            g.click('#gn');g.click('#ga');c=g.locator('[data-pt1]');k=c.count()
            for j in range(k-(i%2)):c.nth(j).check()
            g.click('[data-sv]');ov(f'n{i} mark')
        g.goto(U+'#cover');ov('cover');g.screenshot(path=f'sl/cover_{w}.png')
        bad=g.evaluate("[...document.querySelectorAll('.cv a')].map(a=>a.getAttribute('href')).length");print('cover links',bad)
        for h in ['new','paper','drill','topics','algebra','changed','progress','plan','report','settings','lab','all','q-M3','q-G9','tutor-M3','account','log','day-2026-12-30']:
            g.goto(U+'#'+h);ov(h);print(h,g.locator('nav a[aria-current]').inner_text(),end=', ')
            if w==360:g.screenshot(path=f'sl/p_{h}.png')
        print();g.goto(U+'#settings');g.click('[data-wm="2"]');g.click('[data-sz="10"]');print('saved',g.evaluate("[localStorage['macro623.wait'],localStorage['macro623.size']]"))
        g.goto(U+'#new-t0');c=g.locator('[data-tw=t0]');c.locator('select').select_option('M4');c.locator('[data-ans]').click()
        for j in range(c.locator('[data-pt1]').count()):c.locator('[data-pt1]').nth(j).check()
        c.locator('[data-sv]').click();ov('new marked');g.click('[data-go^=new-t]');print('another',g.locator('[data-tw]').count())
        g.goto(U+'#paper');g.click('#twp');print('paper',g.locator('[data-tw]').count(),g.inner_text('#twc'));g.goto(U+'#today');g.goto(U+'#paper');print('kept',g.locator('[data-tw]').count());g.click('#twf');g.locator('[data-tw]').first.locator('[data-ans]').click()
        g.goto(U+'#drill');g.click('[data-go=topics]');g.click('[data-deck=G]');print(g.inner_text('.dk')[:20].replace('\n',' '))
        g.goto(U+'#settings');g.locator('summary').first.click();g.click('#ld');print(g.inner_text('#ms'));cd=g.input_value('#cd');g.click('#ld');print(g.inner_text('#ms'))
        g.goto(U+'#mistakes');ov('mistakes');print('mistakes',g.locator('[data-er]').count());print(g.locator('.cv').first.inner_text()[:160].replace('\n',' | '));print([t[:130] for t in g.locator('.cv').all_inner_texts() if 'marker says' in t])
        g.locator('[data-er]').first.select_option('2');print(g.locator('section').first.inner_text()[-150:]);g.screenshot(path=f'sl/mis_{w}.png')
        g.goto(U+'#progress');print(g.locator('section').first.inner_text()[:140].replace('\n',' | '));print(w,'errors',er);g.close()
    g=b.new_page();er=[];g.on('pageerror',lambda e:er.append(str(e)));g.goto(U+'#today')
    g.evaluate("""()=>{const o={i:{},c:{},nq:{n1:{s:3,n:6,r:1,w:[1,2,4],u:50,d:'2026-12-31'},zz:{s:1}},er:{'M1|3':{c:2,u:7}}};dispatchEvent(new StorageEvent('storage',{key:'macro623',newValue:JSON.stringify(o)}));}""")
    g.goto(U+'#mistakes');print('synced rows',g.locator('[data-er]').count(),er)
