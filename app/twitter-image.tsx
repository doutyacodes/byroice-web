import { SHARE_IMAGE_ALT, renderShareImage } from "@/lib/shareImage";

// Segment config must be written out here (it can't be re-exported).
export const alt = SHARE_IMAGE_ALT;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default renderShareImage;
