from playwright.sync_api import sync_playwright as P
U='file:///home/claude/work/t/next.html'
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome')
    for w in(360,1200):
        g=b.new_page(viewport=dict(width=w,height=1000));er=[];g.on('pageerror',lambda e:er.append(str(e)));g.clock.install();n=[]
        for x in ['M1','M2','M3','M4','M5','M6','M7','G2','G4','G5','W1','W2','W3','W4','W5']:
            g.goto(U+'#all');g.goto(U+'#q-'+x);g.click(f'[data-blank={x}]');assert g.locator('.his').count()==0
            g.clock.run_for(301000);g.click('#mk');g.click('#bf');n.append(g.locator('.his li').count())
            if g.evaluate('document.documentElement.scrollWidth')>w:print('OVERFLOW',x)
            if x=='G2':g.locator('.his').screenshot(path=f'sl/his_{w}.png')
        print(w,n,er)
