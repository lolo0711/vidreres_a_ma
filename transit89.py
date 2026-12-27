"""Build a municipal timetable from reviewed static GTFS feeds."""
import csv
import io
import json
import os
import zipfile
from datetime import datetime, timedelta
from pathlib import Path
from urllib.request import urlopen
from zoneinfo import ZoneInfo


def compile_feed(archive, local, start):
    def rows(name):
        with archive.open(name+'.txt') as raw:
            yield from csv.DictReader(io.TextIOWrapper(raw, encoding='utf-8-sig', newline=''))

    stops = {x['stop_id']: x['stop_name'] for x in rows('stops')}
    if not local or not set(local) <= stops.keys():
        raise ValueError('Check municipal stop IDs')
    days = [start+timedelta(days=i) for i in range(-1, 42)]
    active = {d.strftime('%Y%m%d'): set() for d in days}
    if 'calendar.txt' in archive.namelist():
        for x in rows('calendar'):
            for d, key in zip(days, active):
                if x['start_date'] <= key <= x['end_date'] and x['monday tuesday wednesday thursday friday saturday sunday'.split()[d.weekday()]] == '1':
                    active[key].add(x['service_id'])
    if 'calendar_dates.txt' in archive.namelist():
        for x in rows('calendar_dates'):
            if x['date'] in active:
                services = active[x['date']]
                (services.add if x['exception_type']=='1' else services.discard)(x['service_id'])
    agencies = {x.get('agency_id',''): x['agency_name'] for x in rows('agency')}
    routes = {x['route_id']: [x['route_short_name'] or x['route_long_name'],
              agencies.get(x.get('agency_id','')) or next(iter(agencies.values()))]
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
            path.append([stops[x['stop_id']], x['stop_id'] in local, x['departure_time'], x['arrival_time'],
                         x.get('pickup_type','') in ('','0'), x.get('drop_off_type','') in ('','0')])
        yield dict(id=tid, line=routes[trip['route_id']], dates=dates, calls=path)


if __name__ == '__main__':
    feeds = json.loads(os.getenv('GTFS_VIDRERES') or '[]')
    if not feeds:
        print('::warning::No reviewed GTFS configuration. Keeping timetable.')
    else:
        today = datetime.now(ZoneInfo('Europe/Madrid')).date()
        services = []
        for feed in feeds:
            if not feed['url'].startswith('https://'):
                raise ValueError('HTTPS required')
            with urlopen(feed['url'], timeout=60) as response, zipfile.ZipFile(io.BytesIO(response.read())) as archive:
                group = list(compile_feed(archive, feed['stops'], today))
                if not group:
                    raise ValueError('No dated municipal trips')
                services.extend(group)
        Path('transit89.json').write_text(json.dumps(dict(updated=str(today), trips=services), ensure_ascii=False, separators=(',',':')))
