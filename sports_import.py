"""Optional, explicitly licensed feed of team updates. No scraping."""
import json
import os
import re
from copy import deepcopy
from datetime import date
from pathlib import Path
from urllib.parse import urlsplit

from update_municipal import TODAY, fetch, save


def official(url, sport):
    domain = 'basquetcatala.cat' if sport == 'basket' else 'fcf.cat'
    parts = urlsplit(url)
    return parts.scheme == 'https' and parts.hostname in (domain, 'www.'+domain) and not parts.username


def merge(snapshot, feed):
    result = deepcopy(snapshot)
    if feed['season'] != snapshot['season'] or not feed['updates']:
        raise ValueError('season or coverage')
    for update in feed['updates']:
        club = next(c for c in result['clubs'] if c['name'] == update['club'])
        team = next(t for t in club['teams'] if t['id'] == update['id'])
        checked = date.fromisoformat(update['checkedAt'])
        if checked > TODAY or str(checked) < (team.get('checkedAt') or snapshot['updatedAt']):
            raise ValueError('invalid revision')
        source = update['source']
        if not official(source, club['sport']):
            raise ValueError('unverified source')
        if not (update.get('matches') or update.get('standings')):
            raise ValueError('empty update')
        for fixture in update.get('matches', []):
            day, kind, match = fixture['date'], fixture['kind'], fixture['match']
            home, value, away = match
            if not all(isinstance(s, str) and 0 < len(s.strip()) <= 180 for s in match):
                raise ValueError('bad match')
            when = date.fromisoformat(day)
            if kind == 'results':
                if when > checked or not re.fullmatch(r'\d+\s*[-–]\s*\d+', value):
                    raise ValueError('bad score')
            elif kind not in ('upcoming', 'pending') or not re.fullmatch(r'(?:[01]\d|2[0-3]):[0-5]\d', value):
                raise ValueError('bad time')
            competition = fixture.get('competition', '')
            for row in team['rounds']:
                if row['date'] != day or row.get('competition', '') != competition:
                    continue
                for field in ('results', 'pending', 'upcoming'):
                    if field not in row:
                        continue
                    kept = [m for m in row[field] if (m[0], m[2]) != (home, away)]
                    if field == 'results' and len(kept) != len(row[field]) and kind != field:
                        raise ValueError('result regression')
                    row[field] = kept
            team['rounds'] = [r for r in team['rounds'] if any(r.get(k) for k in ('results', 'pending', 'upcoming'))]
            row = {'date': day, kind: [match]}
            if competition:
                row['competition'] = competition
            team['rounds'].append(row)
        if update.get('standings'):
            table = update['standings']
            header = table[0]
            if (len(table) < 2 or 'PJ' not in header or not {'G', 'Pts'}.intersection(header)
                    or len(table) < len(team.get('latestStandings') or [])
                    or any(not isinstance(row, list) or len(row) != len(header)
                           or not all(isinstance(x, (str, int)) for x in row) for row in table)):
                raise ValueError('incomplete table')
            team.update(latestStandings=table, standingsSource=source, standingsCheckedAt=str(checked),
                        standingsProvider=urlsplit(source).hostname)
        if update.get('matches'):
            team.update(source=source, checkedAt=str(checked))
        result['updatedAt'] = max(result['updatedAt'], str(checked))
    return result


if __name__ == '__main__':
    url = os.getenv('SPORTS_FEED')
    if not url or os.getenv('SPORTS_REUSE_APPROVED') != 'yes':
        print('Sports unchanged. No authorized feed configured.')
    elif not any(official(url, sport) for sport in ('football', 'basket')):
        raise ValueError('feed must be hosted by a federation')
    else:
        path = Path('sports.json')
        try:
            updated = merge(json.loads(path.read_text()), json.loads(fetch(url)))
        except Exception as error:
            print(f'::warning::Sports unchanged ({type(error).__name__})')
        else:
            save(path, updated)
