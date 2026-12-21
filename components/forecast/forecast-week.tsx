"use client";

import React, { FC, useMemo } from "react";
import { Icon } from "@iconify/react";
import { motion } from "framer-motion";

import ForecastSkeleton from "./forecast-skeleton";
import ForecastDay from "./forecast-day";
import { useWeatherContext } from "@/context-providers/weather-provider";
import { useAppContext } from "@/context-providers/application-provider";
import { getTemperatureRange } from "@/utils/weather-utils";

const ForecastWeek: FC = () => {
  const { forecast, isLoading } = useWeatherContext();
  const { languageConfig } = useAppContext();
  const range = useMemo(() => (forecast?.length ? getTemperatureRange(forecast) : null), [forecast]);

  if (isLoading) {
    return <ForecastSkeleton />;
  }

  if (!forecast || forecast.length === 0 || !range) {
    return (
      <section className="weather-card flex flex-col items-center justify-center p-8">
        <Icon className="mb-4 text-foreground/40" height={48} icon="lucide:calendar-x" width={48} />
        <p className="text-foreground/60">Forecast data unavailable</p>
      </section>
    );
  }

  return (
    <section className="weather-card px-6 pb-3 pt-5">
      <h2 className="font-mono text-sm text-foreground/60">
        {languageConfig.displayTexts.weatherForecastHeader.replace("{days}", forecast.length.toString())}
      </h2>
      <ol className="mt-1">
        {forecast.map((forecastItem, index) => (
          <motion.li
            key={forecastItem.dt}
            animate={{ opacity: 1, y: 0 }}
            className="border-t border-divider first:border-t-0"
            initial={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.3, delay: index * 0.05 }}
          >
            <ForecastDay day={forecastItem} range={range} />
          </motion.li>
        ))}
      </ol>
    </section>
  );
};

export default ForecastWeek;
