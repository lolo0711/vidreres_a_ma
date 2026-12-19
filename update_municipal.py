import json, urllib.request, xml.etree.ElementTree as ET
from datetime import datetime, timezone
from urllib.parse import urlparse
from pathlib import Path
p=Path('municipal.json'); data=json.loads(p.read_text())
req=urllib.request.Request('https://vidreres.cat/feed/',headers={'User-Agent':'Vidreres-a-ma/0.8'})
with urllib.request.urlopen(req,timeout=25) as r: root=ET.fromstring(r.read(2000000))
items=[]
for item in root.findall('./channel/item')[:15]:
    url=item.findtext('link',''); title=item.findtext('title','')
    if urlparse(url).scheme=='https' and urlparse(url).hostname in ('vidreres.cat','www.vidreres.cat') and title:
        items.append({'title':title,'url':url,'date':item.findtext('pubDate','')})
if not items: raise RuntimeError('No valid RSS entries; keeping previous snapshot')
data['news']=items; data['newsUpdated']=datetime.now(timezone.utc).isoformat(timespec='minutes'); p.write_text(json.dumps(data,ensure_ascii=False,indent=2))
