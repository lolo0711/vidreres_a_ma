"""Isolated test server on port 18779. No production writes."""
from playwright.sync_api import sync_playwright
import shutil,os
with sync_playwright() as pw:
 engine=os.getenv('ENGINE','chromium')
 b=getattr(pw,engine).launch(**({'executable_path':shutil.which("chromium")} if engine=='chromium' and shutil.which("chromium") and not os.getenv('CI') else {}))
 errors=[]
 base='http://127.0.0.1:18779/'
 for w,h in [(390,780),(320,568),(640,360)]:
  p=b.new_page(viewport=dict(width=w,height=h),is_mobile=True,has_touch=True,service_workers='block',color_scheme='dark' if w==320 else 'light')
  p.set_default_timeout(5000)
  p.on('pageerror',lambda e:errors.append(str(e)))
  p.route('**/*',lambda r:r.continue_() if r.request.url.startswith(base) else r.abort())
  p.add_init_script("localStorage.setItem('vidWelcome80','true')")
  p.goto(base,wait_until='domcontentloaded')
  p.click('[data-w=skip]');p.reload(wait_until='domcontentloaded');assert not p.locator('#welcome80').count()
  if w==320:p.evaluate("prefs.font='25';prefs.theme='dark';save()")
  def snap(k):
   assert not errors,errors
   assert p.evaluate("document.documentElement.scrollWidth<=innerWidth"),(w,k)
   if w==390:p.screenshot(path='/tmp/v82-'+k+'.png')
  assert p.locator('#nav button').count()==4
  snap('inicio')
  for count in ['','12','']:
   assert p.evaluate('''count=>{
    document.querySelector('#count80').textContent=count
    const buttons=[...document.querySelectorAll('header .tools81 button')]
    const center=el=>{const r=el.getBoundingClientRect();return r.top+r.height/2}
    return buttons.length===3&&buttons.every((el,i)=>Math.abs(center(el.querySelector('svg'))-center(buttons[0]))<1&&(!i||el.getBoundingClientRect().left-buttons[i-1].getBoundingClientRect().right>=7))
   }''',count)
  p.evaluate("go('more')")
  snap('menu')
  assert p.evaluate("document.querySelectorAll('.family83 .tile69').length===menuKeys69(sections.filter(x=>!['memory','transport','charging','carpool','meetups','elections'].includes(x[0])).map(x=>x[0])).length")
  if w==390:print(p.evaluate("[...document.querySelectorAll('.family83')].map(x=>x.innerText.replaceAll('\\n',' '))"))
  p.evaluate("go('politics')")
  assert not p.locator('main img[src*="ajuntament.webp"]').count()
  snap('town')
  p.evaluate("go('home')")
  p.click('.actions80 button:first-child')
  snap('notificaciones')
  p.click('#inbox80 [value=charging]');p.fill('#inbox80 [name=hour]','12:34');p.click('#inbox80 .primary')
  assert p.evaluate("read63('choices80').keys.includes('charging') && read63('choices80').hour==='12:34'")
  assert p.evaluate("alerts80.scrollWidth<=alerts80.clientWidth && alerts80.querySelector('.primary').getBoundingClientRect().bottom<=innerHeight")
  p.click('#inbox80 .top79 button')
  if w==390:
   p.context.add_cookies([dict(name='test',value='contrib82',url=base)])
   p.click('.actions80 button:last-child')
   assert p.locator('[name=showZone]').is_checked()
   p.select_option('form[data-act=profile] select',label='La Goba')
   p.fill('input[name=alias]','Prova')
   p.set_input_files('form[data-act=profile] input[type=file]','media/ranxers.webp')
   p.wait_for_selector('.preview80 img')
   p.click('form[data-act=profile] button.primary')
   p.wait_for_selector('#space79 .edit87')
   p.click('#space79 [data-act=close]')
   assert p.locator('#session83').inner_text()=='Prova'
   snap('signed')
   p.click('.invite82')
   assert p.locator('.share85 button').count()==6
   snap('participa-menu')
   p.click('[data-kind=image]')
   p.wait_for_selector('#participa82 textarea')
   p.fill('#participa82 textarea','Vista del monument')
   p.fill('#participa82 input[name=credit]','Fixture')
   p.set_input_files('#participa82 input[type=file]','media/ranxers.webp')
   p.wait_for_selector('#participa82 .preview80 img')
   p.check('#participa82 input[name=rights]')
   p.screenshot(path='/tmp/v82-participa.png')
   p.click('#participa82 button.primary')
   p.wait_for_selector('#participa82 article')
   assert p.evaluate("!!state79.me.avatar && state79.suggestions.length===1")
   p.click('#space79 [data-act=close]')
   p.click('[data-kind=mine]')
   p.wait_for_selector('#participa82 article')
   p.click('#space79 [data-act=close]')
   for kind,source in [('hours',"contact79('Can Prova','','')"),('image',"place781('La Goba')")]:
    p.evaluate("document.querySelector('main').innerHTML="+source)
    p.click('.context85')
    p.wait_for_selector('#participa82 textarea')
    assert p.locator('#participa82 select').input_value()==kind
    assert p.locator('#participa82 textarea').input_value().startswith('Can Prova' if kind=='hours' else 'La Goba')
    p.click('#space79 [data-act=close]')
   p.evaluate("go('home')")
   p.click('.actions80 button:last-child')
   p.click('.profile85')
   assert p.locator('.share85 button').count()==6
   p.evaluate("go('home')")
  p.evaluate("panel79.showModal();state79={me:{alias:'Prova',topics:'',zone:'La Goba',admin:true},notices:[],review:[],people:[]};tab79='profile';draw79()")
  snap('perfil')
  p.click('.edit87 summary')
  assert p.locator('.edit87 form').is_visible()
  p.click('.edit87 summary')
  assert p.evaluate("panel79.scrollWidth<=panel79.clientWidth")
  p.click('[data-id=admin]')
  p.click('.admin82 summary')
  snap('admin')
  p.click('#space79 [data-act=close]')
  for k in ['schools','sports','weather','neighbors','festes','history','settings','daily']:
   p.evaluate('k=>go(k)',k)
   snap(k)
   if k=='sports':
    p.click(".sports87 button:last-child")
    p.locator('.venues87 summary').first.click()
    snap('venues')

  p.click('.launch82')
  p.wait_for_selector('.hunt82')
  snap('ranxer')
  for g in [7,8]:
   p.wait_for_selector('.hunt82')
   target=p.evaluate('g=>Rules791.target82(Date.parse(localDate())/86400000,g)',g)
   matches=p.evaluate("""()=>[...document.querySelectorAll('.hunt82 button')].filter(b=>b.querySelector('svg').isEqualNode(document.querySelector('.guide82 svg'))).map(b=>Number(b.dataset.pick))""")
   assert matches==[target],matches
   p.click('#hint82')
   p.click('[data-pick="%s"]'%target)
   p.click('#answer82 button')
  p.wait_for_selector('button[onclick*="ranxerBoard"]')
  assert not p.locator('.hunt82').count()
  if w==390:
   p.click('button[onclick*="ranxerBoard"]')
   p.wait_for_selector('.mine86')
   snap('ranking')
   assert not p.locator('#play791 [onclick*="leave"]').count()
   assert p.locator('.ranks87').last.locator('.badge87').count()==1
   assert p.evaluate("""async()=>{const r=await request79({action:'board',game:7});return r.rows.some(v=>v.mine&&v.games===2&&v.points===read63(Object.keys(localStorage).find(k=>k.startsWith('j791-history:')&&!k.endsWith(':guest')),[]).filter(x=>x.g>=7).reduce((a,x)=>a+x.score,0))}""")
   p.evaluate("save63('sync791',false);play791.ranxer()")
   p.wait_for_selector('button[onclick*="ranxerBoard"]')
   assert p.evaluate("read63('sync791',false)")
   p.evaluate("request79({action:'leave'})")
   # Simulate the previous version, which saved only the score, errors and hint.
   p.evaluate("""()=>{
    const seed=Date.parse(localDate())/86400000
    save63('j791-history',[{day:seed,g:7,daily:true,win:true,score:61}])
    save63('hunt82-7',{seed,hint:1,miss:[]})
    for(const k of Object.keys(localStorage))if(k.startsWith('j791-history:')||k.startsWith('hunt82-')){if(k.includes(':'))localStorage.removeItem(k)}
    return play791.ranxerBoard()
   }""")
   p.click('.recover86')
   p.wait_for_selector('.mine86')
   assert '61 pts' in p.locator('.mine86').inner_text()
   p.evaluate("request79({action:'leave'})")
  else:
   assert p.evaluate("read63('j791-history:guest',[]).length===2")
   assert p.evaluate("request79({action:'board'}).then(()=>false,e=>e.message==='403')")
  assert not errors,errors
  print(engine,w,'OK',flush=True)
  p.close()
 b.close()
