import { ImageResponse } from "next/og";
import { ShareCard, shareAlt, shareSize } from "@/lib/brand-images";

export const alt = shareAlt;
export const size = shareSize;
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(<ShareCard />, size);
}
