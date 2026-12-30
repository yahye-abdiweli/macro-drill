from playwright.sync_api import sync_playwright as P
import datetime
U='file:///home/claude/macro-drill/next.html';now=datetime.datetime(2026,12,30,19,40)
S={'i':{k:{'l':'2026-12-29','p':'2026-12-29','last':'2026-12-29'} for k in ['M1','G2','W1']},'c':{},'d':{},'m':{},'g':{},'k':{}}
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome')
    for w in(390,1200):
        g=b.new_page(viewport=dict(width=w,height=900));er=[];g.on('pageerror',lambda e:er.append(str(e)));g.clock.install(time=now)
        g.goto(U);g.evaluate("s=>localStorage.macro623=JSON.stringify(s)",S);g.goto('about:blank');g.goto(U+'#drill')
        q=lambda:g.evaluate("JSON.parse(localStorage.macro623).ses.q.map(c=>c.it)")
        print('mixed has P:','P' in q());g.click('[data-sz="40"]');print('mixed40 P:','P' in q());g.click('[data-deck=P]');print(len(q()),set(q()))
        g.screenshot(path=f'wq_{w}.png');n=0
        while g.query_selector('.bar'):
            k=g.evaluate("(()=>{const s=JSON.parse(localStorage.macro623).ses;return s.q[s.i].o.findIndex(x=>x.i===0)})()")
            assert g.evaluate('document.documentElement.scrollWidth')<=w
            g.click(f"[data-o='{(k+1)%4 if n==0 else k}']")
            if n==0:g.screenshot(path=f'wqa_{w}.png')
            g.click('#nx');n+=1
        print(n,g.inner_text('.w')[:260]);g.click('#again');print(len(q()),set(q()));g.click('.chips [data-go=topics]');print(g.inner_text('.tpr'));g.click('[data-deck="!"]');print(q());g.goto(U+'#today');g.goto(U+'#day-2026-12-30');print(er)
