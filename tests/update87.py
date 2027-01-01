"""Test same-origin update check against the built Worker assets without production access."""
import shutil, threading
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from playwright.sync_api import sync_playwright

class Assets(SimpleHTTPRequestHandler):
    def __init__(self,*args,**kwargs):
        super().__init__(*args,directory='public81',**kwargs)
    def log_message(self,*args): pass

with ThreadingHTTPServer(('127.0.0.1',0),Assets) as server,sync_playwright() as pw:
    threading.Thread(target=server.serve_forever,daemon=True).start()
    base='http://127.0.0.1:%s/'%server.server_port
    browser=pw.chromium.launch(executable_path=shutil.which('chromium'))
    p=browser.new_page(viewport={'width':360,'height':740},service_workers='block')
    p.set_default_timeout(15000)
    p.set_default_navigation_timeout(30000)
    p.route('**/*',lambda r:r.continue_() if r.request.url.startswith(base) else r.abort())
    p.add_init_script("""document.addEventListener('DOMContentLoaded',()=>{
        const el=document.querySelector('#launch79')
        window.splash=[el.innerText,el.querySelector('img').width]
    })""")
    p.goto(base)
    assert '1.0.4' in p.evaluate('splash[0]') and p.evaluate('splash[1]')==88
    p.click('[data-w=skip]')
    p.evaluate("prefs.lang='es';go('settings')")
    for v,expected in [('1.0.4','Versión actual'),('1.0.5','Actualizar ahora'),('0.86','aún publica'),('invalid','No se ha podido')]:
        p.wait_for_function('!checking')
        p.route('**/version.json?*',lambda r:r.fulfill(json={'version':v}))
        p.click('[onclick="checkUpdate()"]')
        p.wait_for_function('!checking')
        assert expected in p.inner_text('#updateStatus'),p.inner_text('#updateStatus')
    p.clock.set_fixed_time('2027-01-01T01:51:00Z')
    for lang,greeting in [('es','Feliz año'),('ca','Bon any'),('oc','Bon an nau')]:
        p.evaluate("lang=>{prefs.lang=lang;go('home')}",lang)
        assert p.inner_text('.winter83 strong')==greeting
    browser.close()
    server.shutdown()
print('Splash and manual update checks OK')
