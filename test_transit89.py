import io
import unittest
from datetime import date
from zipfile import ZipFile

from transit89 import compile_feed


class Timetable(unittest.TestCase):
    def test_calendar_and_local_time(self):
        with ZipFile(io.BytesIO(), 'w') as archive:
            for name, body in {
                'agency': 'agency_name\nOperator',
                'routes': 'route_id,route_type,route_short_name\nr,3,L',
                'stops': 'stop_id,stop_name\na,Start\nb,Local\nc,End',
                'trips': 'route_id,trip_id,service_id\nr,t,s',
                'calendar': 'service_id,start_date,end_date,monday,tuesday,wednesday,thursday,friday,saturday,sunday\ns,20261224,20261227,1,1,1,1,1,0,0',
                'calendar_dates': 'service_id,date,exception_type\ns,20261225,2\ns,20261226,1',
                'stop_times': 'trip_id,stop_id,stop_sequence,arrival_time,departure_time\nt,c,3,08:00:00,08:00:00\nt,a,1,07:00:00,07:00:00\nt,b,2,07:29:00,07:30:00'
            }.items():
                archive.writestr(name+'.txt',body)
            trip, = compile_feed(archive,['b'],date(2026,12,24))
            self.assertEqual(trip['dates'],['2026-12-24','2026-12-26'])
            self.assertEqual(trip['calls'][1][:3],['Local',True,'07:30:00'])
            with self.assertRaises(ValueError):
                list(compile_feed(archive,['unknown'],date(2026,12,24)))
