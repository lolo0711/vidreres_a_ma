import urllib.request as u,urllib.parse as p,json,time,re,subprocess,pathlib
def read(url):
 return u.urlopen(u.Request(url,headers={'User-Agent':'VidreresAMa/0.82 (https://github.com/lolo0711/vidreres_a_ma)'}),timeout=30)
def api(**kw):return json.load(read('https://commons.wikimedia.org/w/api.php?'+p.urlencode(dict(action='query',format='json',**kw))))['query']
files={'ranxers':'Homenatge als ranxers - Vidreres - P1140289.jpg','moli':'Molí de vent al Mas Flassià - Vidreres - 20260403 183913.jpg','espriu':'Escola Salvador Espriu - Vidreres - 20260403 183318.jpg','institut':'Institut Vidreres - 20260403 183256.jpg','casanova':'Can Casanova - Vidreres - 20260403 181841.jpg','pla':'Can Pla de la Vila - Vidreres - 20260403 185049.jpg'}
out=[]
for slug,name in files.items():
 try:
  f=next(iter(api(prop='imageinfo',titles='File:'+name,iiprop='url|extmetadata')['pages'].values()))['imageinfo'][0]
  m=f['extmetadata']
  lic=m['LicenseShortName']['value']
  author=re.sub('<[^>]+>','',m['Artist']['value']).strip()
  print(slug,lic,author)
  if lic not in ['CC BY-SA 4.0','CC BY-SA 3.0','CC BY 4.0','CC0']:continue
  data=read(f['url']).read(25000000)
  assert data.startswith(b'\xff\xd8')
  subprocess.run(['convert','jpeg:-','-auto-orient','-resize','1080x960>','-strip','-quality','80','webp:media/'+slug+'.webp'],input=data,check=True)
  out.append([name.split(' - ')[0],slug,name.replace(' ','_'),author,lic])
 except Exception as e: print('error',slug,e)
 time.sleep(2)
pathlib.Path('media/noves82.json').write_text(json.dumps(out,ensure_ascii=False))
