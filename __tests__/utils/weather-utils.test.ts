import { WeatherCondition } from "@/enums/weather-condition";
import { getWeatherIconKind } from "@/utils/weather-utils";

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
