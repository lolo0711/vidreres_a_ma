"""Run from repository root. Pause only the test network to inspect launch."""
exec(open('tests/mobile.py').read().split('with sync_playwright()')[0])
from pathlib import Path
import os
out=Path(os.environ.get('CAPTURES','/tmp'))
App.legacy=False
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=shutil.which("chromium"))
 for theme,width in [('light',360),('dark',320)]:
  p=b.new_page(viewport=dict(width=width,height=780),color_scheme=theme,reduced_motion='reduce')
  p.set_default_timeout(5000)
  errors=[]
  p.on('pageerror',lambda e: errors.append(str(e)))
  held=[]
  def intercept(route):
   if route.request.url.endswith('/directory79.js'):held.append(route)
   elif route.request.url.startswith(url):route.continue_()
   else:route.abort()
  p.route('**/*',intercept)
  p.goto(url,wait_until='commit')
  p.locator('#launch79 strong').wait_for()
  p.wait_for_timeout(150)
  assert p.evaluate("getComputedStyle(document.querySelector('#launch79 i'),'::before').animationName==='none'")
  p.screenshot(path=out/f'inicio-{theme}.png')
  held.pop().continue_()
  p.wait_for_load_state('domcontentloaded')
  if p.locator('#welcome80[open]').count(): p.click('#welcome80 [data-w=skip]')
  p.locator('#launch79').wait_for(state='detached')
  p.evaluate("()=>{prefs.lang='es';go('shops')}")
  cards=p.locator('#shopresults article')
  print(theme,cards.count(),p.locator('#shopresults a[href^="tel:"]').count(),p.locator('#shopresults details').count())
  print(p.locator('#shopresults article:not(:has(a[href^="tel:"])) h3').all_text_contents())
  assert p.locator('#shopresults a[href*="wa.me/"]').count()==2
  assert p.evaluate("document.documentElement.scrollWidth<=innerWidth")
  p.locator('#shopq').fill('notaria')
  assert cards.count()==1 and cards.locator('a[href="tel:+34972875958"]').count()==1
  p.screenshot(path=out/f'notaria-{theme}.png')
  p.locator('#shopq').fill('more')
  assert cards.locator('a[href="https://wa.me/34677438635"]').count()==1
  p.locator('#shopq').fill('gamma')
  cards.locator('summary').click()
  assert '14:30' in cards.inner_text()
  p.screenshot(path=out/f'comercio-{theme}.png')
  p.evaluate("go('restaurants')")
  assert p.locator('#restresults53 article').count()==20
  p.locator('#restq53').fill('casino')
  p.locator('#restresults53 figure img').scroll_into_view_if_needed()
  p.wait_for_function("document.querySelector('#restresults53 figure img').naturalWidth>0")
  p.screenshot(path=out/f'casino-{theme}.png')
  p.locator('#restq53').fill('forasters')
  p.locator('#restresults53 .links79 button').click()
  assert not p.locator('#restresults53 a[href^="tel:"]').count()
  assert not errors,errors
  p.close()
 b.close()
