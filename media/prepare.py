"""Generate local WebP copies of the five reviewed Commons files, without EXIF."""
from pathlib import Path
from urllib.request import Request, urlopen
from urllib.parse import quote
from hashlib import md5
import json
import subprocess
import time

root = Path(__file__).parent
for name, slug, file, author, license in json.loads((root / 'credits.json').read_text()):
    target = root / (slug + '.webp')
    if target.exists():
        continue
    digest = md5(file.encode(), usedforsecurity=False).hexdigest()
    url = f'https://upload.wikimedia.org/wikipedia/commons/{digest[0]}/{digest[:2]}/{quote(file)}'
    try:
        req = Request(url, headers={'User-Agent':'VidreresAMa/0.78.1 (https://github.com/lolo0711/vidreres_a_ma)'})
        with urlopen(req, timeout=30) as response:
            data = response.read(25000000)
        if not data.startswith(b'\xff\xd8'):
            raise ValueError('Not JPEG')
        optimized = subprocess.check_output(['convert','jpeg:-','-auto-orient','-resize','1080x960>','-strip','-quality','80','webp:-'], input=data)
        if optimized[8:12] != b'WEBP':
            raise ValueError('Invalid WebP')
        target.write_bytes(optimized)
    except Exception as exc:
        print(f'::warning::{slug} {exc}')
    time.sleep(2)
