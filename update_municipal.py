"""Update independent public snapshots. Run from repository root."""
import hashlib
import html
import json
import re
import time
import urllib.request
import xml.etree.ElementTree as ET
from datetime import date, datetime
from email.utils import parsedate_to_datetime
from pathlib import Path
from urllib.parse import urljoin, urlsplit
from zoneinfo import ZoneInfo

ZONE = ZoneInfo("Europe/Madrid")
TODAY = datetime.now(ZONE).date()
CITY = "https://vidreres.cat/"
JOBS = "https://ocupacio.selva.cat/"
MONTHS = "Gener Febrer Març Abril Maig Juny Juliol Agost Setembre Octubre Novembre Desembre".split()
PHONES = ["972875666", "972851515", "972850575", "972875009"]


def fetch(url):
    req = urllib.request.Request(url, headers={"User-Agent": "Vidreres-a-ma/0.78"})
    with urllib.request.urlopen(req, timeout=18) as response:
        if urlsplit(response.url).hostname not in (urlsplit(url).hostname, "www.vidreres.cat"):
            raise ValueError("unexpected redirect")
        raw = response.read(4000001)
        if len(raw) > 4000000:
            raise ValueError("oversized response")
        return raw.decode("utf-8")


def clean(value):
    return " ".join(html.unescape(re.sub("<[^>]+>", " ", value)).split())


def municipal(url):
    return url.startswith((CITY, "https://www.vidreres.cat/"))


def news():
    root = ET.fromstring(fetch(CITY + "feed/"))
    items = {}
    for item in root.findall("./channel/item")[:20]:
        url = item.findtext("link", "")
        title = clean(item.findtext("title", ""))
        day = parsedate_to_datetime(item.findtext("pubDate")).astimezone(ZONE).date()
        if municipal(url) and title and day <= TODAY:
            items[url] = dict(title=title, url=url, date=day.isoformat())
    return list(items.values())


def agenda():
    data = json.loads(fetch(CITY + "wp-json/tribe/events/v1/events?per_page=50&start_date=" + TODAY.isoformat()))
    items = {}
    for event in data["events"]:
        start, end = [datetime.strptime(event[k], "%Y-%m-%d %H:%M:%S") for k in ("start_date", "end_date")]
        url, title = event["url"], clean(event["title"])
        if not municipal(url) or not title or end < start or end.date() < TODAY:
            continue
        venue = event.get("venue") or {}
        row = dict(date=str(start.date()), end=str(end.date()), title=title,
                   url=url, place=clean(venue.get("venue", "")), time="")
        if not event.get("all_day"):
            row.update(time=start.strftime("%H:%M"), endTime=end.strftime("%H:%M"))
        items[url, start] = row
    return list(items.values())


COFGI = 'https://www.cofgi.org/farmacies/farmacies-de-guardia'


def college91(page, today):
    if not re.search(r'GUÀRDIA DEL DIA\s+' + today.strftime('%d/%m/%Y'), clean(page).upper()):
        dates=re.findall(r'\b\d{2}/\d{2}/\d{4}\b',clean(page))
        raise ValueError(f'date {dates[:2]}, {page.lower().count("<tr")} rows')
    rows = []
    total = 0
    for tr in re.findall(r'<tr\b[^>]*>(.*?)</tr>', page, re.I | re.S):
        cells = [clean(c) for c in re.findall(r'<td\b[^>]*>(.*?)</td>', tr, re.I | re.S)]
        while cells and not cells[-1]:
            cells.pop()
        if len(cells) < 3:
            continue
        name, town, hours = cells[:3]
        town = town.upper()
        times = re.findall(r'(?:[01]\d|2[0-3]):[0-5]\d', hours)
        if len(times) == 2:
            total += 1
        if town not in ('VIDRERES','SILS','SANTA COLOMA DE FARNERS'):
            continue
        phone = re.sub(r'\D','',cells[5] if len(cells)>=6 else cells[-1])
        if phone.startswith('34') and len(phone)==11:
            phone=phone[2:]
        if len(times)!=2 or len(cells)<5 or len(phone)!=9 or not name:
            raise ValueError('incomplete')
        rows.append(dict(name=name,town=town,start=times[0],end=times[1],address=cells[4] if len(cells)>=6 else cells[-2],phone=phone))
    if total < 12 or not rows:
        raise ValueError(f'partial {total} regional rows, {len(rows)} matches')
    return dict(date=str(today),source=COFGI,rows=rows)


