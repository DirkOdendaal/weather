import { WeatherCondition } from "@/enums/weather-condition";

export interface WeatherIconKind {
  condition: WeatherCondition;
  /** Draws the moon instead of the sun for clear and partly cloudy skies. */
  isNight: boolean;
}

export interface CelestialShape {
  cx: number;
  cy: number;
  r: number;
  rays: { inner: number; outer: number };
  /** Crescent outline used at night. */
  moon: string;
}

export interface LineSegment {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}
