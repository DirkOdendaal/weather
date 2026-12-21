import { ImageResponse } from "next/og";

import BrandIcon from "@/components/brand-icon";

const SIZE = 32;

export const size = { width: SIZE, height: SIZE };
export const contentType = "image/png";

const Icon = () => new ImageResponse(<BrandIcon size={SIZE} />, size);

export default Icon;
