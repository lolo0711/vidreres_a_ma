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
    source,out=map(Path,sys.argv[1:3])
    out.mkdir(exist_ok=True,parents=True)
    screens='home neighbors community more mobility agenda shops restaurants waste phones health news figures politics history festes schools senior settings language891 access891 help891 market routes route891-0 farms891 transport sports library'.split()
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
    refs=[]
    for file in ['COMPLEMENTARIOS','ORIGINALES_V10']:
        ref=new()
        ref.route('**/*',lambda r:r.abort())
        ref.set_content((source/f'MOCKUPS_{file}.html').read_text())
        refs.append(ref)
    for mode in ('light','dark'):
        for r in refs:r.evaluate("d=>document.body.classList.toggle('dark',d)",mode=='dark')
        p.evaluate('m=>prefs.theme=m',mode)
        for i,k in enumerate(screens):
            r=refs[int(i>=18)]
            if i>=18:r.evaluate('id=>show(id)',ids[i-18])
            else:r.evaluate('i=>go(i)',i)
            p.evaluate('k=>go(k)',k)
            r.screenshot(path=out/f'{k}-{mode}-ref.png')
            if k=='more':p.evaluate('Promise.all([...document.querySelectorAll(".cover85 img")].map(i=>{i.loading="eager";return i.decode()}))')
            if k=='phones':
                assert not p.locator('[href="tel:615392146"]').count()
                assert p.locator('[data-tel="972875880"]').evaluate("e=>e.closest('section').matches('.group93 > summary ~ section') && e.closest('#phonelist').innerText.split('Serveis i altres')[1].includes('Biblioteca Aiguaviva')")
                assert p.locator('section.entity089:has([data-tel="972850000"]) .tel87').count()==2
            p.screenshot(path=out/f'{k}-{mode}.png')
            print(k,p.evaluate("main.innerText.trim().slice(0,35)"),flush=True)
        refs[1].evaluate("show('splash9')")
        refs[1].screenshot(path=out/f'inicio-{mode}-ref.png')
    for w in [393,320,360,430,1024,320]:
        p.set_viewport_size(dict(width=w,height=820))
        for k in screens:
            p.evaluate('k=>go(k)',k)
            state=p.evaluate("""()=>[document.documentElement.scrollWidth,nav.offsetHeight,nav.querySelector('svg').getBoundingClientRect().width,nav.children.length]""")
            if state[0]>w or not 56<=state[1]<=60 or state[2:]!=[23,4]:errors.append((w,k,state))
            if k=='more':
                print(w,p.evaluate("""()=>[...document.querySelectorAll('.family83:first-of-type .tile69')].map(e=>[e.offsetLeft,e.offsetWidth])"""),flush=True)
        if w==1024:p.evaluate("prefs.font='25'")
    print(errors,flush=True)
    assert not errors
    browser.close()
    server.shutdown()
