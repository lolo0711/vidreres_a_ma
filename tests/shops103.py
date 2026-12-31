"""Integration with the isolated in-memory test Worker, never with production."""
from playwright.sync_api import sync_playwright
from pathlib import Path
import os,shutil
URL='http://127.0.0.1:18779/'
out=Path(os.environ.get('CAPTURES','/tmp'))
errors=[]
with sync_playwright() as pw:
 engine=os.getenv('ENGINE','chromium')
 b=getattr(pw,engine).launch(**({'executable_path':shutil.which("chromium")} if engine=="chromium" and shutil.which("chromium") and not os.getenv("CI") else {}))
 def session(name,width=360):
  ctx=b.new_context(viewport=dict(width=width,height=820),timezone_id='Europe/Madrid',has_touch=True,is_mobile=True,service_workers='block')
  ctx.add_cookies([dict(name='test',value=name,url=URL)])
  return open_tab(ctx)
 def open_tab(ctx):
  p=ctx.new_page()
  p.set_default_timeout(6000)
  p.on('pageerror',lambda e:errors.append(str(e)))
  p.route("**/*",lambda r:r.continue_() if r.request.url.startswith(URL) else r.abort())
  p.goto(URL,wait_until='domcontentloaded',timeout=20000)
  if p.locator('#welcome80[open]').count(): p.click('#welcome80 [data-w=skip]')
  p.evaluate("()=>{prefs.lang='es';prefs.zone='La Goba';save()}")
  return p
 a=session('admin103',390)
 p=session('vendor103',320)
 for user,name in [(a,'Admin'),(p,'Test')]:
  user.evaluate("alias=>request79({action:'profile',alias,alerts:true})",name)
 a.evaluate("request79({action:'activate',code:'only-for-local-tests'})")
 p.evaluate("go('shops')")
 def search(page,title,count=1):
  page.fill('#shopq',title)
  assert page.locator('#shopresults article').count()==count,page.inner_text('#shopresults')[:150]
 for name,phone in [('Finques Niu','972167238'),('Enric Ros','972850187')]:
  search(p,name)
  assert p.locator('a[href="tel:+34'+phone+'"]').count()==1
  p.screenshot(path=out/(name.replace(' ','-')+'.png'))
 p.evaluate("tab79='shop';open79()")
 p.click('.composer80 summary')
 p.fill('.composer80 [name=title]','Botiga de prova')
 p.select_option('.composer80 [name=category]','repair')
 p.fill('.composer80 [name=body]','Carrer de prova · 972 000 000')
 p.click('.composer80 .primary')
 p.get_by_text('En revisión',exact=False).first.wait_for()
 p.click('#space79 [data-act=close]')
 a.evaluate("go('shops');refreshShops103()")
 search(a,'Botiga de prova',0)
 a.evaluate("tab79='admin';open79()")
 a.click('#space79 [data-act=approve]')
 a.wait_for_selector('#space79 [data-act=approve]',state='detached')
 a.click('#space79 [data-act=close]')
 search(a,'Botiga de prova')
 p.evaluate("go('home');go('shops')")
 p.wait_for_function("shopNames781.includes('Botiga de prova')")
 p.select_option('#shopcat','repair')
 search(p,'Botiga de prova')
 p.click('.star781')
 p.select_option('#shopcat','fav')
 search(p,'Botiga de prova')
 a.evaluate("tab79='admin';open79()")
 form=a.locator('form[data-act=editShop103]')
 form.evaluate("el=>{for(let p=el.parentElement;p;p=p.parentElement)if(p.tagName==='DETAILS')p.open=true}")
 form.locator('textarea').fill('Actualitzat')
 form.locator('.primary').click()
 a.wait_for_function("document.querySelector('#shopresults').textContent.includes('Actualitzat')")
 p.evaluate("request79({action:'create',kind:'shop',title:'FINQUES NIU',body:'Prova'})")
 a.evaluate("open79()")
 a.click('#space79 [data-act=approve]')
 a.wait_for_selector('#space79 [data-act=approve]',state='detached')
 p.select_option('#shopcat','all')
 p.evaluate('refreshShops103()')
 search(p,'Finques Niu')
 assert not errors,errors
 print('Public shops, approval, search, categories, favourites, edit and deduplication OK')
 b.close()
