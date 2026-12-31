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
 p=session('ana',320)
 def snap(name):
  p.wait_for_timeout(160)
  assert p.evaluate("document.documentElement.scrollWidth<=innerWidth"),name
  p.screenshot(path=out/(name+'.png'))
 def click(css):p.locator(css).first.click()
 def go(k):p.evaluate('k=>go(k)',k)
 def stored(g,d='free'):return p.evaluate("k=>JSON.parse(localStorage.getItem(k))",f'j791-{g}-{d}')
 def cell(i):p.locator('.board791 button').nth(i).tap()
 snap('portada')
 go('neighbors')
 for zone in ['Nucli urbà','Mas Flassià','Puigventós','Terrafortuna','La Goba','Aiguaviva Park']:
  p.locator('#content select').first.select_option(zone)
  assert p.locator('.trend791 b').count()==3
  assert 'mercado semanal' not in p.locator('#main').inner_text().lower()
  if zone=='Mas Flassià':snap('zona')
 go('restaurants')
 click('.links79 button')
 p.locator('.restform53 input[name=date]').fill('2030-10-10')
 p.locator('.restform53 input[name=time]').fill('20:15')
 assert p.evaluate("document.querySelector('.restform53 input[name=time]').getBoundingClientRect().right<=innerWidth")
 click('.restform53 button[type=submit]')
 assert '20:15' in p.locator('.reserveout53 textarea').input_value()
 go('daily')
 snap('juegos')
 for g in range(7):
  go('daily')
  click('.tiles791 .game'+str(g))
  s=stored(g)
  snap('juego'+str(g))
  if g<2:
   click(f'.answer791[onclick="play791.move({s["answer"]})"]')
  if g==2:
   i=s['fixed'].index(0)
   cell(i)
   p.locator('.digits791 button').nth(s['solution'][i]).click()
   ctx=p.context;p.close();p=open_tab(ctx);go('daily');click('.game2')
   assert stored(2)['cells'][i]==s['solution'][i]
   for j,v in enumerate(s['fixed']):
    if not v and j!=i:
     cell(j);p.locator('.digits791 button').nth(s['solution'][j]).click()
   assert stored(2)['win']
   for size in ['1','2']:
    p.locator('#play791 select').last.select_option(size)
    box=p.locator('.board791 button').first.bounding_box()
    assert abs(box['width']-box['height'])<1.5,box
    snap('sudoku'+size)
   continue
  if g==3:
   for path in s['paths']:cell(path[0]);cell(path[-1])
  if g==4:
   for j in range(len(s['cells'])//2):
    a=[i for i,v in enumerate(s['cells']) if v==j]
    cell(a[0]);cell(a[1])
  if g==5:
   a=s['cells']
   for i in range(len(a)):
    if i!=a[i]:
     k=a.index(i);cell(i);cell(k);a[i],a[k]=a[k],a[i]
  if g==6:
   p.locator('input[name=guess]').fill(s['word']);click('#play791 form button')
  assert stored(g)['win'],g
  click('#back');p.locator('.tiles791').wait_for()
 p.evaluate("()=>{prefs.theme='dark';prefs.font='21';save()}")
 go('daily');snap('juegos-oscuro')
 click('.challenge791 button');p.locator('#play791 h2').wait_for()
 go('home')
 click('button.club79');click('#veins83 [data-act=login]')
 p.locator('#space79 input[name=alias]').wait_for()
 assert p.locator('#space79 select').input_value()=='La Goba'
 snap('perfil')
 p.locator('#space79 input[name=alias]').fill('Ana')
 click('#space79 form button')
 p.locator('#space79 .edit87').wait_for()
 ctx=p.context;p.close();p=open_tab(ctx)
 def api(page,data=None):return page.evaluate('d=>request79(d)',data)
 assert api(p)['me']['alias']=='Ana'
 api(p,dict(action='profile',alias='Anna',zone='La Goba',alerts=True))
 q=session('moderator2',390)
 api(q,dict(action='profile',alias='Mod',alerts=True))
 api(q,dict(action='activate',code='only-for-local-tests'))
 api(p,dict(action='create',title='Test',body='Hola',kind='neighbor'))
 root=api(q)['posts'][0]['id']
 api(q,dict(action='approve',id=root))
 api(q,dict(action='create',parent=root,body='Resposta'))
 assert api(p)['posts'][0]['body']=='Resposta'
 assert len(api(p)['notices'])>0
 api(p,dict(action='report',id=api(p)['posts'][0]['id']))
 assert api(q)['review'][0]['flags']==1

 go('daily');click('.tools791 button:last-child')
 p.locator('#play791 select').wait_for()
 p.evaluate('play791.start(1,true)')
 p.wait_for_selector('.answer791')
 s=p.evaluate("""()=>read63(Object.keys(localStorage).find(k=>k.startsWith('j791-1-day:')&&!k.endsWith(':guest')),null)""")
 click(f'.answer791[onclick="play791.move({s["answer"]})"]')
 q.wait_for_function("async()=> (await request79({action:'board'})).rows.length===1")
 go('daily')
 p.wait_for_function("document.querySelector('.progress101')?.textContent.includes('1/9')")
 snap('rondas')
 p.locator('.tiles791').screenshot(path=out/'partidas.png')
 click('.tools791 button:last-child')
 p.wait_for_selector('.mine101')
 assert p.inner_text('.period80 .primary')=='Hoy'
 assert '100 pts' in p.inner_text('.mine101')
 snap('clasificacion')
 for period in ['Semana','Mes','Récords','Hoy']:
  p.locator('.period80 button',has_text=period).click()
  p.wait_for_selector('.mine101')
  assert p.inner_text('.period80 .primary')==period
 other=session('ana',360)
 assert api(other)['me']['alias']=='Anna'
 assert api(other,dict(action='progress'))['history'][0]['score']==100
 api(other,dict(action='leave'))
 assert not api(q,dict(action='board'))['rows']
 api(other,dict(action='erase'))
 assert not api(p)['me']
 assert not errors,errors
 print(engine,'7 games, touch, zone stats, reservation, two users, sync and erasure OK')
 b.close()
