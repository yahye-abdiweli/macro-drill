from playwright.sync_api import sync_playwright as P
import datetime,re
U='file:///home/claude/macro-drill/next.html'
def pts(g,wrong=False):
    n=0
    while g.query_selector('#sh') and g.query_selector('text=/Point \\d of/'):
        k=g.evaluate("(()=>{const m=document.querySelector('#cur').innerText.match(/Point (\\d+) of/);return +m[1]-1})()")
        g.fill('#ti','zz banana' if wrong and n==0 else 'guess %d'%n);g.click('#sh');g.click('#no' if wrong and n==0 else '#nx');n+=1
    assert g.query_selector('.jn');g.click('#nx');return n
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome')
    for w in(390,1200):
        g=b.new_page(viewport=dict(width=w,height=900));er=[];g.set_default_timeout(4000);g.on('pageerror',lambda e:er.append(str(e)));g.clock.install(time=datetime.datetime(2026,12,31,10,0));g.goto(U)
        ids='M1 M4 M5 M7 G1 G2 G3 G4 G5 G6 G7 G8 G9 G10 W1 W2 W3 W4 W5'.split()
        for i in ids:
            g.evaluate("i=>location.hash='q-'+i",i);g.click(f'[data-learn={i}]');c=0;first=True;t=0
            while g.query_selector('#sh'):
                if g.query_selector('text=/Point \\d of/'):
                    if first:
                        g.fill('#ti','idk');g.click('#sh');assert not g.query_selector('#no');g.screenshot(path=f'wy_{w}_{i}.png')
                    c+=pts(g,first);first=False
                else:t+=1;g.fill('#ti','guess %d wx'%t);g.click('#sh');g.click('#nx')
                assert g.evaluate('document.documentElement.scrollWidth')<=w,i
                if g.query_selector('#sk'):pass
                assert t+c<90
            while g.query_selector('[data-gi]'):g.fill('[data-gi]','guess');g.click('[data-gp]')
            g.click('#gd');g.click('[data-o="0"]');j=len(g.query_selector_all('.jn'))
            print(w,i,'points',c,'joined at the end',j,end=' ; ')
        # correct answers typed through M1, then a blank marked by typing
        g.evaluate("location.hash='q-M1'");g.click('[data-blank=M1]');g.clock.run_for(400000);g.click('#ty');g.click('#bf')
        A=g.evaluate("ITEMS[0].steps.map(s=>s[1])")
        for k in range(13):
            if k<12:
                g.fill('#ti','x');g.click('#ck1');g.query_selector('#y') or g.click('#ck1');g.click('#y')
            else:
                g.fill('#ti','s* unchanged, substitution and income effects cancel');g.click('#ck1');assert g.is_disabled('#y');g.screenshot(path=f'wyt_{w}.png',full_page=True)
                for q in g.query_selector_all('.dtk input'):q.check()
                g.click('#y')
        print(g.inner_text('h1'),len(g.query_selector_all('.jn')));g.screenshot(path=f'wyf_{w}.png',full_page=True)
        g.evaluate("location.hash='q-G5'");g.click('[data-blank=G5]');g.clock.run_for(400000);g.click('#mk');g.click('#bf');print('self-mark lists',len(g.query_selector_all('.why .bf')),er)
