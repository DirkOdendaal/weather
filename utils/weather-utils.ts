import { WeatherCondition } from "@/enums/weather-condition";
import { Forecast, ForecastListItem } from "@/types/weather";
import { CelestialShape, LineSegment, WeatherIconKind } from "@/types/weather-icon";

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

export const getWeatherIcon = (condition: string): string => {
  const iconMap: Record<string, string> = {
    "01d": "wi:day-sunny",
    "01n": "wi:moon-alt-new",
    "02d": "wi:forecast-io-partly-cloudy-day",
    "02n": "wi:forecast-io-partly-cloudy-night",
    "03d": "wi:forecast-io-partly-cloudy-night",
    "03n": "wi:forecast-io-partly-cloudy-night",
    "04d": "wi:cloudy",
    "04n": "wi:cloudy",
    "09d": "wi:wu-rain",
    "09n": "wi:wu-rain",
    "10d": "wi:day-rain",
    "10n": "wi:night-alt-rain",
    "11d": "wi:day-thunderstorm",
    "11n": "wi:night-alt-thunderstorm",
    "13d": "wi:snowflake-cold",
    "13n": "wi:snowflake-cold",
    "50d": "wi:fog",
    "50n": "wi:fog",
  };

  return iconMap[condition] || "lucide:cloud";
};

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
