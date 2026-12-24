"""Use the local Worker with a placeholder Google client. Never submit credentials."""
import shutil
from playwright.sync_api import sync_playwright
base='http://127.0.0.1:18881/'
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=shutil.which("chromium"))
 p=b.new_page(viewport=dict(width=360,height=800),service_workers='block')
 p.set_default_timeout(6000)
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 def route(r):
  if r.request.url.startswith(base):return r.continue_()
  if r.request.url=='https://accounts.google.com/gsi/client':
   return r.fulfill(content_type='application/javascript',body="""window.google={accounts:{id:{initialize(o){window.client=o.client_id},renderButton(el){el.textContent='Mock Google'}}}}""")
  r.abort()
 p.route('**/*',route)
 p.goto(base,wait_until='domcontentloaded')
 p.click('[data-w=skip]')
 p.click('.actions80 button:last-child')
 p.get_by_text('Mock Google').wait_for()
 assert p.evaluate("window.client==='local-test'")
 for w in (320,390,1280,360):
  p.set_viewport_size(dict(width=w,height=760))
  assert p.evaluate("""()=>{const d=document.querySelector("#space79");return d.scrollWidth<=d.clientWidth+1 && d.querySelector(".login81>button").getBoundingClientRect().top-d.querySelector("#signin81").getBoundingClientRect().bottom>=12}""")
 p.click('#space79 [data-act=close]')
 p.click('#nav button:nth-child(3)');p.click('#veins83 [data-act=login]')
 p.get_by_text('Mock Google').wait_for()
 p.evaluate("state79={};draw79()")
 for w in (320,390,1280):
  p.set_viewport_size(dict(width=w,height=720))
  box=p.locator("[name=rules]")
  assert box.bounding_box()["width"]==22 and box.bounding_box()["height"]==22
  assert p.evaluate("panel79.scrollWidth<=panel79.clientWidth")
  box.check()
  assert box.is_checked()
  box.uncheck()
 assert not errors,errors
 print('Local Worker, anonymous access, profile and neighbors login routes OK (mock Google SDK)')
 b.close()
