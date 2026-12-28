"""Run against the static development server. Never contact external services."""
from pathlib import Path
import os, shutil
from playwright.sync_api import sync_playwright

base='http://127.0.0.1:18779/'
out=Path(os.environ.get('CAPTURES','/tmp'))
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=shutil.which('chromium'))
 for width,theme in [(390,'light'),(320,'dark')]:
  p=b.new_page(viewport=dict(width=width,height=820),color_scheme=theme,service_workers='block',is_mobile=True)
  p.set_default_timeout(6000)
  errors=[]
  p.on('pageerror',lambda e:errors.append(str(e)))
  p.route('**/*',lambda r:r.continue_() if r.request.url.startswith(base) else r.abort())
  p.goto(base)
  p.click('[data-w=skip]')
  for k in ['transport','settings','market','sports','library','routes','history']:
   p.evaluate('k=>go(k)',k)
   if k=='transport':
    p.wait_for_selector('#busdate')
    p.click('.busdays button:nth-child(2)')
    assert p.evaluate("busdate.value===dateOffset(1)")
    p.click('.busdays button:first-child')
   if k=='market':
    p.fill('.stalls88 input','formatges')
    assert p.locator('.stalls88 li:visible').count()==1
   if k=='settings':
    p.click('[onclick*=help891]')
    assert not p.locator('#install89 button').count()
   if k=='sports':assert 'sense revisió' not in p.inner_text('main')
   if k=='history':p.click('#rural87>button')
   if k in ['settings','market','history']:
    p.locator(dict(settings='#install89',market='.stalls88',history='#q87')[k]).evaluate("e=>{e.scrollIntoView();window.scrollBy(0,-155)}")
   assert p.evaluate("document.documentElement.scrollWidth<=innerWidth"),(k,width)
   p.wait_for_timeout(450)
   p.screenshot(path=out/f'{k}-{theme}.png')
  p.evaluate("""()=>{prefs.simple=true;save();go('home');go('transport')}""")
  p.wait_for_selector('#busdate')
  assert p.evaluate("""()=>{
   const trips=[{dates:['2026-12-24'],line:['X','Test'],calls:[['A',false,'22:20:00','',true,true],['B',true,'24:10:00','',true,true],['C',false,'24:50:00','',true,true]]}]
   return departures89(trips,'2026-12-25','B',false)[0].minutes===10 &&
   !departures89(trips,'2026-12-24','B',true).length &&
   departures89(trips,'2026-12-25','B',true)[0].minutes===10 && departures89(trips,'2026-12-25','B',true)[0].destination==='A' &&
   !departures89(trips,'2026-12-26','B',false).length
  }""")
  assert not errors,errors
  p.close()
 b.close()
