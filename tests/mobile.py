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
            self.wfile.write(b"""self.addEventListener('install', e=>e.waitUntil(Promise.all(['vidreres-v078','vidreres-v091-r2','vidreres-v089-consolidada-1','control'].map(k=>caches.open(k)))))""")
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
                 relative_humidity_2m=80, wind_speed_10m=9, wind_gusts_10m=16, time=hours[12]),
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
        import math
        means=[15-9*math.cos(2*math.pi*i/365)+math.sin(i/120) for i in range(n)]
        series = dict(time=[str((start+timedelta(days=i)).date()) for i in range(n)],
                      temperature_2m_max=[v+6 for v in means], temperature_2m_min=[v-6 for v in means],
                      temperature_2m_mean=means, precipitation_sum=[(i//31)%5/2 for i in range(n)])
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
    if page.locator('#welcome80[open]').count(): page.click('#welcome80 [data-w=skip]')
    page.wait_for_function('!!municipal && !!meteo')
    page.evaluate('navigator.serviceWorker.ready.then(()=>true)')
    assert 'vidreres-v078' in page.evaluate('caches.keys()')
    page.evaluate("save63('cards90',[{key:'waste'},{key:'guard'}])")
    App.legacy = False
    page.evaluate('navigator.serviceWorker.ready.then(r=>r.update()).then(()=>true)')
    page.wait_for_function("caches.keys().then(a=>a.includes('vidreres-v101-beta-1')&&!a.includes('vidreres-v089-consolidada-1')&&!a.includes('vidreres-v078')&&!a.includes('vidreres-v091-r2')&&a.includes('control'))")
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
        for key in page.evaluate("['home','discover','more','settings','quicksettings','community',...sections.map(x=>x[0])]"):
            page.evaluate('k=>go(k)', key)
            page.wait_for_timeout(80)
            assert page.evaluate('document.documentElement.scrollWidth') <= width, (key, width)
            assert page.evaluate('window.scrollY===0'), key
            assert page.locator('main').inner_text().strip(), key
            assert page.evaluate("document.body.classList.contains('dark')") == (theme == 'dark')
            if key == 'community':
                assert page.locator('#veins83').is_visible()
                assert not page.locator('#space79').is_visible()
            if key == 'weather':
                assert page.locator('.hours78>div').count() == 24
                assert page.locator('.forecast>div').count() == 7
                page.evaluate('loadHistory15()')
                assert page.locator('#hist15 svg').count() == 2
                for period in (5,10,20,1):
                    page.click(f'[data-years="{period}"]')
                    count=12 if period==1 else period
                    page.wait_for_function(f"document.querySelectorAll('#hist15 .hit101').length=={count*2}")
                    page.locator('#hist15 .hit101').first.click()
                    assert page.locator('#hist15 output').first.inner_text()==page.locator('.hit101').first.get_attribute('aria-label')
            if key == 'neighbors':
                assert '615' in page.locator('main').inner_text()
    page.set_default_timeout(5000)
    page.evaluate("()=>{prefs.lang='es';prefs.font='21';go('home')}")
    page.locator('.picker781 select').select_option('Mas Flassià')
    assert page.evaluate("JSON.parse(localStorage.vidPrefs).zone==='Mas Flassià'")
    assert page.evaluate("wasteDay('2026-12-24')==='Sin servicio' && wasteDay('2027-01-06').includes('papel')")
    assert page.evaluate("!eventDay781({date:'2026-12-27',end:'2027-01-04',url:'https://vidreres.cat/agenda/piv-parc-infantil-de-nadal/'},'2027-01-01')")
    page.evaluate("()=>{prefs.simple=true;save()}")
    assert page.locator('a[href="tel:112"]').first.is_visible()
    page.locator('.simple781 button').click()
    assert not page.evaluate('prefs.simple')
    page.evaluate("go('shops')")
    page.locator('#shopq').fill("Milent")
    page.locator('.star781').click()
    page.locator('#shopcat').select_option('fav')
    assert page.locator('.shopcard53').count()==1
    page.evaluate("go('jobs')")
    page.wait_for_function('!J65.loading')
    page.evaluate("jobChoose65('contract','permanent')")
    assert page.evaluate("jobsRows65().every(x=>x.contract==='permanent')")
    if page.locator('.j66open').count():
        page.locator('.j66open').first.click()
        page.locator('#back').click()
        page.wait_for_function('!J65.detail')
    page.evaluate("go('sports')")
    page.wait_for_function('!ST63.loading')
    page.evaluate("open63(token63(all63().find(x=>x.id==='juvenil-f')))")
    assert page.evaluate("ST63.detail!==null")
    page.evaluate("change63('mode','standings')")
    assert page.evaluate("document.documentElement.scrollWidth===innerWidth")
    page.locator('#back').click()
    page.wait_for_function('!ST63.detail')
    page.evaluate("go('charging')")
    page.wait_for_function('!evBusy781')
    assert page.evaluate("""() => {
        const sample={status:'AVAILABLE',checkedAt:new Date().toISOString()}
        return state781(sample)[0]==='free' && state781({...sample,status:'CHARGING'})[0]==='busy'
         && state781({...sample,checkedAt:new Date(Date.now()-1210000).toISOString()})[0]==='unknown'
         && state781({operational_status:true})[0]==='unknown'
    }""")
    page.locator('#mapDetails781 summary').click()
    page.wait_for_function('document.querySelectorAll("#evMap781 button").length===stations781.length')
    page.evaluate("go('routes')")
    page.click('[data-route891=bike]')
    assert page.locator('#routeitems').inner_text().strip()
    page.evaluate("go('history')")
    page.click('#rural87>button')
    page.locator('main img').first.scroll_into_view_if_needed()
    page.wait_for_function("document.querySelector('main img')?.naturalWidth>0")
    assert page.evaluate("VERSION==='1.0.1' && !document.getElementById('releaseNotice')")
    page.evaluate("()=>{prefs.lang='es';save()}")
    page.unroute_all()
    context.set_offline(True)
    page.reload()
    assert page.evaluate("cards90().map(x=>x.key).join(',')==='waste,guard'")
    page.wait_for_function('!!municipal && !!meteo')
    assert page.evaluate("prefs.lang==='es'&&teamFav63.size===1")
    assert page.evaluate("""()=>{
        // Isolate the municipal fallback from today’s official college roster.
        municipal={...municipal,daily91:null,previous91:null}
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
