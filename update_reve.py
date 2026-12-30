"""Public REVE data for Vidreres. The credential never leaves the HTTPS request."""
from datetime import datetime, timezone, timedelta
from pathlib import Path
from urllib.parse import quote, urlencode
import http.client
import json
import math
import os
import sys

DATA = Path('charging.json')
HOST = 'www.mapareve.es'
BASE = '/api/external/v1/'
NOW = datetime.now(timezone.utc)
STAMP = NOW.isoformat(timespec='seconds')
STATE = {'AVAILABLE','BLOCKED','CHARGING','INOPERATIVE','OUTOFORDER','PLANNED','REMOVED','RESERVED','UNKNOWN'}


def value(s):
    return str(s or '').strip()[:180]


def number(n):
    try:
        x = float(str(n).replace(',', '.'))
        return x if math.isfinite(x) else None
    except (ValueError, TypeError):
        return None


def local(row):
    city = value(row.get('city')).casefold()
    code = value(row.get('city_code'))
    province = value(row.get('region'))
    if province and province != '17':
        return False
    if code and code not in ('213','17213'):
        return False
    return city in ('vidreres','vidreras') or (province == '17' and code in ('213','17213'))


def fetch(path, query=None):
    key = os.environ.get('REVE_API_KEY')
    if not key:
        raise RuntimeError('Missing REVE_API_KEY')
    connection = http.client.HTTPSConnection(HOST, timeout=30)
    try:
        target = BASE+path+('?' + urlencode(query) if query else '')
        connection.request('GET', target, headers={'x-api-key':key, 'Accept':'application/json'})
        r = connection.getresponse()
        print(f'::notice::REVE {path.split("/")[0]} HTTP {r.status}')
        if r.status in (401,403):
            raise PermissionError(r.status)
        if r.status == 429:
            raise OSError('Rate limited')
        if r.status != 200:
            raise OSError(r.status)
        body = r.read(12000001)
        if len(body)>12000000 or key.encode() in body:
            raise ValueError('Unsafe response')
        return json.loads(body), int(r.getheader('total-pages') or 0)
    finally:
        connection.close()


def page_of(resource, cursor, getter):
    page = cursor.get(resource,1)
    rows, pages = getter(resource, {'page':page,'limit':100})
    if not isinstance(rows,list) or not rows or not all(isinstance(r,dict) for r in rows):
        raise ValueError('Empty or invalid data')
    cursor[resource] = 1 if pages and page>=pages or not pages and len(rows)<100 else page+1
    print(f'::notice::{resource} page {page}/{pages}, {len(rows)} rows')
    return rows


def inventory(rows):
    for location in rows:
        if not local(location):
            continue
        coords = location.get('coordinates') or {}
        lat,lon = number(coords.get('latitude')),number(coords.get('longitude'))
        if not lat or not lon or not (41.70<lat<41.87 and 2.64<lon<2.91):
            continue
        for evse in location.get('evses') or []:
            eid = value(evse.get('evse_id'))
            plugs = []
            for plug in evse.get('connectors') or []:
                power = number(plug.get('max_electric_power'))
                plugs.append(dict(id=value(plug.get('id')),type=value(plug.get('standard')),
                                  kw=power/1000 if power and power>0 else None))
            if eid and plugs:
                yield dict(id=eid,station=value(location['id']),name=value(location.get('name')),
                           address=value(location.get('address')),operator=value(location.get('cpo_name')),
                           lat=lat,lon=lon,source='REVE',plugs=plugs,inventoryAt=STAMP)


def rates(row):
    components=[]
    for tariff in row.get('tariffs') or []:
        if tariff.get('currency')!='EUR':
            continue
        for element in tariff.get('elements') or []:
            for comp in element.get('price_components') or []:
                price=number(comp.get('price'))
                if price is None or price<0 or comp.get('type') not in ('ENERGY','TIME','FLAT','PARKING_TIME','CONGESTION_TIME'):
                    continue
                components.append(dict(unit=comp['type'],price=price,vat=number(comp.get('vat')),
                    restricted=bool(element.get('restrictions')),step=number(comp.get('step_size')),
                    start=value(tariff.get('start_date_time')),end=value(tariff.get('end_date_time'))))
    return components


def status(point, getter):
    eid=point['id']
    info,_=getter('evses/'+quote(eid,safe='*')+'/status')
    if isinstance(info,list) and len(info)==1:
        info=info[0]
    if not isinstance(info,dict) or info.get('evse_id')!=eid or info.get('status') not in STATE:
        raise ValueError('Invalid EVSE report')
    point.update(status=info['status'],checkedAt=STAMP,reportedAt=value(info.get('last_status_updated')))

# Public OCPI identifiers used only for discovery. Verify each on the REVE
# EVSE endpoint and require coordinates close to the matching local directory.
CANDIDATES = [
    ('ETE',('ES*ETE*E171','ES*ETE*E172'),41.7900398,2.7803513,'eTecnic','Carrer Costa Brava, 144'),
    ('IBD',('ES*IBD*E250257','ES*IBD*E250258'),41.7911349,2.7777697,'Iberdrola','Carrer Costa Brava, 53')
]


