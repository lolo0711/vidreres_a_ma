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
    keys=p.evaluate('sections.map(s=>s[0])')+['more','community','participa','settings','quicksettings','help891','farms891','privacy891','account891','theme891','access891','language891','results29']
    for mode,width in [('light',390),('dark',320),('simple',360)]:
        p.set_viewport_size(dict(width=width,height=814))
        for k in keys:
            p.evaluate('([m,k])=>{prefs.lang=m==="light"?"es":"ca";prefs.theme=m;prefs.simple=m==="simple";go(k)}',[mode,k]);p.wait_for_timeout(120)
            result=p.evaluate("""async()=>{const imgs=[...document.querySelectorAll('main .cover85 img,main .cover96 img')];await Promise.all(imgs.map(i=>{i.loading='eager';return i.decode().catch(()=>null)}));return [imgs.length,imgs.every(i=>i.naturalWidth),document.documentElement.scrollWidth<=innerWidth]}""")
            assert all(result),(mode,k,result)
            p.screenshot(path=out/f'{k}-{mode}.png')
    assert not errors,errors[:6]
