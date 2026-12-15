// Limits for the optional photo upload on the lead form.
export const MAX_PHOTOS = 5;
export const MAX_PHOTO_BYTES = 10 * 1024 * 1024; // 10 MB
export const PHOTO_TYPES = ["image/jpeg", "image/png", "image/webp", "image/heic", "image/heif", "image/gif"];

/** True if the URL points at a file in a Vercel Blob store under our lead-photos folder. */
export function isBlobPhotoUrl(url: string) {
  try {
    const u = new URL(url);
    return u.protocol === "https:" && u.hostname.endsWith(".blob.vercel-storage.com") && u.pathname.startsWith("/lead-photos/");
  } catch {
    return false;
  }
}
