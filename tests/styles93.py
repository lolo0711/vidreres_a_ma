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
    for mode in ('light','dark'):
        p.evaluate("m=>{prefs.theme=m;go('home')}",mode)
        p.evaluate("configure90()")
        p.locator('[data-add=agenda]').click()
        p.locator('[data-add=bus]').click()
        p.locator('[data-move="3"]').press('ArrowUp')
        assert p.evaluate("draft90[2].key==='bus'")
        p.locator('#configure90').evaluate("e=>e.scrollIntoView({block:'start'})")
        p.wait_for_timeout(500)
        p.screenshot(path=out/f'editor-{mode}.png')
        p.click('[data-remove="1"]')
        assert p.locator('.choice93').count()==3
        p.evaluate("historyTab50='figures';go('history')")
        assert not p.locator('#content figure').count()
        p.evaluate("window.scrollTo(0,document.documentElement.scrollHeight)")
        p.wait_for_timeout(350)
        p.screenshot(path=out/f'xifres-{mode}.png')
        p.evaluate("go('routes')")
        for width in [320,360,393]:
            p.set_viewport_size(dict(width=width,height=852))
            assert p.evaluate("new Set([...document.querySelectorAll('#routefilter button')].map(b=>b.getBoundingClientRect().top)).size===1")
            assert p.locator('[data-route891=fav]').bounding_box()['x']<width-30
        p.wait_for_timeout(450)
        p.screenshot(path=out/f'routes-{mode}.png')
        p.evaluate("go('mobility')")
        p.wait_for_function("!document.querySelector('#mob-bus').textContent.includes('Consultant')")
        assert p.locator('.nav94 button').count()==4
        p.screenshot(path=out/f'mobility-{mode}.png')
        p.evaluate("go('phones')")
        p.locator('#phonelist [data-tel]').first.click()
        p.click('#phoneTabs93 button:last-child')
        assert p.locator('#phonelist [aria-pressed=false]').count()==0
        p.click('#phoneTabs93 button:first-child')
        p.evaluate("go('news')")
        p.locator('.chips93 button').nth(1).click()
        assert p.locator('#news93 details:visible summary:not([data-news=book])').count()==0
        p.evaluate("go('waste')")
        p.locator('#guide93').evaluate("e=>e.scrollIntoView({block:'start'})")
        p.wait_for_timeout(500)
        p.screenshot(path=out/f'guia-{mode}.png')
        p.fill('#guide93 input','envasos')
        assert p.locator('#guide93 details:visible').count()==1
        p.evaluate("go('community')")
        icons=p.locator('.community95 button.tile69 svg.icon69 path')
        icons.last.wait_for(state="visible")
        assert icons.count()==6 and icons.evaluate_all("nodes=>nodes.every(x=>getComputedStyle(x).stroke!=='none' && x.getBoundingClientRect().width>0)")
        p.click('.feedHead93 button:first-child')
        p.fill('#searchFeed93','zzzzzz')
        assert p.locator('#social90 > article:visible').count()==0
        p.click('.feedHead93 button:first-child')
        for k in ['jobs','youth','carpool','charging','privacy891','theme891','account891','schools','phones','festes','help891','senior','community','sports']:
            p.evaluate('k=>go(k)',k)
            p.wait_for_timeout(160)
            assert p.evaluate('document.documentElement.scrollWidth<=innerWidth'),k
            p.screenshot(path=out/f'{k}-{mode}.png')
        p.evaluate('inbox80()')
        p.screenshot(path=out/f'notificacions-{mode}.png')
        p.evaluate('alerts80.close()')
    assert not errors,errors
    print('Interactions OK')
