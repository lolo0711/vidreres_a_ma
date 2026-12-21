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


def guards():
    # The published table has no year per row. Never roll it into a new year.
    if TODAY.year != 2026:
        raise ValueError("verify new calendar year before enabling")
    page = fetch(CITY + "farmacies-de-guardia/")
    if not re.search(r"9:00 a 21:00", clean(page)):
        raise ValueError("check hours")
    shifts = {}
    seen = set()
    for tr in re.findall(r"<tr\b[^>]*>(.*?)</tr>", page, re.S | re.I):
        row = clean(tr)
        for i, phone in enumerate(PHONES):
            if phone not in row:
                continue
            seen.add(i)
            for month, name in enumerate(MONTHS, 1):
                match = re.search(name + r"\s*:\s*(\d+(?:\s*,\s*\d+)*)", row, re.I)
                if match:
                    for n in match[1].split(","):
                        day = str(date(2026, month, int(n)))
                        shifts.setdefault(day, []).append(i)
    if len(seen) != 4 or len(shifts) < 50 or not any(d.startswith("2026-12") for d in shifts):
        raise ValueError("incomplete calendar")
    return dict(sorted(shifts.items()))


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
    for source in (news, agenda, guards):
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
