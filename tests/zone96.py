"""Visual system and interaction checks against built assets, without external traffic."""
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
    errors=[]
    def new():
        return browser.new_page(viewport=dict(width=393,height=852),service_workers='block',reduced_motion='reduce')
    p=new()
    p.on('pageerror',lambda e:errors.append(str(e)))
    p.route('**/*',lambda r:r.continue_() if r.request.url.startswith(url) else r.abort())
    p.goto(url)
    p.click('[data-w=skip]')
    p.evaluate("prefs.zone='La Goba';prefs.lang='ca';save()")
    p.set_default_timeout(12000)
    p.evaluate("go('neighbors')")
    zones=p.evaluate('zones.slice(1,-1)')
    for theme in ['light','dark']:
        p.evaluate("m=>{prefs.theme=m;render()}",theme)
        for i,z in enumerate(zones):
            p.select_option('.cover96 select',z)
            assert p.inner_text('.cover96 strong').strip()==z
            assert p.evaluate("prefs.zone==='La Goba'")
            assert p.locator('.zone96 .menu69 button').count()==3
            assert p.locator('.trend791 b').count()==3
            assert p.locator('.zone96 .day781').count()==(0 if z=='Aiguaviva Park' else 2)
            assert p.locator('.zone96 .contacts96 a[href^="tel:"]').count()>=2
            p.locator('.cover96 img').evaluate('e=>e.decode()')
            for w in [320,360,430,393]:
                p.set_viewport_size(dict(width=w,height=852))
                assert p.evaluate('document.documentElement.scrollWidth<=innerWidth'),(theme,z,w)
                assert p.evaluate("""document.querySelector('.cover96 figcaption').getBoundingClientRect().bottom<=document.querySelector('.head96').getBoundingClientRect().top+1""")
            p.evaluate('window.scrollTo(0,0)')
            p.wait_for_timeout(200)
            p.screenshot(path=out/f'{i}-{theme}.png')
    p.evaluate("prefs.font='25';prefs.lang='es';prefs.simple=true;render()")
    p.set_viewport_size(dict(width=320,height=780))
    for z in zones:
        p.select_option('.cover96 select',z)
        assert p.evaluate('document.documentElement.scrollWidth<=innerWidth'),z
    p.select_option('.cover96 select','La Goba')
    p.click('.head96 button')
    assert p.evaluate("page==='waste'&&prefs.zone==='La Goba'")
    p.click('#back')
    p.wait_for_selector('.cover96')
    assert not errors,errors
    print('Six zones, images, contacts, calendar, back, size and theme checks passed')
