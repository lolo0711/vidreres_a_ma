"""Small last-resort forecast copy for cold starts. Open-Meteo, CC BY 4.0."""
from datetime import datetime, timezone
from math import isfinite
from pathlib import Path
from urllib.request import urlopen
from zoneinfo import ZoneInfo
import json

MADRID = ZoneInfo('Europe/Madrid')
CURRENT = 'temperature_2m,wind_speed_10m,wind_gusts_10m,weather_code,apparent_temperature,relative_humidity_2m'
HOURLY = 'temperature_2m,precipitation_probability'
DAILY = 'weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,sunrise,sunset,daylight_duration,wind_speed_10m_max'
URL = ('https://api.open-meteo.com/v1/forecast?latitude=41.79&longitude=2.78'
       f'&current={CURRENT}&hourly={HOURLY}&daily={DAILY}&timezone=Europe%2FMadrid&forecast_days=7')


def validate(data):
    now = datetime.now(MADRID)
    day = str(now.date())
    if data['daily']['time'][0] != day or not data['current']['time'].startswith(day):
        raise ValueError('Old model')
    for key in CURRENT.split(','):
        if not isfinite(data['current'][key]):
            raise ValueError(key)
    for window, keys in [('hourly', HOURLY), ('daily', DAILY)]:
        expected = len(data[window]['time'])
        if (window == 'daily' and expected != 7) or (window == 'hourly' and expected < 144):
            raise ValueError('Incomplete series')
        for key in keys.split(','):
            series = data[window][key]
            if len(series) != expected:
                raise ValueError(key)
            for x in series:
                if key in ('sunrise','sunset'):
                    datetime.fromisoformat(x)
                elif not isfinite(x):
                    raise ValueError(key)


if __name__ == '__main__':
    try:
        with urlopen(URL,timeout=25) as response:
            data=json.load(response)
        validate(data)
        now=datetime.now(timezone.utc)
        record=dict(m=data,at=int(now.timestamp()*1000),source='Open-Meteo · CC BY 4.0')
        tmp=Path('forecast.tmp')
        tmp.write_text(json.dumps(record,ensure_ascii=False,allow_nan=False)+'\n')
        tmp.replace('forecast.json')
    except Exception as error:
        print(f'::warning::Open-Meteo unchanged ({type(error).__name__})')
