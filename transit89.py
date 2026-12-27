"""Build a municipal timetable from reviewed static GTFS feeds."""
import csv
import io
import json
import os
import re
import zipfile
from datetime import datetime, timedelta
from pathlib import Path
from urllib.request import urlopen
from zoneinfo import ZoneInfo


TEISA_URL = 'https://github.com/teisa-bus/teisa-dades-obertes/releases/latest/download/gtfs-teisa.zip'
TEISA_STOPS = ['P0423','P0424']


def compile_feed(archive, local, start, end=None):
    def rows(name):
        with archive.open(name+'.txt') as raw:
            yield from csv.DictReader(io.TextIOWrapper(raw, encoding='utf-8-sig', newline=''))

    stops = {x['stop_id']: x['stop_name'] for x in rows('stops')}
    if not local or not set(local) <= stops.keys():
        raise ValueError('Check municipal stop IDs')
    end = end or start+timedelta(days=41)
    if not start <= end <= start+timedelta(days=730):
        raise ValueError('Invalid service period')
    days = [start+timedelta(days=i) for i in range(-1, (end-start).days+1)]
    active = {d.strftime('%Y%m%d'): set() for d in days}
    if 'calendar.txt' in archive.namelist():
        for x in rows('calendar'):
            for d, key in zip(days, active):
                if x['start_date'] <= key <= x['end_date'] and x['monday tuesday wednesday thursday friday saturday sunday'.split()[d.weekday()]] == '1':
                    active[key].add(x['service_id'])
    if 'calendar_dates.txt' in archive.namelist():
        for x in rows('calendar_dates'):
            if x['date'] in active:
                if x['exception_type'] not in ('1','2'):
                    raise ValueError('Invalid calendar exception')
                services = active[x['date']]
                (services.add if x['exception_type']=='1' else services.discard)(x['service_id'])
    agencies = {x.get('agency_id',''): x['agency_name'] for x in rows('agency')}
    def operator(route):
        if route.get('agency_id'):
            return agencies[route['agency_id']]
        if len(agencies)!=1:
            raise ValueError('Ambiguous agency')
        return next(iter(agencies.values()))
    routes = {x['route_id']: [x['route_short_name'] or x['route_long_name'],
              operator(x)]
              for x in rows('routes') if x['route_type']=='3' or 700 <= int(x['route_type']) < 800}
    trips = {x['trip_id']: x for x in rows('trips') if x['route_id'] in routes}
    selected = {x['trip_id']: [] for x in rows('stop_times')
                if x['stop_id'] in local and x['trip_id'] in trips}
    if 'frequencies.txt' in archive.namelist():
        for x in rows('frequencies'):
            selected.pop(x['trip_id'], None)
    for x in rows('stop_times'):
        if x['trip_id'] in selected:
            selected[x['trip_id']].append(x)
    for tid, calls in selected.items():
        trip = trips[tid]
        dates = [d.isoformat() for d, services in zip(days, active.values()) if trip['service_id'] in services]
        if not dates:
            continue
        path = []
        for x in sorted(calls, key=lambda x:int(x['stop_sequence'])):
            for field in ('arrival_time','departure_time'):
                if x[field] and not re.fullmatch(r'[0-9]{1,2}:[0-5][0-9]:[0-5][0-9]',x[field]):
                    raise ValueError('Invalid GTFS time')
            path.append([stops[x['stop_id']], x['stop_id'] in local, x['departure_time'], x['arrival_time'],
                         x.get('pickup_type','') in ('','0'), x.get('drop_off_type','') in ('','0')])
        yield dict(id=tid, line=routes[trip['route_id']], dates=dates, calls=path)



def teisa(archive, today):
    def records(name):
        return csv.DictReader(io.StringIO(archive.read(name+'.txt').decode('utf-8-sig')))
    info, = records('feed_info')
    start, end = [datetime.strptime(info[k],'%Y%m%d').date() for k in ('feed_start_date','feed_end_date')]
    if info['feed_publisher_name']!='TEISA' or not start<=today<=end:
        raise ValueError('Expired or unexpected TEISA feed')
    stops={x['stop_id']:x['stop_name'] for x in records('stops') if x['stop_name'].startswith('Vidreres - ')}
    if set(stops)!=set(TEISA_STOPS):
        raise ValueError('Check new or changed Vidreres stop IDs')
    trips=list(compile_feed(archive, TEISA_STOPS, start, end))
    for destination in ('Olot','Breda','Santa Coloma de Farners'):
        if not any(t['calls'][-1][0].startswith(destination+' - ') and t['calls'][-1][5]
                   and any(c[1] and c[2] and c[4] for c in t['calls'])
                   and max(t['dates'])>=str(today) for t in trips):
            raise ValueError('Review missing service to '+destination)
    return dict(version=info['feed_version'],start=str(start),end=str(end)), trips


def download(url):
    if not url.startswith('https://'):
        raise ValueError('HTTPS required')
    with urlopen(url, timeout=60) as response:
        if not response.url.startswith('https://'):
            raise ValueError('Unsafe feed redirect')
        raw=response.read(64000001)
        if len(raw)>64000000:
            raise ValueError('Oversize GTFS')
        return zipfile.ZipFile(io.BytesIO(raw))


def update(today, path=Path('transit89.json')):
    feeds=json.loads(os.getenv('GTFS_VIDRERES') or '[]')
    old=json.loads(path.read_text())
    if not feeds and old.get('teisa') and old['updated']==str(today):
        return
    with download(TEISA_URL) as archive:
        info, services=teisa(archive,today)
    for feed in feeds:
        if feed['url']==TEISA_URL:
            continue
        with download(feed['url']) as archive:
            group=list(compile_feed(archive,feed['stops'],today))
            if not group:
                raise ValueError('No dated municipal trips')
            services.extend(group)
    result=dict(updated=str(today),teisa=info,trips=services)
    if old.get('trips')!=services or old.get('teisa')!=info:
        tmp=path.with_suffix('.tmp')
        tmp.write_text(json.dumps(result,ensure_ascii=False,separators=(',',':'))+'\n')
        tmp.replace(path)
    print(f"TEISA {info['version']} · {len(services)} municipal trips · valid through {info['end']}")


if __name__=='__main__':
    update(datetime.now(ZoneInfo('Europe/Madrid')).date())
