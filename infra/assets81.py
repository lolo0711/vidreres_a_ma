from pathlib import Path
import shutil
out=Path('public81')
out.mkdir(exist_ok=True)
if out.is_symlink():raise RuntimeError('Invalid output')
for name in 'index.html ui93.js ui93.css social90.js social90.css sagales90.js views891.js views891.css transit89.json transit89.js vecins87.js vecins87.css Manual.pdf pilot86.js catalog86.js pilot86.css manifest.json sw.js vida82.js version.json forecast.json sports.json charging.json municipal.json jobs.json beta781.css beta781.js charging781.js community79.js neighbors80.js welcome80.js directory79.js rules791.js games791.js beta791.css icon-maskable83.png icon.svg icon-192-83.png icon-512-83.png media/credits.json google81.js'.split()+[str(p) for p in Path('media').glob('*.webp')]+[str(p) for p in Path('media').glob('*.jpg')]:
    target=out/name
    target.parent.mkdir(exist_ok=True)
    shutil.copyfile(name,target)
    if name=='manifest.json':
        target.write_text(target.read_text().replace('./?local=1','./'))
    if name=='index.html':
        target.write_text(target.read_text().replace('<script defer src="community79.js">','<script defer src="google81.js"></script><script defer src="community79.js">'))
    if name=='sw.js':
        target.write_text(target.read_text().replace("const shell = [","const shell = ['google81.js',"))
(out/'_headers').write_text('/*\n  X-Content-Type-Options: nosniff\n  X-Frame-Options: DENY\n  Referrer-Policy: strict-origin-when-cross-origin\n  Cross-Origin-Opener-Policy: same-origin-allow-popups\n/sw.js\n  Cache-Control: no-cache\n/version.json\n  Cache-Control: no-store\n/manifest.json\n  Cache-Control: no-cache\n/index.html\n  Cache-Control: no-cache\n/\n  Cache-Control: no-cache\n')
