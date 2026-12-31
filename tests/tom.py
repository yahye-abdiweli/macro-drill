from playwright.sync_api import sync_playwright as P
import datetime
U='file:///home/claude/work/t/next.html'
A={'G1':'29','G2':'29','M5':'29','W1':'29','G3':'30','G4':'30','G5':'30','M4':'30','M7':'30','W2':'30','G6':'31','G8':'31','M2':'31','M6':'31','W3':'31','W4':'31','G7':'31v','M1':'31v','M3':'31v'}
S={'i':{},'c':{},'d':{},'m':{},'g':{},'k':{}}
for k,d in A.items():
    D='2026-12-'+d[:2];S['i'][k]={'l':D,'o':D,'p':D,'last':D,'a':1,'u':1}
    if 'v' in d:S['i'][k]['v']=D
for k in('G9','G10'):S['i'][k]={'l':'2026-12-31','o':'2026-12-31'}
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');g=b.new_page();g.clock.install(time=datetime.datetime(2027,1,1,9,0))
    g.goto(U);g.evaluate("s=>localStorage.macro623=JSON.stringify(s)",S);g.goto('about:blank');g.goto(U+'#today');g.locator('.tmrw summary').click();print(g.inner_text('.plan')[:3500])
