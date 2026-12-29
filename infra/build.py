import base64, json, mimetypes, os, sys, shutil
from pathlib import Path
out=Path(sys.argv[1])
(out/'server').mkdir(parents=True,exist_ok=True)
shutil.copytree('drizzle',out/'drizzle',dirs_exist_ok=True)
files={}
for name in 'index.html ui93.js ui93.css social90.js social90.css sagales90.js views891.js views891.css transit89.json transit89.js vecins87.js vecins87.css Manual.pdf pilot86.js catalog86.js pilot86.css manifest.json sw.js vida82.js version.json forecast.json sports.json charging.json municipal.json jobs.json beta781.css beta781.js charging781.js  community79.js neighbors80.js welcome80.js directory79.js rules791.js games791.js beta791.css icon-maskable83.png icon.svg icon-192-83.png icon-512-83.png media/credits.json'.split()+[str(p) for p in Path('media').glob('*.webp')]+[str(p) for p in Path('media').glob('*.jpg')]:
    mime=mimetypes.guess_type(name)[0]
    files[name]=[mime,base64.b64encode(Path(name).read_bytes()).decode()]
code=Path('rules791.js').read_text()+'\n'+Path('infra/push80.mjs').read_text().replace('export {notify80,endpoint80}','')+'\n'+Path('infra/api.mjs').read_text().replace("import {notify80,endpoint80} from './push80.mjs'",'').replace("import '../rules791.js'",'')+'\n'+Path('infra/charge.mjs').read_text()+'\n'+Path('infra/worker.mjs').read_text()
(out/'server/index.js').write_text(code+'\nconst activation='+json.dumps(os.getenv('ACTIVATION_HASH',''))+';\nconst files='+json.dumps(files)+';\n')
