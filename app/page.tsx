"use client";

import CurrentWeatherComponent from "@/components/current-weather/current-weather";
import ForecastWeek from "@/components/forecast/forecast-week";
import Navbar from "@/components/navbar";
import { useAppContext } from "@/context-providers/application-provider";
import { useWeatherContext } from "@/context-providers/weather-provider";
import { getFormattedDate } from "@/utils/utils";
import { Skeleton } from "@heroui/react";
import { motion } from "framer-motion";
import React from "react";

const Home = () => {
  const { error, locationName, isLoading } = useWeatherContext();
  const { languageConfig } = useAppContext();

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="container mx-auto px-4 py-8 max-w-6xl">
        {isLoading ? (
          <div className="mb-8">
            <Skeleton className="h-8 md:h-9 w-96 rounded-lg mb-2" />
            <Skeleton className="h-6 w-64 rounded-lg" />
          </div>
        ) : (
          <motion.div
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
            initial={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="mb-2 text-4xl font-extrabold tracking-tight md:text-5xl">
              {languageConfig.displayTexts.weatherLocationHeader.replace("{location}", locationName)}
            </h1>
            <p className="font-mono text-foreground/60">
              {getFormattedDate(Date.now() / 1000, languageConfig.languageCode)}
            </p>
          </motion.div>
        )}

        {error ? (
          <div className="text-danger text-center py-10">{error}. Please try another location.</div>
        ) : (
          <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-3">
            <div className="lg:col-span-1">
              <CurrentWeatherComponent />
            </div>
            <div className="lg:col-span-2">
              <ForecastWeek />
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default Home;
