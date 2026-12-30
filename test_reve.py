import json
from pathlib import Path
import unittest
from unittest.mock import patch

import update_reve as api


class Charging(unittest.TestCase):
    @patch.dict('os.environ',{'REVE_STATUS_WORKER':'0'})
    def test_partial_outage_and_recovery(self):
        def get(path,*args):
            if path.endswith('/status'):
                return {'evse_id':'a','status':'AVAILABLE'},1
            raise OSError(429)
        data=api.refresh(dict(cursor=dict(evseSeedAt=api.STAMP),points=[dict(id='a',station='one',plugs=[])]),get)
        self.assertEqual(data['points'][0]['checkedAt'],api.STAMP)
        def down(*args):
            raise OSError(503)
        self.assertEqual(api.refresh(data,down)['points'],data['points'])
        self.assertEqual(api.refresh(data,get)['points'][0]['status'],'AVAILABLE')

    @patch('builtins.print',new=lambda *a,**kw:None)
    @patch.dict('os.environ',{'REVE_STATUS_WORKER':'0'})
    def test_delayed_job_budget(self):
        def get(path,*args):
            if path.endswith('/status'):
                return {'evse_id':path.split('/')[1],'status':'UNKNOWN'},1
            return [],1
        data=dict(cursor=dict(evseSeedAt=api.STAMP,statusHour=api.STAMP[:13],statusCalls=2),
                  points=[dict(id=k,station='one',plugs=[]) for k in ['a','b']])
        data=api.refresh(data,get)
        self.assertEqual(data['cursor']['statusCalls'],4)
        self.assertTrue(all(x['checkedAt']==api.STAMP for x in data['points']))
        self.assertEqual(api.refresh(data,get)['cursor']['statusCalls'],4)
        for point in data['points']:
            point['checkedAt']='2020-01-01T00:00:00+00:00'
        self.assertEqual(api.refresh(data,get)['cursor']['statusCalls'],5)

    @patch('builtins.print',new=lambda *a,**kw:None)
    @patch.dict('os.environ',{'REVE_STATUS_WORKER':'0'})
    def test_hourly_distribution(self):
        def get(path,*args):
            if path.endswith('/status'):
                return {'evse_id':path.split('/')[1],'status':'UNKNOWN'},1
            return [],1
        data=dict(cursor=dict(evseSeedAt=api.STAMP),points=[dict(id=k,station='one',plugs=[]) for k in ['a','b']])
        for minute,expected in [(8,2),(23,3),(38,4),(53,5)]:
            now=api.NOW.replace(minute=minute)
            with patch.object(api,'NOW',now),patch.object(api,'STAMP',now.isoformat()):
                data=api.refresh(data,get)
                self.assertEqual(data['cursor']['statusCalls'],expected)
                self.assertTrue(all(now-api.datetime.fromisoformat(p['checkedAt'])<api.timedelta(minutes=20) for p in data['points']))

    def test_inventory(self):
        record = dict(id='sample', city='Vidreres', region='17', city_code='213',
                      coordinates=dict(latitude='41.79',longitude='2.78'),
                      evses=[dict(evse_id='sample',connectors=[dict(id='plug',standard='IEC_62196_T2',max_electric_power=22000)])])
        points={}
        api.integrate(points,[record,record])
        self.assertEqual(len(points),1)
        self.assertEqual(points['sample']['plugs'][0]['kw'],22)
        self.assertFalse(api.local(dict(record,city_code='999')))
        self.assertFalse(api.local(dict(city='Girona',region='17')))
        self.assertFalse(list(api.inventory([dict(record,coordinates={})])))

    def test_status(self):
        point=dict(id='test')
        with self.assertRaises(ValueError):
            api.status(point,lambda _: ({'evse_id':'test','operational_status':True},1))
        self.assertNotIn('status',point)
        api.status(point,lambda _: ({'evse_id':'test','status':'CHARGING'},1))
        self.assertEqual(point['status'],'CHARGING')
        self.assertRaises(ValueError,api.status,point,lambda _: ({'evse_id':'other','status':'AVAILABLE'},1))
        self.assertEqual(point['status'],'CHARGING')

    def test_prices(self):
        row={'tariffs':[dict(currency='EUR',elements=[dict(restrictions=dict(min_kwh=5),
             price_components=[dict(type='ENERGY',price=0.25,vat=21,step_size=1)])])]}
        price=api.rates(row)[0]
        self.assertTrue(price['restricted'])
        self.assertEqual(price['vat'],21)
        row['tariffs'][0]['currency']='USD'
        self.assertFalse(api.rates(row))

    @patch('builtins.print')
    def test_pagination_and_failure(self, _):
        cursor={}
        api.page_of('locations',cursor,lambda path,q:([{'id':'sample'}],2))
        self.assertEqual(cursor['locations'],2)
        self.assertRaises(ValueError,api.page_of,'locations',cursor,lambda path,q:([],2))
        self.assertEqual(cursor['locations'],2)
        api.page_of('locations',cursor,lambda path,q:([{'id':'sample'}],2))
        self.assertEqual(cursor['locations'],1)

    def test_snapshot(self):
        data=json.loads(Path('charging.json').read_text())
        self.assertEqual(data['schema'],1)
        self.assertEqual(len(data['points']),len({p['id'] for p in data['points']}))
        for p in data['points']:
            self.assertTrue(p['plugs'])
            self.assertTrue(41.70<p['lat']<41.87 and 2.64<p['lon']<2.91)
            self.assertIn(p.get('status','UNKNOWN'),api.STATE)
