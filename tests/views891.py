"""V10 navigation and persistence against built assets, without external traffic."""
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from functools import partial
import threading,shutil
from playwright.sync_api import sync_playwright

class Quiet(SimpleHTTPRequestHandler):
    def log_message(self,*args): pass

with ThreadingHTTPServer(('127.0.0.1',0),partial(Quiet,directory='public81')) as server, sync_playwright() as pw:
    threading.Thread(target=server.serve_forever,daemon=True).start()
    url=f'http://127.0.0.1:{server.server_port}/'
    browser=pw.chromium.launch(executable_path=shutil.which('chromium'))
    for width in (320,390):
        p=browser.new_page(viewport=dict(width=width,height=820),is_mobile=True,service_workers='block')
        errors=[]
        p.on('pageerror',lambda e:errors.append(str(e)))
        p.set_default_timeout(10000)
        p.route('**/*',lambda r:r.continue_() if r.request.url.startswith(url) else r.abort())
        p.goto(url)
        p.click('[data-w=skip]')
        p.evaluate("go('settings')")
        def check():
            assert not errors,errors
            assert p.evaluate("document.documentElement.scrollWidth<=innerWidth"),p.url
        for key,field,value in [('account','zone','La Goba'),('language','lang','es'),('theme','theme','dark'),('access','font','25')]:
            p.click(f'.item891[onclick*="{key}891"]')
            p.select_option('#'+field,value)
            assert p.evaluate('k=>JSON.parse(localStorage.vidPrefs)[k]',field)==value
            check()
            p.click('#back')
            p.wait_for_selector('.advanced891')
        assert p.evaluate("document.body.classList.contains('dark')")
        p.click('[onclick*=help891]')
        assert p.locator('#install89 details').count()==5
        check()
        p.go_back()
        p.wait_for_selector('.advanced891')
        p.click('[onclick*=privacy891]')
        assert p.locator('[onchange*=toggleStats84]').is_visible()
        check()
        p.evaluate("go('routes')")
        assert p.locator('.route891').count()==10
        p.click('[data-route891=walk]')
        p.locator('.routehead42 button').first.click()
        p.click('[data-route891=fav]')
        assert p.locator('.route891').count()==1
        p.click('.route891 .cta891')
        p.wait_for_selector('main a[href*=laselvaturisme]')
        check()
        p.click('#back')
        p.wait_for_selector('[data-route891=fav][aria-pressed=true]')
        p.evaluate("go('history')")
        p.click('#rural87 button')
        p.click('[data-zone891="Caulès"]')
        assert p.locator('[data-farm87]:visible').count()>0
        check()
        p.evaluate("go('market')")
        p.fill('.stalls88 input','formatges')
        assert p.locator('.stalls88 li:visible').count()==1
        check()
        p.evaluate("go('library')")
        assert p.locator('a[href="tel:972851285"]').is_visible()
        check()
        p.evaluate("go('transport')")
        p.wait_for_selector('#busdate')
        if not p.evaluate('async()=> (await feed89).trips.length'):
            assert not p.locator('.row89').count()
            assert 'Sin horarios verificados' in p.inner_text('.busboard')
        check()
        p.close()
        print(width,'OK')
    browser.close()
    server.shutdown()
