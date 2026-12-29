"""Local beta poll and dashboard smoke test. Run with isolated test Worker."""
from playwright.sync_api import sync_playwright
import shutil
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=shutil.which("chromium"))
 base='http://127.0.0.1:18779/'
 for w in [390,320]:
  p=b.new_page(viewport=dict(width=w,height=870),is_mobile=True,has_touch=True,service_workers='block')
  p.set_default_timeout(4500)
  errors=[];sent=[]
  p.on('pageerror',lambda e:errors.append(str(e)))
  p.route('**/*',lambda r:r.continue_() if r.request.url.startswith(base) else r.abort())
  def vote(r):
   sent.append(r.request.post_data_json)
   r.fulfill(json={'ok':True})
  p.route('**/api/beta84',vote)
  p.goto(base,wait_until='domcontentloaded')
  p.click('[data-w=skip]')
  assert not p.locator('.poll84').count()
  p.evaluate("prefs.lang='es';save63('opens84',3);save()")
  p.evaluate("prompt85()")
  p.click('.later85')
  p.wait_for_function("read63('later85',0)>Date.now()")
  p.evaluate("prompt85()")
  assert not p.locator('#poll85').count()
  p.evaluate("save63('later85',0);prompt85()")
  if w==320:p.click('.skip84')
  else:
   p.fill('.poll84 textarea','Mejorar los menús')
   for k,n in zip(['menus','features','quality','usefulness'],[3,4,2,5]):
    p.click(f'.poll84 input[name={k}][value="{n}"]')
   p.screenshot(path='/tmp/encuesta85.png')
   p.click('.poll84 .primary')
   p.wait_for_function("read63('done84',false)")
  p.reload(wait_until='domcontentloaded')
  assert not p.locator('.poll84').count()
  assert (w==320 and not sent) or (w==390 and sent[0]['stars']==[3,4,2,5] and sent[0]['feedback']=='Mejorar los menús')
  if w==390:
   p.evaluate("""async()=>{await request79({action:'profile',alias:'Prueba',zone:'La Goba'});await request79({action:'activate',code:'only-for-local-tests'})}""")
  p.evaluate("go('shops')")
  print('Directorio',p.locator('#shopresults article').count())
  p.fill('#shopq','mecánico Vila')
  assert p.locator('#shopresults a[href="tel:+34972850462"]').count()==1
  p.screenshot(path=f'/tmp/vila85-{w}.png')
  p.evaluate("go('discover')")
  p.wait_for_timeout(300)
  p.screenshot(path=f'/tmp/menu85-{w}.png')
  assert p.evaluate("document.documentElement.scrollWidth<=innerWidth")
  for zone in ['La Goba','Puigventós','Terrafortuna','Aiguaviva Park']:
   p.evaluate("z=>{viewedZone13=z;go('neighbors')}",zone)
   p.wait_for_function("document.querySelector('.aerial85 img')?.naturalWidth===960")
   if zone=='La Goba':p.screenshot(path=f'/tmp/goba85-{w}.png')
  p.evaluate("avatar82(null,'Prueba');go('settings')")
  p.click('.item891[onclick*=privacy891]')
  assert not p.locator('[onchange*="toggleStats84"]').is_checked()
  p.evaluate("document.querySelector('[onchange*=toggleStats84]').click();go('weather')")
  p.wait_for_timeout(200)
  p.evaluate("go('home')")
  p.wait_for_function("async()=> (await request79({action:'stats84'})).usage.some(x=>x.section==='weather')")
  p.evaluate("tab79='admin';open79()")
  p.click('[data-act=stats84]')
  p.wait_for_selector('.metrics84')
  p.click('[data-period="30"]')
  p.wait_for_selector('[data-period="30"][aria-pressed=true]')
  assert p.evaluate("panel79.scrollWidth<=panel79.clientWidth")
  p.screenshot(path=f'/tmp/admin84-{w}.png')
  p.evaluate("""()=>{const real=request79;request79=async data=>{
    const report=await real(data)
    if(data?.action==='stats84')report.votes={n:12,menus:3.2,menusLow:4,features:4.1,featuresLow:1,quality:2.8,qualityLow:6,usefulness:4.7,usefulnessLow:0}
    return report
  }}""")
  p.click('[data-period="7"]')
  p.wait_for_selector('.dash84 .bar84')
  p.locator('.dash84 h3').nth(1).evaluate("el=>panel79.scrollTop=el.offsetTop-80")
  p.screenshot(path=f'/tmp/example84-{w}.png')
  assert not errors,errors
  p.close()
