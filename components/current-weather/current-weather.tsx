import React, { FC } from "react";
import { Icon } from "@iconify/react";
import { motion } from "framer-motion";

import WeatherDetail from "../weather-detail";
import WeatherIcon from "../weather-icon";
import CurrentWeatherSkeleton from "./current-weather-skeleton";
import { getWeatherIconKind } from "@/utils/weather-utils";
import { formatWindSpeed } from "@/utils/units";
import { useWeatherContext } from "@/context-providers/weather-provider";
import { useAppContext } from "@/context-providers/application-provider";

const CurrentWeatherComponent: FC = () => {
  const { currentWeather, isLoading } = useWeatherContext();
  const { languageConfig, unit } = useAppContext();

  if (isLoading) {
    return <CurrentWeatherSkeleton />;
  }

  if (!currentWeather) {
    return (
      <section className="weather-card flex flex-col items-center justify-center p-8">
        <Icon className="mb-4 text-foreground/40" height={48} icon="lucide:cloud-off" width={48} />
        <p className="text-foreground/60">Weather data unavailable</p>
      </section>
    );
  }

  const { main, wind, weather } = currentWeather;
  const { displayTexts } = languageConfig;

  return (
    <motion.div animate={{ opacity: 1, scale: 1 }} initial={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.3 }}>
      <section className="weather-card p-6">
        <div className="flex items-center gap-5">
          <WeatherIcon {...getWeatherIconKind(weather[0].icon)} className="size-20 flex-none" />
          <div>
            <p className="text-6xl font-semibold leading-none tracking-tight tabular-nums">{Math.round(main.temp)}°</p>
            <p className="mt-2 text-lg capitalize leading-tight text-foreground/80">{weather[0].description}</p>
          </div>
        </div>

        <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-divider pt-5">
          <WeatherDetail label={displayTexts.feelsLike} value={`${Math.round(main.feels_like)}°`} />
          <WeatherDetail label={displayTexts.humidity} value={`${Math.round(main.humidity)}%`} />
          <WeatherDetail label={displayTexts.windSpeed} value={formatWindSpeed(wind.speed, unit)} />
          <WeatherDetail label={displayTexts.pressure} value={`${main.pressure} hPa`} />
        </dl>
      </section>
    </motion.div>
  );
};

export default CurrentWeatherComponent;
