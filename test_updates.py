import json
import unittest
from datetime import date
from pathlib import Path
from unittest.mock import patch

import update_municipal as app


class Updates(unittest.TestCase):
    def test_cofgi_day(self):
        row='<tr><td>Nom</td><td>VIDRERES</td><td>09:00 - 21:00</td><td></td><td>Zona</td><td>972875009</td><td></td></tr>'
        page='GUÀRDIA DEL DIA 01/01/2027'+row+row.replace('VIDRERES','ALTRE')*15
        self.assertEqual(len(app.college91(page,date(2027,1,1))['rows']),1)
        with self.assertRaises(ValueError):
            app.college91(page,date(2027,1,2))
        with self.assertRaises(ValueError):
            app.college91('GUÀRDIA DEL DIA 01/01/2027'+row,date(2027,1,1))

    def test_release(self):
        for path in Path(".").glob("*.json"):
            json.loads(path.read_text())
        version = json.loads(Path("version.json").read_text())["version"]
        self.assertIn(f"VERSION='{version}'", Path("index.html").read_text())
        self.assertIn("vidreres-v"+version.replace(".", ""), Path("sw.js").read_text())

    def test_teams(self):
        sports = json.loads(Path("sports.json").read_text())
        self.assertEqual({c["sport"] for c in sports["clubs"]}, {"football", "basket", "futsal"})
        for club in sports["clubs"]:
            ids = set()
            for team in club["teams"]:
                self.assertNotIn(team["id"], ids)
                ids.add(team["id"])
                for row in team["rounds"]:
                    date.fromisoformat(row["date"])
                    for home, score, away in row.get("results", []):
                        self.assertRegex(score, r"^\d+\s*[-–]\s*\d+$")
                        self.assertTrue(home and away)

    def test_data(self):
        data = json.loads(Path("municipal.json").read_text())
        for row in data["news"]+data["agenda"]:
            self.assertTrue(app.municipal(row["url"]))
            date.fromisoformat(row["date"])
        for day, ids in data["guards"].items():
            date.fromisoformat(day)
            self.assertTrue(ids and set(ids) <= set(range(4)))
        jobs = json.loads(Path("jobs.json").read_text())["offers"]
        for key in ("url", "id"):
            self.assertEqual(len(jobs), len({row[key] for row in jobs}))
        for row in jobs:
            self.assertLessEqual(date.fromisoformat(row["published"]), date.fromisoformat(row["ends"]))
            self.assertRegex(row["url"], r"^https://ocupacio\.selva\.cat/oferta/[a-z0-9-]+$")

    @patch.object(app, "TODAY", date(2026, 12, 21))
    def test_job(self):
        text = """<h1>Test</h1> Publicada: divendres, 18 de desembre de 2026 Data inici inscripcions 18/12/2026
        Data fi inscripcions 29/01/2027 Descripció a Vidreres.
        Vacants 2 Contracte: Indefinit Horari: Jornada completa Salari: """
        url = app.JOBS+"oferta/test"
        self.assertEqual(app.job(url, text)["vacancies"], 2)
        self.assertIsNone(app.job(url, text.replace("29/01/2027", "20/12/2026")))
        self.assertIsNone(app.job(url, text.replace("Vidreres", "Barcelona")))

    @patch.object(app, "fetch", side_effect=TimeoutError)
    @patch.object(app, "save")
    def test_failure(self, save, fetch):
        with patch("builtins.print"):
            app.main()
        for call in save.call_args_list:
            path, data = call.args
            original=json.loads(path.read_text())
            if path.name=='municipal.json':
                original.update(guardsStatus='fetch_error',guardsChecked=str(app.TODAY))
            self.assertEqual(original, data)

    @patch.object(app, "fetch")
    def test_news(self, fetch):
        item = "<item><title>A</title><link>https://vidreres.cat/a/</link><pubDate>Fri, 18 Dec 2020 18:00:00 +0000</pubDate></item>"
        fetch.return_value = "<rss><channel>"+item*2+item.replace("vidreres.cat","example.com")+"</channel></rss>"
        self.assertEqual(len(app.news()), 1)

    @patch.object(app, "TODAY", date(2026, 12, 21))
    @patch.object(app, "fetch")
    def test_agenda(self, fetch):
        event = dict(start_date="2026-12-21 18:00:00", end_date="2026-12-21 19:30:00",
                     title="Test", url=app.CITY+"agenda/test")
        fetch.return_value = json.dumps(dict(events=[event, event, dict(event,url="http://example.org")]))
        result = app.agenda()
        self.assertEqual(len(result), 1)
        self.assertEqual(result[0]["endTime"], "19:30")

    @patch.object(app, "TODAY", date(2026, 12, 21))
    @patch.object(app, "fetch")
    def test_guard(self, fetch):
        fetch.return_value = "9:00 a 21:00<caption>Guàrdies 2026</caption>"+"".join(
            "<tr><td>"+phone+"</td><td>"+"<br>".join(f"{month}: {i+1}, 25" for month in app.MONTHS)+"</td></tr>"
            for i, phone in enumerate(app.PHONES))
        self.assertEqual(app.guards()["2026-12-25"], [0, 1, 2, 3])
        fetch.return_value=fetch.return_value.replace("2026","")
        self.assertRaises(ValueError, app.guards)
        fetch.return_value = "9:00 a 21:00"
        self.assertRaises(ValueError, app.guards)

    def test_guard_year_and_validation(self):
        rows="".join("<tr><td>"+' '.join(phone)+"</td><td>"+"<br>".join(
            f"{month}: {i+1}, 25" for month in app.MONTHS)+"</td></tr>"
            for i,phone in enumerate(app.PHONES))
        page="09.00 a 21.00<table><caption>Guàrdies 2027</caption>"+rows+"</table>"
        self.assertEqual(app.guard_calendar(page,date(2027,1,1))["2027-01-01"],[0])
        for bad in [page.replace('2027',''),page.replace('2027','2026'),
                    page.replace('Febrer: 1','Febrer: 31'),page.replace('21.00','22.00')]:
            self.assertRaises(ValueError,app.guard_calendar,bad,date(2027,1,1))
        data={'guards':{'2026-12-27':[3]},'guardsUpdated':'2026-12-27'}
        with patch.object(app,'guards',side_effect=ValueError),patch('builtins.print'):
            app.update_guards(data)
        self.assertEqual(data['guardsStatus'],'unverified')
        self.assertEqual(data['guards'],{'2026-12-27':[3]})

    def test_standings_have_their_own_revision(self):
        from sports_import import merge
        old=json.loads(Path('sports.json').read_text())
        club=old['clubs'][0]
        team=club['teams'][0]
        team.update(checkedAt='2026-10-10',standingsCheckedAt='2026-10-01',latestStandings=[])
        change=dict(club=club['name'],id=team['id'],checkedAt='2026-10-05',
                    source='https://www.fcf.cat/',standings=[['PJ','Pts'],[2,3]])
        feed=dict(season=old['season'],updates=[change])
        merged=merge(old,feed)
        self.assertEqual(merged['clubs'][0]['teams'][0]['checkedAt'],'2026-10-10')
        change['checkedAt']='2026-10-04'
        self.assertRaises(ValueError,merge,merged,feed)

    def test_sport_updates(self):
        from sports_import import merge
        old = json.loads(Path("sports.json").read_text())
        club = old['clubs'][0]
        team = club['teams'][0]
        row = next(r for r in team['rounds'] if r.get('results'))
        match = row['results'][0]
        update = dict(club=club['name'], id=team['id'], checkedAt=old['updatedAt'],
                      source='https://www.fcf.cat/', matches=[dict(date=row['date'], kind='results', match=match)])
        feed = dict(season=old['season'], updates=[update])
        merged = merge(old, feed)
        rows = merged['clubs'][0]['teams'][0]['rounds']
        self.assertNotIn("resultsChangedAt", merged["clubs"][0]["teams"][0])
        update["matches"][0]["match"] = [match[0], "99-98", match[2]]
        self.assertEqual(merge(old, feed)["clubs"][0]["teams"][0]["resultsChangedAt"], old["updatedAt"])
        self.assertEqual(sum(match in r.get('results', []) for r in rows if r['date'] == row['date']), 1)
        update['matches'][0]['match'] = [match[0], '???', match[2]]
        self.assertRaises(ValueError, merge, old, feed)
        update['source'] = 'https://example.com'
        self.assertRaises(ValueError, merge, old, feed)

    def test_reschedule86(self):
        from sports_import import merge
        old=json.loads(Path('sports.json').read_text())
        club=old['clubs'][0]
        team=club['teams'][0]
        team['rounds']=[dict(date='2027-01-01',upcoming=[['A','10:00','B']])]
        fixture=dict(previousDate='2027-01-01',date='2027-01-02',kind='pending',match=['A','11:30','B'])
        update=dict(club=club['name'],id=team['id'],checkedAt=old['updatedAt'],source='https://www.fcf.cat/',matches=[fixture])
        feed=dict(season=old['season'],updates=[update])
        new=merge(old,feed)['clubs'][0]['teams'][0]
        self.assertEqual(len(new['rounds']),1)
        self.assertEqual(new['rounds'][0]['date'],'2027-01-02')
        fixture['previousDate']='2027-02-01'
        self.assertRaises(ValueError,merge,old,feed)
