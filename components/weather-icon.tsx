import { FC, ReactNode } from "react";
import clsx from "clsx";

import { weatherIconConfig } from "@/config/weather-icon";
import { WeatherCondition } from "@/enums/weather-condition";
import { CelestialShape, WeatherIconKind } from "@/types/weather-icon";
import { getSunRays } from "@/utils/weather-utils";

const { viewBox, strokeWidth, rayCount, full, behindCloud, cloud, raisedCloud, rain, snow, snowRadius, bolt, mist } =
  weatherIconConfig;

const Celestial: FC<{ shape: CelestialShape; isNight: boolean }> = ({ shape, isNight }) => (
  <g className="celestial">
    {isNight ? (
      <path d={shape.moon} />
    ) : (
      <>
        <circle cx={shape.cx} cy={shape.cy} r={shape.r} />
        {getSunRays(shape, rayCount).map((ray, i) => (
          <line key={i} {...ray} />
        ))}
      </>
    )}
  </g>
);

const Cloud: FC<{ d: string }> = ({ d }) => <path className="cloud" d={d} />;

const getShapes = (condition: WeatherCondition, isNight: boolean): ReactNode => {
  switch (condition) {
    case WeatherCondition.Clear:
      return <Celestial isNight={isNight} shape={full} />;
    case WeatherCondition.PartlyCloudy:
      return (
        <>
          <Celestial isNight={isNight} shape={behindCloud} />
          <Cloud d={cloud} />
        </>
      );
    case WeatherCondition.Rain:
      return (
        <>
          <Cloud d={raisedCloud} />
          {rain.map((d) => (
            <path key={d} d={d} />
          ))}
        </>
      );
    case WeatherCondition.Thunderstorm:
      return (
        <>
          <Cloud d={raisedCloud} />
          <path className="celestial" d={bolt} />
        </>
      );
    case WeatherCondition.Snow:
      return (
        <>
          <Cloud d={raisedCloud} />
          {snow.map((flake) => (
            <circle key={flake.cx} className="fill-current" {...flake} r={snowRadius} stroke="none" />
          ))}
        </>
      );
    case WeatherCondition.Mist:
      return (
        <>
          <Cloud d={raisedCloud} />
          {mist.map((d) => (
            <path key={d} d={d} />
          ))}
        </>
      );
    default:
      return <Cloud d={cloud} />;
  }
};

/** Line icon for a weather condition, drawn in the current text colour with an amber sun or moon. */
const WeatherIcon: FC<WeatherIconKind & { className?: string }> = ({ condition, isNight, className }) => (
  <svg
    aria-hidden="true"
    className={clsx("text-foreground", className)}
    fill="none"
    stroke="currentColor"
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth={strokeWidth}
    viewBox={viewBox}
  >
    {getShapes(condition, isNight)}
  </svg>
);

export default WeatherIcon;
