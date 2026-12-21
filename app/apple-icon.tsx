import { ImageResponse } from "next/og";

import BrandIcon from "@/components/brand-icon";

const SIZE = 180;

export const size = { width: SIZE, height: SIZE };
export const contentType = "image/png";

// Square corners: iOS rounds home-screen icons itself.
const AppleIcon = () => new ImageResponse(<BrandIcon rounded={false} size={SIZE} />, size);

export default AppleIcon;