def update_college91(data):
    try:
        current=college91(fetch(COFGI), TODAY)
    except Exception as error:
        reason=str(error)[:85] if type(error)==ValueError else type(error).__name__
        print(f'::warning::COFGI {reason} · preserving previous day')
        return
    old=data.get('daily91',{})
    if old and old['date']<current['date']:
        data['previous91']=old
    data['daily91']=current
    print(f"::notice::COFGI {current['date']} · {len(current['rows'])} verified shifts")


def guard_calendar(page, today):
    """Only import annual tables whose year and daytime service can be identified."""
    if not re.search(r"\b0?9[:.]00\s*(?:a|[-–])\s*21[:.]00\b", clean(page), re.I):
        raise ValueError("unverified hours")
    tables = list(re.finditer(r"<table\b[^>]*>.*?</table>", page, re.S | re.I))
    if not tables:
        tables = [re.match(r".*", page, re.S)]
    tables = [t for t in tables if any(phone in re.sub(r"\D", "", clean(t[0])) for phone in PHONES)]
    candidates = {}
    for table in tables:
        body = table[0]
        headings = re.findall(r"<h[1-6]\b[^>]*>(.*?)</h[1-6]>", page[:table.start()], re.S | re.I)
        header = re.findall(r"<(?:caption|thead|th)\b[^>]*>(.*?)</(?:caption|thead|th)>", body, re.S | re.I)
        title = clean(headings[-1]) if headings else ''
        if not re.search(r'farm[àa]ci|gu[àa]rd', title, re.I):
            title = ''
        years = set(re.findall(r'\b20\d{2}\b', clean(' '.join(header))+' '+title))
        # The unlabelled table was independently checked for 2026 only.
        undated = not years
        if undated and today.year == 2026 and len(tables)==1:
            years = {'2026'}
        if len(years)!=1:
            raise ValueError("ambiguous calendar year")
        year = int(years.pop())
        if year not in (today.year,today.year+1):
            continue
        shifts = {}
        seen = set()
        for tr in re.findall(r"<tr\b[^>]*>(.*?)</tr>", body, re.S | re.I):
            row = clean(tr)
            ids = [i for i,phone in enumerate(PHONES) if re.search(r'(?<!\d)'+r'[\s.\-]*'.join(phone)+r'(?!\d)',row)]
            if not ids:
                continue
            if len(ids)!=1:
                raise ValueError("ambiguous pharmacy")
            for month, name in enumerate(MONTHS,1):
                for match in re.finditer(r'\b'+name+r"\s*:\s*(\d{1,2}(?:(?:\s*[,;]\s*|\s+i\s+)\d{1,2})*)(?!\d)",row,re.I):
                    for n in re.findall(r'\d+',match[1]):
                        day = date(year,month,int(n)).isoformat()
                        shifts.setdefault(day,set()).add(ids[0])
                        seen.add(ids[0])
        if len(seen)!=4 or len(shifts)<50 or len({d[:7] for d in shifts})!=12 or year in candidates:
            raise ValueError("incomplete or duplicate annual calendar")
        candidates[year] = {d:sorted(ids) for d,ids in shifts.items()}
        if undated:
            stored=json.loads(Path("municipal.json").read_text())["guards"]
            if candidates[year]!={d:v for d,v in stored.items() if d.startswith("2026-")}:
                raise ValueError("changed calendar without explicit year")
    if today.year not in candidates:
        raise ValueError("missing current calendar")
    return dict(sorted((d,ids) for days in candidates.values() for d,ids in days.items()))


def guards():
    return guard_calendar(fetch(CITY + "farmacies-de-guardia/"), TODAY)


def update_guards(data):
    data['guardsChecked'] = str(TODAY)
    try:
        values = guards()
    except Exception as error:
        data['guardsStatus'] = 'unverified' if isinstance(error,ValueError) else 'fetch_error'
        print(f"::warning::guards {data['guardsStatus']} ({type(error).__name__}) · preserving prior calendar")
        return
    data.update(guards=values,guardsStatus='ok',guardsUpdated=str(TODAY))
    print(f"::notice::guards · {len(values)} dates through {max(values)}")


