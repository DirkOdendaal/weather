import { Location } from "@/types/location";

/**
 * Stable identity for a location, used as a React key and for de-duplication.
 * OpenWeather's geocoding returns consistent coordinates per city, so rounding to
 * ~100m is enough to treat "the same place" as equal.
 */
export const locationId = (location: Location): string => `${location.lat.toFixed(3)},${location.lon.toFixed(3)}`;

export const isSameLocation = (a: Location, b: Location): boolean => locationId(a) === locationId(b);

export const locationRegion = (location: Location): string =>
  [location.state, location.country].filter(Boolean).join(", ");

export const locationLabel = (location: Location): string => {
  const region = locationRegion(location);

  return region ? `${location.name}, ${region}` : location.name;
};
