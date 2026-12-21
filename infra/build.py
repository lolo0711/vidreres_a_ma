import base64, json, mimetypes, os, sys, shutil
from pathlib import Path
out=Path(sys.argv[1])
(out/'server').mkdir(parents=True,exist_ok=True)
shutil.copytree('drizzle',out/'drizzle',dirs_exist_ok=True)
files={}
for name in 'index.html manifest.json sw.js version.json forecast.json sports.json charging.json municipal.json jobs.json beta781.css beta781.js charging781.js community79.js directory79.js icon-maskable79.png icon.svg icon-192-v72.png icon-512-v72.png media/credits.json'.split()+[str(p) for p in Path('media').glob('*.webp')]:
    mime=mimetypes.guess_type(name)[0]
    files[name]=[mime,base64.b64encode(Path(name).read_bytes()).decode()]
code=Path('infra/api.mjs').read_text()+'\n'+Path('infra/worker.mjs').read_text()
(out/'server/index.js').write_text(code+'\nconst activation='+json.dumps(os.getenv('ACTIVATION_HASH',''))+';\nconst files='+json.dumps(files)+';\n')
