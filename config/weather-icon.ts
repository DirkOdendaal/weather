import { CelestialShape } from "@/types/weather-icon";

/** Line icons on a 24 × 24 view box, shared by every weather condition. */
export const weatherIconConfig = {
  viewBox: "0 0 24 24",
  strokeWidth: 1.75,
  rayCount: 8,
  /** The sun or moon on its own. */
  full: {
    cx: 12,
    cy: 12,
    r: 4,
    rays: { inner: 6.5, outer: 9 },
    moon: "M11.62 4.51A7.5 7.5 0 1 0 19.39 13.26A6 6 0 0 1 11.62 4.51Z",
  } satisfies CelestialShape,
  /** Peeking out behind a cloud. */
  behindCloud: {
    cx: 15.5,
    cy: 8,
    r: 2.75,
    rays: { inner: 4.5, outer: 6.25 },
    // Lit edge faces up and right, so it shows above the cloud.
    moon: "M17.07 10.96A4 4 0 1 0 12.54 6.43A3.4 3.4 0 0 1 17.07 10.96Z",
  } satisfies CelestialShape,
  cloud: "M7.5 18.5a4 4 0 0 1-.7-7.94 5.5 5.5 0 0 1 10.58-1.06A4.5 4.5 0 0 1 17 18.5Z",
  /** Raised to make room for rain, snow, lightning or mist underneath. */
  raisedCloud: "M7.5 15a4 4 0 0 1-.7-7.94 5.5 5.5 0 0 1 10.58-1.06A4.5 4.5 0 0 1 17 15Z",
  rain: ["M8.5 18 7.5 21", "M12.5 18l-1 3", "M16.5 18l-1 3"],
  snow: [
    { cx: 8, cy: 19.5 },
    { cx: 12, cy: 21 },
    { cx: 16, cy: 19.5 },
  ],
  /** Snowflakes are filled dots without an outline. */
  snowRadius: 1.3,
  bolt: "M13 15.5 9.75 19.5h3l-1.25 3.5 4-5h-3l1.5-2.5Z",
  mist: ["M5 18h14", "M7.5 21h9"],
};