def job(url, page):
    text = clean(page)
    dates = re.search(r"Data inici inscripcions\s*(\d+/\d+/\d+)\s*Data fi inscripcions\s*(\d+/\d+/\d+)", text)
    title = re.search(r"<h1\b[^>]*>(.*?)</h1>", page, re.I | re.S)
    count = re.search(r"Vacants\s+(\d+)", text)
    if not (dates and title and count):
        return
    start, end = [datetime.strptime(v, "%d/%m/%Y").date() for v in dates.groups()]
    area = re.search(r"\b(?:a|de|a la població de) (Vidreres|Sils|Maçanet de la Selva|Lloret de Mar|Caldes de Malavella)\b", text.split("Descripció")[-1].split("Vacants")[0])
    if not area or not start <= TODAY <= end or not 1 <= int(count[1]) <= 10000:
        return
    place = area[1]
    contract = re.search(r"(?:Durada contracte|Contracte:)\s*(Indefinit|Temporal)\b", text, re.I)
    hours = re.search(r"Horari:\s*([^:]{1,140}?)(?= Salari:| Tasques)", text)
    pay = re.search(r"Salari:\s*([\d.,]+)\s*€\s*bruts/(any|mes)\b", text, re.I)
    shift = re.search(r"Jornada (completa|parcial)", hours[1], re.I) if hours else None
    published = re.search(r"Publicada: [^,]+, (\d+) (?:de |d[’'])(\w+) de (\d{4})", text)
    if not published:
        return
    month = MONTHS.index(published[2].capitalize())+1
    publication = date(int(published[3]), month, int(published[1]))
    if publication > TODAY or publication > end:
        return
    name = clean(title[1])
    if not name or len(name) > 200:
        return
    return dict(id="selva-" + hashlib.sha256(url.encode()).hexdigest()[:16],
                title=[name]*2, place=place, area="local" if place == "Vidreres" else "near",
                sector="health" if "sociosanitària" in name.lower() else "other",
                shift=("full" if shift[1].lower() == "completa" else "part") if shift else "unknown",
                contract={"indefinit": "permanent", "temporal": "temporary"}.get(contract[1].lower() if contract else "", "unknown"),
                salary=pay[1] if pay else "", salaryUnit=("year" if pay[2].lower() == "any" else "month") if pay else "unknown",
                published=str(publication), ends=str(end),
                vacancies=int(count[1]), url=url, summary=[hours[1]]*2 if hours else ["Consulta la fitxa", "Consulta la ficha"])


def offers(old):
    urls = dict.fromkeys(urljoin(JOBS, path) for path in re.findall(
        r"""href=["']((?:https://ocupacio\.selva\.cat)?/oferta/[a-z0-9-]+)["']""", fetch(JOBS+"ofertas/")))
    rows = {x["url"]: x for x in old if x["ends"] >= str(TODAY)}
    added = 0
    for url in list(urls)[:20]:
        if url in rows:
            continue
        time.sleep(1)
        try:
            row = job(url, fetch(url))
        except (ValueError, OSError):
            print("::warning::Could not parse an individual offer")
            continue
        if row:
            rows[url] = row
            added += 1
    if not urls:
        raise ValueError("no offer links")
    return list(rows.values()), added


def save(path, data):
    tmp = path.with_suffix(".tmp")
    tmp.write_text(json.dumps(data, ensure_ascii=False, indent=2)+"\n")
    tmp.replace(path)


def merge_agenda(values, previous):
    def identity(event):
        title = re.sub(r"\b(obra|de)\b", " ", event["title"].casefold())
        return event["date"], " ".join(title.split())
    current = {identity(x): x for x in values}
    for old in previous:
        if "/wp-content/" not in old["url"] or old["date"] < str(TODAY):
            continue
        row = current.get(identity(old))
        if row is None:
            values.append(old)
        else:
            if old.get("es"):
                row["es"] = old["es"]
            if " / " in old["time"] and row["time"] in old["time"].split(" / "):
                row["time"] = old["time"]
                row["programme"] = old["url"]
    return sorted(values, key=lambda x: (x["date"], x["time"]))


def main():
    path = Path("municipal.json")
    data = json.loads(path.read_text())
    update_guards(data)
    update_college91(data)
    for source in (news, agenda):
        key = source.__name__
        try:
            values = source()
            if not values:
                raise ValueError("empty response")
            if key == "agenda":
                values = merge_agenda(values, data.get("programme", data[key]))
            data[key] = values
            data[key+"Updated"] = str(TODAY)
        except Exception as error:
            print(f"::warning::{key} unchanged ({type(error).__name__})")
    save(path, data)
    path = Path("jobs.json")
    data = json.loads(path.read_text())
    try:
        rows, added = offers(data["offers"])
        if added or rows != data["offers"]:
            save(path, dict(data, offers=rows, updatedAt=str(TODAY)))
    except Exception as error:
        print(f"::warning::jobs unchanged ({type(error).__name__})")


if __name__ == "__main__":
    main()
