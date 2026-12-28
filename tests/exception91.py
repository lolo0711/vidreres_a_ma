"""Reproduce the calendar navigation bug without making external requests."""
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
import threading,shutil,os
from playwright.sync_api import sync_playwright
class Handler(SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
with ThreadingHTTPServer(('127.0.0.1',0),Handler) as server,sync_playwright() as pw:
    threading.Thread(target=server.serve_forever,daemon=True).start()
    url=f'http://127.0.0.1:{server.server_port}/'
    b=pw.chromium.launch(executable_path=shutil.which('chromium'))
    p=b.new_page(viewport=dict(width=390,height=890),is_mobile=True,service_workers='block')
    p.route('**/*',lambda r:r.continue_() if r.request.url.startswith(url) else r.abort())
    p.goto(url)
    p.click('[data-w=skip]')
    p.evaluate("prefs.zone='La Goba';go('waste');move86(1);move86(-1)")
    print('Office count after two moves',p.locator('#content a[href="tel:622330825"]').count())
    assert p.locator('#content a[href="tel:622330825"]').count()==1
    for z in p.evaluate('zones'):
        p.evaluate("""z=>{prefs.zone=z;render();if(document.querySelector('#cal86')){
        move86(1);move86(-1);year86=true;move86(1);year86=false;move86(-1,true)}}""",z)
        assert p.locator('#exception91').count()==p.locator('#office91').count()==1,z
        assert p.locator('#content a[href="tel:622330825"]').count()==1
        assert p.locator('#office91 a[href^="mailto:"]').count()==1
        assert 'Turronet' not in p.inner_text('#exception91')
        if z=='La Goba' and os.getenv('CAPTURES'):
            p.evaluate("document.querySelector('#exception91').scrollIntoView({block:'center'})")
            p.screenshot(path=os.environ['CAPTURES']+'/aportacio.png')
    print('All zones OK')
    b.close()
