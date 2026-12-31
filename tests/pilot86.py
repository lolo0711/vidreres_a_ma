from playwright.sync_api import sync_playwright
import shutil
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=shutil.which("chromium"))
 base='http://127.0.0.1:18779/'
 for w in [390,320]:
  p=b.new_page(viewport=dict(width=w,height=780),is_mobile=True,has_touch=True,service_workers='block',color_scheme='dark' if w==320 else 'light')
  p.set_default_timeout(4000)
  errors=[]
  p.on('pageerror',lambda e:errors.append(str(e)))
  p.route('**/*',lambda r:r.continue_() if r.request.url.startswith(base) else r.abort())
  p.goto(base)
  p.click('[data-w=skip]')
  p.evaluate("prefs.zone='La Goba';prefs.lang='es';save();go('waste')")
  assert p.locator('.grid86 button').count()>=28,errors
  p.evaluate("cursor86=new Date('2026-12-01T12:00Z');move86(0)")
  assert p.locator('.change86').count()==3
  p.locator('.pickup86[aria-label*=Cambio]').first.click()
  assert 'pañales' in p.inner_text('.month86 output')
  p.click('.title86 button')
  assert p.locator('#cal86 [aria-current=date]').count()==1
  p.evaluate("document.querySelector('#cal86').scrollIntoView();window.scrollBy(0,-120)")
  p.click('.nav86 button:nth-child(2)')
  assert p.locator('.grid86').count()==12
  p.click('.nav86 button:last-child')
  assert p.evaluate("codes86('2026-12-28')===''&&codes86('2027-01-08')==='pos'&&codes86('2027-01-10')==='ros'&&collection91('2027-01-18').provisional")
  assert p.evaluate("codes86('2027-01-03')==='eos'&&collection91('2027-01-03','Terrafortuna').provisional&&codes86('2027-01-01')==='ops'&&codes86('2027-01-06')==='eosv'&&codes86('2026-02-04')==='veos'")
  for k in ['waste','market','settings','sports','history','phones','transport','neighbors']:
   p.evaluate('k=>go(k)',k)
   assert p.evaluate('document.documentElement.scrollWidth<=innerWidth'),(k,w)
   if k=='settings':
    assert p.locator('.view891 .item891').count()==10
    assert not p.locator('button[onclick="export86()"]').is_visible()
    import json
    p.click('.advanced891>summary');p.click('.advanced891 details>summary')
    with p.expect_download() as save:p.click('[onclick="export86()"]')
    data=json.loads(save.value.path().read_text())
    assert set(data)=={'zone','font','simple','lang','theme'}
    p.on('dialog',lambda dialog:dialog.accept())
    p.evaluate("prefs.zone='Terrafortuna'")
    p.set_input_files('input[accept=".json"]',save.value.path())
    p.click('dialog.ask101 [value=ok]')
    p.wait_for_function("prefs.zone==='La Goba'")
    assert p.evaluate("""()=>{const e={url:'https://vidreres.cat/',title:'Local',zone:'La Goba',confirmed:true,time:'16:00',date:dateOffset(1)}
    catalog86.confirmed=[e,e]
    return events86([]).length===1&&events86([e]).length===1}""")
   if k=='transport':
    assert p.locator('a[href="tel:972365832"]').count()==1
   if k=='sports':
    assert p.evaluate('''()=>{
      const snapshot=(match,rank,score)=>({updatedAt:'2026-10-10',clubs:[{name:'club',teams:[{id:'one',checkedAt:match,standingsCheckedAt:rank,latestStandings:[['Pts'],[score]],rounds:[]}]}]})
      const a=snapshot('2026-10-10','2026-10-01',1),b=snapshot('2026-10-07','2026-10-06',2)
      return [merge63(a,b),merge63(b,a)].every(d=>d.clubs[0].teams[0].checkedAt==='2026-10-10'&&d.clubs[0].teams[0].latestStandings[1][0]===2)
    }''')
   if k=='market':
    p.click('.stalls88 summary')
    assert p.locator('.stalls88 li').count()==16
    assert p.evaluate('document.documentElement.scrollWidth<=innerWidth')
    p.click('.stalls88 summary')
    with p.expect_download() as dl:p.click('[onclick*="reminder86"]')
    assert 'VALARM' in dl.value.path().read_text()
   if k=='history':
    p.click('#rural87>button')
    p.fill('#q87','bellvei')
    assert p.locator('[data-farm87]:visible').count()==1
    assert p.evaluate('document.documentElement.scrollWidth<=innerWidth')
   if k=='neighbors':
    assert 'Caldera' not in p.locator('main').text_content()
    assert not p.locator('img[src="media/g86t13.webp"]').count()
    assert 'Isaac Sáez' in p.locator('[data-board87]').text_content()
    assert p.locator('.photos86 img').count()==51,(p.locator('main').inner_text()[:250],errors)
    p.locator('details:has(.photos86)>summary').click()
    p.locator('.photos86 button').first.click()
    p.wait_for_function('document.querySelector("dialog.photo86 img").naturalWidth>0')
    p.keyboard.press('Escape')
   assert not errors,errors
  print(w,'OK')
 b.close()
