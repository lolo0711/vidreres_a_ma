"""Public ICGC territorial orthophotos, CC BY 4.0, ETRS89 UTM 31N.
Centres from Mapcarta / OpenStreetMap contributors. Preserve originals.
"""
from pathlib import Path
from urllib.request import urlopen
from urllib.parse import urlencode

base='https://geoserveis.icgc.cat/servei/catalunya/orto-territorial/wms'
for name,x,y in [('aiguaviva',484764,4622354),('goba',484089,4627594),
                 ('terrafortuna',482081,4623318),('puigventos',482968,4622266)]:
    path=Path(__file__).with_name(name+'.jpg')
    if path.exists():
        continue
    params=dict(REQUEST='GetMap',VERSION='1.3.0',SERVICE='WMS',CRS='EPSG:25831',
                BBOX=f'{x-800},{y-450},{x+800},{y+450}',WIDTH=960,HEIGHT=540,
                LAYERS='ortofoto_color_vigent',STYLES='',FORMAT='image/jpeg')
    try:
        with urlopen(base+'?'+urlencode(params),timeout=18) as res:
            data=res.read(1000001)
        if not (data.startswith(b'\xff\xd8') and data.endswith(b'\xff\xd9') and 18000<len(data)<=1000000):
            raise ValueError(f'Unexpected WMS response ({len(data)} bytes)')
        path.write_bytes(data)
        print(name,len(data))
    except (OSError,ValueError) as err:
        print(f'::warning::ICGC {name}: {err}')
