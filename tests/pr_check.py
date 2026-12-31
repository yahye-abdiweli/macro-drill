from playwright.sync_api import sync_playwright
import http.server,threading,functools,json,re
H=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/work/macro-drill')
s=http.server.ThreadingHTTPServer(('127.0.0.1',8770),H);threading.Thread(target=s.serve_forever,daemon=True).start()
T=json.loads(re.search(r"const TUT=(\{.*?\});\n",open('/home/claude/work/macro-drill/src/page.html').read()).group(1))
exec(open('/home/claude/work/t/chk.js').read().split('const A=')[1].split(';\nfor')[0].join(['A=','']) if False else '')
js=open('/home/claude/work/t/chk.js').read();blk=js[js.index('const A=')+8:js.index('};\nfor')+1]
A={k:json.loads('['+re.search(k+r":\[(.*?)\]",blk).group(1).replace("\"","\\\"").replace("'",'"')+']') if False else None for k in ('M3',)}
A={'M3':['C = w(h-l)+π','max over C,l: ln C + β ln l s.t. C = w(h-l)+π','L = ln C + β ln l + λ(C - w(h-l) - π)','1/C + λ = 0','β/l + λw = 0','C - w(h-l) - π = 0','C = wl/β','wl/β = wh - wl + π','wl(1+β) = β(wh+π)','l = β(wh+π)/(w(1+β))','N = (wh-βπ)/(w(1+β))'],'M6':["K' = (1-d)K + I",'π = Y - wN - I',"π' = Y' - w'N' + (1-d)K'","V = π + π'/(1+r)",'MC = 1',"MB = (MPK' + 1 - d)/(1+r)","MPK' - d = r",'invest until the net marginal product of future capital equals the real interest rate']}
with sync_playwright() as p:
    b=p.chromium.launch()
    for i in ('M3','M6'):
        g=b.new_page(viewport={'width':360,'height':780},service_workers='block');errs=[];g.on('pageerror',lambda e:errs.append(str(e)))
        g.route('**/*supabase*/**',lambda r:r.abort());g.goto('http://127.0.0.1:8770/index.html#tutor-'+i);g.wait_for_timeout(500)
        for n,q in enumerate(T[i]):
            if 'o' in q: g.click(f'[data-o="{q["a"]}"]')
            else:
                g.fill('#tin','zz');g.press('#tin','Enter');assert 'Hint' in g.inner_text('#tfb'),(i,n)
                g.fill('#tin',str(q['n']) if 'n' in q else A[i][q['L']]);g.press('#tin','Enter')
            assert g.inner_text('#tfb').startswith('Yes'),(i,n,g.inner_text('#tfb'))
            if n==9: g.screenshot(path=f'/home/claude/work/t/pr_{i}.png')
            g.click('#tnx button')
        print(i,len(T[i]),'screens pass; overflow',g.evaluate("document.documentElement.scrollWidth-innerWidth"),'errors',errs);g.close()
    b.close()
s.shutdown()
