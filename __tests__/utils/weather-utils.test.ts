import { WeatherCondition } from "@/enums/weather-condition";
import { ForecastListItem } from "@/types/weather";
import { getRangeBar, getTemperatureRange, getWeatherIconKind } from "@/utils/weather-utils";

const day = (min: number, max: number) => ({ main: { temp_min: min, temp_max: max } }) as ForecastListItem;

describe("getWeatherIconKind", () => {
  it.each([
    ["01d", WeatherCondition.Clear, false],
    ["01n", WeatherCondition.Clear, true],
    ["02n", WeatherCondition.PartlyCloudy, true],
    ["03d", WeatherCondition.Clouds, false],
    ["04n", WeatherCondition.Clouds, true],
    ["09d", WeatherCondition.Rain, false],
    ["10n", WeatherCondition.Rain, true],
    ["11d", WeatherCondition.Thunderstorm, false],
    ["13d", WeatherCondition.Snow, false],
    ["50n", WeatherCondition.Mist, true],
  ])("maps %s to %s (night: %s)", (code, condition, isNight) => {
    expect(getWeatherIconKind(code)).toEqual({ condition, isNight });
  });

  it("falls back to clouds for an unknown code", () => {
    expect(getWeatherIconKind("99d")).toEqual({ condition: WeatherCondition.Clouds, isNight: false });
  });
});

describe("getTemperatureRange", () => {
  it("spans the lowest low and highest high", () => {
    expect(getTemperatureRange([day(7, 10), day(4, 8), day(9, 13)])).toEqual({ min: 4, max: 13 });
  });
});

describe("getRangeBar", () => {
  it("places the day's low and high on the range as percentages", () => {
    expect(getRangeBar(day(5, 10), { min: 0, max: 20 })).toEqual({ left: 25, width: 25 });
  });

  it("does not divide by zero when every day has the same temperature", () => {
    expect(getRangeBar(day(8, 8), { min: 8, max: 8 })).toEqual({ left: 0, width: 0 });
  });
});
