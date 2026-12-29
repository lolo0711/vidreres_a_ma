"""V10 navigation and persistence against built assets, without external traffic."""
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from functools import partial
import threading,shutil,json
from pathlib import Path
from playwright.sync_api import sync_playwright

class Quiet(SimpleHTTPRequestHandler):
    def log_message(self,*args): pass

with ThreadingHTTPServer(('127.0.0.1',0),partial(Quiet,directory='.')) as server, sync_playwright() as pw:
    threading.Thread(target=server.serve_forever,daemon=True).start()
    url=f'http://127.0.0.1:{server.server_port}/'
    browser=pw.chromium.launch(executable_path=shutil.which("chromium"))
    import sys
    out=Path(sys.argv[1])
    out.mkdir(exist_ok=True,parents=True)
    screens='votes schools health news neighbors community home more mobility agenda shops restaurants waste phones figures politics history festes senior settings language891 access891 help891 market routes route891-0 farms891 transport sports library'.split()
    ids='settings language access help market routes routeDetail farms transport sports library'.split()
    errors=[]
    def new():
        return browser.new_page(viewport=dict(width=393,height=852),service_workers='block',reduced_motion='reduce')
    p=new()
    p.on('pageerror',lambda e:errors.append(str(e)))
    p.route('**/*',lambda r:r.continue_() if r.request.url.startswith(url) else r.abort())
    p.goto(url)
    p.click('[data-w=skip]')
    p.evaluate("prefs.zone='La Goba';prefs.lang='ca';save()")
    for mode in ('light','dark'):
        p.evaluate('m=>prefs.theme=m',mode)
        for k in screens:
            if k=='votes':
                p.evaluate("election29='local';year29=0;go('politics')")
                p.click('.tabs42 button:last-child')
                assert p.locator('#vote29 circle').count()==13,errors
                assert '54,74' in p.inner_text('#vote29')
                p.screenshot(path=out/f'{k}-{mode}.png')
                for i,n,total in [(1,5,2652),(2,6,3319)]:
                    p.locator('.switch29 button').nth(i).click()
                    assert not p.locator('#vote29 circle').count()
                    assert p.locator('#vote29 option').count()==n
                    assert p.evaluate('polls29[election29][0][1].reduce((s,x)=>s+x[1],0)')==total
                    p.screenshot(path=out/f'vote{i}-{mode}.png')
                    for j in range(1,n):p.select_option('#vote29 select',str(j))
                p.click('#back')
                p.wait_for_selector('.tabs42')
                continue
            p.evaluate('k=>go(k)',k)
            if k=='schools':
                assert '1.500' in p.inner_text('#enrol29')
                p.select_option('#enrol29 select','eso')
                assert '394' in p.inner_text('#enrol29') and '396' in p.inner_text('#enrol29')
            if k=='health': assert p.locator('.em29 a').count()==2
            if k=='more':p.evaluate("Promise.all([...document.querySelectorAll('.cover85 img')].map(i=>{i.loading='eager';return i.decode()}))")
            if k=='community':assert p.locator('[data-tab]').count()==6
            p.wait_for_timeout(100)
            p.screenshot(path=out/f'{k}-{mode}.png')
            print(k,flush=True)
    for w in [393,320,360,430,1024,320]:
        p.set_viewport_size(dict(width=w,height=820))
        for k in screens:
            if k=='votes':p.evaluate("go('results29');switch29('local')")
            else:p.evaluate('k=>go(k)',k)
            state=p.evaluate("""()=>[document.documentElement.scrollWidth,nav.offsetHeight,nav.querySelector('svg').getBoundingClientRect().width,nav.children.length]""")
            if state[0]>w or not 56<=state[1]<=60 or state[2:]!=[23,4]:errors.append((w,k,state))
        if w==1024:p.evaluate("prefs.font='25'")
    print(errors)
    assert not errors
    browser.close()
    server.shutdown()
