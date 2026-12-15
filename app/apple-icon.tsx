import { ImageResponse } from "next/og";
import { HouseLogo } from "@/lib/brand-images";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

// iOS rounds the corners itself, so the square version is used here.
export default function AppleIcon() {
  return new ImageResponse(<HouseLogo size={180} rounded={false} />, size);
}
