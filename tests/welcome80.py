from playwright.sync_api import sync_playwright
from pathlib import Path
import os,shutil
URL='http://127.0.0.1:18779/'
out=Path(os.environ.get('CAPTURES','/tmp'))
with sync_playwright() as pw:
 engine=os.getenv('ENGINE','chromium')
 b=getattr(pw,engine).launch(**({'executable_path':shutil.which("chromium")} if engine=="chromium" and shutil.which("chromium") and not os.getenv("CI") else {}))
 errors=[]
 for w,h,theme in [(390,820,'light'),(320,568,'dark')]:
  c=b.new_context(viewport=dict(width=w,height=h),color_scheme=theme,has_touch=True,is_mobile=True,service_workers='block')
  p=c.new_page()
  p.set_default_timeout(5000)
  p.on('pageerror',lambda e:errors.append(str(e)))
  p.route('**/*',lambda r:r.continue_() if r.request.url.startswith(URL) else r.abort())
  p.goto(URL,wait_until='domcontentloaded')
  p.wait_for_selector('#welcome80[open]')
  assert 'demo' in p.inner_text('.welcomeNote')
  p.select_option('#welcome80 select','es')
  assert p.evaluate("document.querySelector('.welcomePage').scrollHeight<=document.querySelector('.welcomePage').clientHeight")
  p.screenshot(path=out/f'guia-{theme}.png')
  if w==320:
   p.click('[data-w=skip]')
  else:
   if engine=='chromium':
    cd=c.new_cdp_session(p)
    for k,x in [('touchStart',280),('touchMove',110),('touchEnd',0)]:
     cd.send('Input.dispatchTouchEvent',dict(type=k,touchPoints=[dict(x=x,y=350)] if x else []))
   else:p.click('[data-w=next]')
   p.get_by_text('Participa con Google',exact=True).wait_for()
   p.click('[data-w=prev]')
   for title in ['Participa con Google','Tu perfil','Avisos vecinales','La campana','Comercio local','Bolsa de trabajo','Deportes locales','Juegos y clasificaciones','Buscando al Ranxer','Descubre Vidreres']:
    p.click('[data-w=next]')
    assert p.inner_text('#welcomeTitle80')==title
   p.wait_for_timeout(250)
   p.screenshot(path=out/'guia-juegos.png')
   p.click('[data-w=next]')
  p.wait_for_selector('#welcome80',state='detached')
  p.goto(URL+'?again=1',wait_until='domcontentloaded')
  assert not p.locator('#welcome80').count()
  assert p.evaluate("prefs.lang==='es'")
  p.evaluate("()=>{prefs.font=25;go('settings')}")
  p.click('[onclick*="help891"]')
  p.click('button[onclick="welcome80()"]')
  p.select_option('#welcome80 select','oc')
  assert p.evaluate("document.querySelector('#welcome80').scrollWidth<=document.querySelector('#welcome80').clientWidth")
  p.keyboard.press('Escape')
  p.wait_for_selector('#welcome80',state='detached')
  c.close()
 assert not errors,errors
 print('Welcome, mobile, skip, completion, replay, languages and storage OK')
