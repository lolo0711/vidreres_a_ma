"""Run from repo root with Playwright and Chromium. Intercept third-party requests."""
import shutil
import threading
from datetime import datetime, timedelta
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from zoneinfo import ZoneInfo
from urllib.parse import parse_qs, urlsplit
from playwright.sync_api import sync_playwright


class App(SimpleHTTPRequestHandler):
    legacy = True

    def log_message(self, *args):
        pass

    def do_GET(self):
        if self.path == '/sw.js' and self.legacy:
            self.send_response(200)
            self.send_header('Content-Type', 'text/javascript')
            self.end_headers()
            self.wfile.write(b"""self.addEventListener('install', e=>e.waitUntil(caches.open('vidreres-v072')))""")
        else:
            super().do_GET()


server = ThreadingHTTPServer(('127.0.0.1', 0), App)
threading.Thread(target=server.serve_forever, daemon=True).start()
url = f'http://127.0.0.1:{server.server_port}/'
now = datetime.now(ZoneInfo('Europe/Madrid')).replace(hour=0, minute=0)
days = [str((now+timedelta(days=i)).date()) for i in range(7)]
hours = [(now+timedelta(hours=i)).strftime('%Y-%m-%dT%H:%M') for i in range(168)]
fixture = dict(
    current=dict(temperature_2m=8, apparent_temperature=6, weather_code=1,
                 relative_humidity_2m=80, wind_speed_10m=9, time=hours[12]),
    daily=dict(time=days, sunrise=[d+'T08:00' for d in days], sunset=[d+'T17:00' for d in days],
               temperature_2m_min=[2]*7, temperature_2m_max=[14]*7,
               precipitation_probability_max=[10]*7, weather_code=[1]*7),
    hourly=dict(time=hours, temperature_2m=[10]*168, precipitation_probability=[5]*168))


def route(r):
    if r.request.url.startswith('https://api.open-meteo.com/v1/forecast?'):
        r.fulfill(json=fixture, headers={'access-control-allow-origin': '*'})
    elif 'archive-api.open-meteo.com' in r.request.url:
        params = parse_qs(urlsplit(r.request.url).query)
        start, end = [datetime.fromisoformat(params[k][0]) for k in ('start_date', 'end_date')]
        n = (end-start).days+1
        series = dict(time=[str((start+timedelta(days=i)).date()) for i in range(n)],
                      temperature_2m_max=[16]*n, temperature_2m_min=[7]*n, precipitation_sum=[1]*n)
        r.fulfill(json={'daily': series}, headers={'access-control-allow-origin': '*'})
    elif r.request.url.startswith(url):
        r.continue_()
    else:
        r.abort()


with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=shutil.which('chromium'))
    context = browser.new_context(viewport={'width': 360, 'height': 800}, color_scheme='dark')
    page = context.new_page()
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.route('**/*', route)
    page.goto(url)
    page.wait_for_function('!!municipal && !!meteo')
    page.evaluate('navigator.serviceWorker.ready.then(()=>true)')
    assert 'vidreres-v072' in page.evaluate('caches.keys()')
    App.legacy = False
    page.evaluate('navigator.serviceWorker.ready.then(r=>r.update()).then(()=>true)')
    page.wait_for_function("caches.keys().then(a=>a.includes('vidreres-v078')&&!a.includes('vidreres-v072'))")
    assert page.evaluate('validJobData65(jobsData65)&&valid63(data63)')
    assert page.evaluate("""() => {
        const team=all63().find(x=>x.id==='juvenil-f')
        const id=token63(team)
        fav63(id)
        return teamFav63.has(team.key)
    }""")
    for lang, theme, width in [('ca', 'dark', 360), ('es', 'light', 320), ('oc', 'dark', 390)]:
        page.set_viewport_size(dict(width=width, height=800))
        page.evaluate("opts=>Object.assign(prefs,opts)", dict(lang=lang, theme=theme, zone='La Goba'))
        for key in ['home', 'weather', 'news', 'agenda', 'health', 'waste', 'jobs', 'sports',
                    'restaurants', 'shops', 'neighbors', 'settings']:
            page.evaluate('k=>go(k)', key)
            page.wait_for_timeout(80)
            assert page.evaluate('document.body.scrollWidth') <= width, (key, width)
            assert page.evaluate("document.body.classList.contains('dark')") == (theme == 'dark')
            if key == 'weather':
                assert page.locator('.hours78>div').count() == 24
                assert page.locator('.forecast>div').count() == 7
                page.evaluate('loadHistory15()')
                assert page.locator('#hist15 svg').count() == 2
            if key == 'neighbors':
                assert '615' in page.locator('main').inner_text()
    page.evaluate("()=>{prefs.lang='es';save()}")
    page.unroute_all()
    context.set_offline(True)
    page.reload()
    page.wait_for_function('!!municipal && !!meteo')
    assert page.evaluate("prefs.lang==='es'&&teamFav63.size===1")
    assert page.evaluate("""()=>{
        shifts78=()=>({[localDate()]:[2]})
        clock78=()=> '09:00'
        if(active78()!==2)return false
        clock78=()=> '21:00'
        return active78()===undefined
    }""")
    page.evaluate("go('weather')")
    page.evaluate('loadHistory15()')
    assert 'Copia local' in page.locator('#hist15').inner_text()
    assert not errors, errors
    browser.close()
server.shutdown()
print("Mobile, preferences, favorites, guards and offline update OK")
