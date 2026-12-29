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
    browser=pw.chromium.launch(executable_path=shutil.which('chromium'))
    for width in (320,390):
        p=browser.new_page(viewport=dict(width=width,height=820),is_mobile=True,service_workers='block')
        errors=[]
        p.on('pageerror',lambda e:errors.append(str(e)))
        p.set_default_timeout(10000)
        p.route('**/*',lambda r:r.continue_() if r.request.url.startswith(url) else r.abort())
        # The live municipal feed rotates at midnight. Replay the archived COFGI day.
        daily=json.loads(Path('tests/cofgi-20261228.json').read_text())
        data=dict(json.loads(Path('municipal.json').read_text()),daily91=daily,guardsChecked=daily['date'],guardsUpdated=daily['date'],previous91=None)
        data['guards']['2026-12-27']=[3]
        p.route('**/municipal.json*',lambda r:r.fulfill(json=data))
        p.goto(url)
        p.click('[data-w=skip]')
        p.evaluate("prefs.lang='es';prefs.theme='dark';go('transport')")
        p.wait_for_selector('#busdate')
        p.clock.set_fixed_time('2026-12-28T05:00:00Z')
        p.fill('#busdate','2026-12-28')
        board=p.inner_text('.busboard')
        assert all(x in board for x in ('Olot','10:33','19:33','08:20','15:35')),board
        assert p.evaluate("document.documentElement.scrollWidth<=innerWidth")
        p.fill('#busdate','2027-01-01')
        p.select_option('#stop89','Vidreres - Mercadona (direcció Sils)')
        assert '10:33' not in p.inner_text('.busboard')
        assert '19:33' in p.inner_text('.busboard')
        p.evaluate("loadMunicipal()")
        p.clock.set_fixed_time('2026-12-28T07:00:00Z')
        assert p.evaluate("guard781(true).includes('972875009')&&active78()===undefined")
        p.clock.set_fixed_time('2026-12-28T14:00:00Z')
        assert p.evaluate("guard781(true).includes('972875009')&&active78()===3")
        p.clock.set_fixed_time('2026-12-28T21:00:00Z')
        assert p.evaluate("guard781(true).includes('972840082')&&active78()===undefined")
        p.clock.set_fixed_time('2026-12-27T08:00:00Z')
        assert p.evaluate('active78()===3 && guard781().includes("Vilardell")')
        p.clock.set_fixed_time('2026-12-27T20:00:00Z')
        assert p.evaluate('active78()===undefined && guard781().includes("finalizado")')
        assert p.evaluate('guardNetworkError=true;guard781().includes("Falló")')
        assert p.evaluate("""[1199999,1200000,-1].map(age=>state781({checkedAt:new Date(Date.now()-age).toISOString(),status:'AVAILABLE'})[0])""")==['free','unknown','unknown']
        assert not errors,errors
        print(width,'OK')
        p.close()
    browser.close()
    server.shutdown()