def candidate(lookup, eid, group, lat, lon, name, address):
    evse,_=lookup('evses/'+quote(eid,safe='*'))
    if not isinstance(evse,dict) or evse.get('evse_id')!=eid:
        raise ValueError('EVSE mismatch')
    coords=evse.get('coordinates') or {}
    y,x=number(coords.get('latitude')),number(coords.get('longitude'))
    if not x or not y or math.hypot((y-lat)*111000,(x-lon)*83000)>160:
        raise ValueError('Location not verified')
    return dict(city='Vidreres',id='local-'+group,coordinates=coords,name=name,
                address=address,cpo_name=name,evses=[evse])


def integrate(points, rows):
    for point in inventory(rows):
        prev = points.get(point['id'], {})
        old = {c['id']:c for c in prev.get('plugs',[])}
        point['plugs'] = [{**old.get(c['id'],{}), **c} for c in point['plugs']]
        points[point['id']] = {**prev,**point}


def refresh(previous, getter=fetch):
    cursor = dict(previous.get('cursor',{}))
    cursor.pop('seeded',None)
    points = {p['id']:p.copy() for p in previous.get('points',[])}
    def attempt(label, func):
        try:
            return func()
        except PermissionError:
            raise
        except Exception as error:
            print(f'::warning::{label} · {type(error).__name__} · preserving last data')
    first = 'evseSeedAt' not in cursor
    if first or NOW-datetime.fromisoformat(cursor['evseSeedAt'])>=timedelta(days=1):
        for group,ids,lat,lon,name,address in CANDIDATES:
            for eid in ids:
                if eid in points and not points[eid]['station'].startswith('local-'):
                    continue
                row=attempt('EVSE inventory',lambda: candidate(getter,eid,group,lat,lon,name,address))
                if row:
                    integrate(points,[row])
        cursor['evseSeedAt']=STAMP

    rows=attempt('inventory',lambda: page_of('locations',cursor,getter))
    if rows:
        integrate(points, rows)
    # Recover both points together after delayed runs, oldest first.
    ordered=sorted(points.values(),key=lambda p:p.get('attemptAt',''))
    # Up to five status calls per UTC hour, including manual refreshes.
    hour = STAMP[:13]
    used = cursor.get('statusCalls',0) if cursor.get('statusHour')==hour else 0
    cursor.update(statusHour=hour,statusCalls=used)
    quota = 0 if os.getenv('REVE_STATUS_WORKER')=='1' else 2
    # Scheduled jobs can start together after a queue delay.
    def due(point,minutes=12):
        try:
            age = NOW - datetime.fromisoformat(point['checkedAt'])
            return not timedelta(0) <= age < timedelta(minutes=minutes)
        except (KeyError, ValueError, TypeError):
            return True

    pending = [point for point in ordered if due(point)]
    # Reserve calls for later runs instead of refreshing two still-valid readings.
    pending.sort(key=lambda p: not due(p,20))
    if used and sum(due(p,20) for p in pending)<2:
        quota=min(quota,1)
    for point in pending[:min(quota, max(0,5-used))]:
        cursor['statusCalls']+=1
        point['attemptAt']=STAMP
        attempt('EVSE',lambda:status(point,getter))
    resource='connectors/tariffs'
    # Alternate a known matching page with continued discovery.
    cached=cursor.get('localTariffPage')
    reuse=cached and not cursor.get('lastTariffReuse')
    scan={resource:cached} if reuse else cursor
    page=scan.get(resource,1)
    cursor['lastTariffReuse']=bool(reuse)
    tariffs=attempt('tariffs',lambda:page_of(resource,scan,getter))
    for row in tariffs or []:
        p=points.get(row.get('evse_id'))
        if not p:
            continue
        for plug in p['plugs']:
            if plug['id']==value(row.get('connector_id')):
                prices=rates(row)
                if prices:
                    cursor['localTariffPage']=page
                    plug.update(rates=prices,priceAt=STAMP)
    if quota:
        for point in points.values():
            checked = point.get('checkedAt')
            if not checked or NOW-datetime.fromisoformat(checked)>=timedelta(minutes=20):
                print(f'::warning::REVE {point["id"]} · última lectura válida {checked or "—"}')
        print(f'::notice::REVE {cursor["statusCalls"]}/5 consultas de estado en la hora UTC')
    print(f'::notice::Vidreres · {len(points)} EVSE · {sum("checkedAt" in p for p in points.values())} reports')
    if not rows and not tariffs and not any(p.get('checkedAt')==STAMP or not due(p) for p in points.values()):
        raise RuntimeError('No valid responses')
    return dict(schema=1,queriedAt=STAMP,cursor=cursor,points=sorted(points.values(),key=lambda p:p['id']))


def main():
    old=json.loads(DATA.read_text()) if DATA.exists() else {}
    if old and timedelta(0)<=NOW-datetime.fromisoformat(old['queriedAt'])<timedelta(minutes=11):
        print('Recent refresh. No requests.')
        return
    if not os.getenv('REVE_API_KEY'):
        sys.exit('::error::REVE_API_KEY unavailable')
    try:
        updated=refresh(old)
        text=json.dumps(updated,ensure_ascii=False,allow_nan=False,indent=2)+'\n'
        if os.environ['REVE_API_KEY'] in text:
            raise ValueError('Unsafe output')
        tmp=DATA.with_suffix('.tmp')
        tmp.write_text(text)
        tmp.replace(DATA)
    except Exception as error:
        sys.exit('::error::REVE '+type(error).__name__+' · unchanged')


if __name__=='__main__':
    main()
