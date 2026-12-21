import { FC } from "react";

import { palette } from "@/config/palette";
import { weatherIconConfig } from "@/config/weather-icon";
import { getSunRays } from "@/utils/weather-utils";

const { rayCount, behindCloud, cloud } = weatherIconConfig;

/** Tile size in view-box units; the 24-unit weather icon sits centred inside it. */
const TILE = 32;
const INSET = (TILE - 24) / 2;
/** The partly-cloudy shapes sit high and right in their box; shift them to the tile's optical centre. */
const OFFSET = { x: -0.6, y: 1.4 };
const CORNER_RADIUS = 7;
/** Slightly heavier than in the app, so the lines survive at 16–32px. */
const STROKE_WIDTH = 2;

/**
 * The app icon: the partly-cloudy weather icon in its dark-mode colours on a night tile.
 * Colours are inline (no CSS classes) so it renders in `ImageResponse` too.
 */
const BrandIcon: FC<{ size: number; rounded?: boolean }> = ({ size, rounded = true }) => (
  <svg height={size} viewBox={`0 0 ${TILE} ${TILE}`} width={size} xmlns="http://www.w3.org/2000/svg">
    <rect fill={palette.night} height={TILE} rx={rounded ? CORNER_RADIUS : 0} width={TILE} />
    <g
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={STROKE_WIDTH}
      transform={`translate(${INSET + OFFSET.x} ${INSET + OFFSET.y})`}
    >
      <g stroke={palette.amber}>
        <circle cx={behindCloud.cx} cy={behindCloud.cy} r={behindCloud.r} />
        {getSunRays(behindCloud, rayCount).map((ray, i) => (
          <line key={i} {...ray} />
        ))}
      </g>
      <path d={cloud} fill={palette.night} stroke={palette.paper} />
    </g>
  </svg>
);

export default BrandIcon;
