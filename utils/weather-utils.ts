import { WeatherCondition } from "@/enums/weather-condition";
import { Forecast, ForecastListItem } from "@/types/weather";
import { CelestialShape, LineSegment, RangeBar, TemperatureRange, WeatherIconKind } from "@/types/weather-icon";

const CONDITION_BY_ICON_CODE: Record<string, WeatherCondition> = {
  "01": WeatherCondition.Clear,
  "02": WeatherCondition.PartlyCloudy,
  "03": WeatherCondition.Clouds,
  "04": WeatherCondition.Clouds,
  "09": WeatherCondition.Rain,
  "10": WeatherCondition.Rain,
  "11": WeatherCondition.Thunderstorm,
  "13": WeatherCondition.Snow,
  "50": WeatherCondition.Mist,
};

const NIGHT_SUFFIX = "n";

/**
 * Turns an OpenWeather icon code (e.g. "10d", "02n") into the icon to draw.
 * Unknown codes fall back to clouds.
 */
export const getWeatherIconKind = (iconCode: string): WeatherIconKind => ({
  condition: CONDITION_BY_ICON_CODE[iconCode.slice(0, 2)] ?? WeatherCondition.Clouds,
  isNight: iconCode.endsWith(NIGHT_SUFFIX),
});

/** Lowest and highest temperature across the forecast. */
export const getTemperatureRange = (forecast: Array<ForecastListItem>): TemperatureRange => ({
  min: Math.min(...forecast.map((day) => day.main.temp_min)),
  max: Math.max(...forecast.map((day) => day.main.temp_max)),
});

/** Where a day's low–high bar sits on the forecast's temperature scale, in percent. */
export const getRangeBar = (day: ForecastListItem, range: TemperatureRange): RangeBar => {
  const span = range.max - range.min || 1;

  return {
    left: ((day.main.temp_min - range.min) / span) * 100,
    width: ((day.main.temp_max - day.main.temp_min) / span) * 100,
  };
};

/** Evenly spaced rays around the sun, from just outside its disc outwards. */
export const getSunRays = ({ cx, cy, rays }: CelestialShape, count: number): Array<LineSegment> =>
  Array.from({ length: count }, (_, i) => {
    const angle = (i / count) * 2 * Math.PI;

    return {
      x1: cx + Math.cos(angle) * rays.inner,
      y1: cy + Math.sin(angle) * rays.inner,
      x2: cx + Math.cos(angle) * rays.outer,
      y2: cy + Math.sin(angle) * rays.outer,
    };
  });

export const aggregateForecastByDay = (forecast: Forecast): Array<ForecastListItem> => {
  const days: Record<string, Array<ForecastListItem>> = {};

  forecast.list.forEach((item) => {
    const date = new Date(item.dt * 1000).toISOString().split("T")[0];

    if (!days[date]) days[date] = [];
    days[date].push(item);
  });

  const today = new Date();
  const todayStr = today.toISOString().split("T")[0];

  return Object.entries(days)
    .filter(([date]) => date !== todayStr)
    .map(([_date, items]) => {
      const main = {
        temp_min: Math.min(...items.map((i) => i.main.temp_min)),
        temp_max: Math.max(...items.map((i) => i.main.temp_max)),
        temp: items[Math.floor(items.length / 2)].main.temp, // median temp
        feels_like: items[Math.floor(items.length / 2)].main.feels_like,
        pressure: items[Math.floor(items.length / 2)].main.pressure,
        sea_level: items[Math.floor(items.length / 2)].main.sea_level,
        grnd_level: items[Math.floor(items.length / 2)].main.grnd_level,
        humidity: Math.round(items.reduce((sum, i) => sum + i.main.humidity, 0) / items.length),
      };

      return {
        ...items[0],
        dt: items[0].dt,
        main,
        weather: items[0].weather,
        pop: Math.round((items.reduce((sum, i) => sum + (i.pop ?? 0), 0) / items.length) * 100), // average pop as percent
        dt_txt: items[0].dt_txt,
      };
    });
};
