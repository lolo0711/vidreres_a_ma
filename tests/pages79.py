"""Simulate Pages and the authenticated Worker with isolated local fixtures."""
from playwright.sync_api import sync_playwright
from pathlib import Path
import shutil
public='https://lolo0711.github.io/vidreres_a_ma/'
private='https://vidreres-pilot.lolo-claro.workers.dev/'
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=shutil.which("chromium"))
 p=b.new_page(viewport=dict(width=320,height=720),service_workers='block')
 p.set_default_timeout(5000)
 errors=[]
 p.on('pageerror',lambda e: errors.append(str(e)))
 def serve(r):
  url=r.request.url
  if url==private+'api/community':return r.fulfill(json={'me':None})
  for base in [public,private]:
   if url.startswith(base):
    path=url[len(base):].split('?')[0] or 'index.html'
    if Path(path).is_file():return r.fulfill(path=path)
  r.abort()
 p.route('**/*',serve)
 p.goto(public+'?secret=ignored')
 p.wait_for_url(private)
 p.goto(public+'?local=1')
 if p.locator('#welcome80[open]').count(): p.click('#welcome80 [data-w=skip]')
 p.evaluate("()=>{prefs.lang='es';save()}")
 p.locator('button.club79').first.click()
 p.click('#veins83 [data-act=login]')
 p.locator('[data-act=local]').click()
 assert p.evaluate("page==='drafts83'")
 p.evaluate("go('home')")
 p.locator('button.club79').first.click()
 p.click('#veins83 [data-act=login]')
 p.locator('#space79 a').click()
 p.locator('#space79 input[name=alias]').wait_for()
 assert p.url==private+'?espai=1'
 p.locator('#space79 [data-act=close]').click()
 p.wait_for_url(public+'?local=1')
 assert p.evaluate("prefs.lang==='es'")
 assert not errors,errors
 print('Pages, local board, authenticated site navigation and return OK')
 b.close()
