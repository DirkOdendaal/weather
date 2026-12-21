"use client";

import { useAppContext } from "@/context-providers/application-provider";
import { ForecastListItem } from "@/types/weather";
import { TemperatureRange } from "@/types/weather-icon";
import { getFormattedDate, getFormattedWeekday } from "@/utils/utils";
import { getRangeBar, getWeatherIconKind } from "@/utils/weather-utils";
import { Tooltip } from "@heroui/react";
import { FC } from "react";

import WeatherIcon from "../weather-icon";

/** Forecast data is per calendar day, so format it in UTC to keep the date the API meant. */
const FORECAST_TIME_ZONE = "UTC";

const ForecastDay: FC<{
  day: ForecastListItem;
  range: TemperatureRange;
}> = ({ day, range }) => {
  const { languageConfig } = useAppContext();
  const { displayTexts, languageCode } = languageConfig;
  const bar = getRangeBar(day, range);

  return (
    <div className="grid grid-cols-[minmax(0,1fr)_2rem_2.5rem_2.5rem_minmax(3rem,1fr)_2.5rem] items-center gap-2 py-3 sm:grid-cols-[minmax(9rem,1.2fr)_2.25rem_3rem_3rem_minmax(5rem,1.5fr)_3rem] sm:gap-4">
      <div className="min-w-0">
        <p className="font-medium">
          <span className="hidden sm:inline">{getFormattedDate(day.dt, languageCode, FORECAST_TIME_ZONE)}</span>
          <span className="capitalize sm:hidden">{getFormattedWeekday(day.dt, languageCode, FORECAST_TIME_ZONE)}</span>
        </p>
        <p className="sr-only truncate text-sm capitalize text-foreground/60 sm:not-sr-only">
          {day.weather[0].description}
        </p>
      </div>

      <WeatherIcon {...getWeatherIconKind(day.weather[0].icon)} className="size-8" />

      <Tooltip content={displayTexts.possibilityOfPrecipitation}>
        <span className="text-right font-mono text-sm tabular-nums text-foreground/60">
          <span className="sr-only">{displayTexts.possibilityOfPrecipitation}: </span>
          {day.pop}%
        </span>
      </Tooltip>

      <Tooltip content={displayTexts.minTemperature}>
        <span className="text-right font-mono tabular-nums text-foreground/70">
          <span className="sr-only">{displayTexts.minTemperature}: </span>
          {Math.round(day.main.temp_min)}°
        </span>
      </Tooltip>

      <span aria-hidden="true" className="forecast-track">
        <span className="forecast-bar" style={{ left: `${bar.left}%`, width: `${bar.width}%` }} />
      </span>

      <Tooltip content={displayTexts.maxTemperature}>
        <span className="font-mono tabular-nums">
          <span className="sr-only">{displayTexts.maxTemperature}: </span>
          {Math.round(day.main.temp_max)}°
        </span>
      </Tooltip>
    </div>
  );
};

export default ForecastDay;
