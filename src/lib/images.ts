const UNSPLASH_HOST = "images.unsplash.com";

/**
 * Turns a stored Unsplash address into an optimised URL at the given width.
 * Returns an empty string when no address is set, so the fallback is shown.
 */
export function photoUrl(address: string, width = 1200): string {
  if (!address) return "";

  try {
    const url = new URL(address);
    if (url.hostname !== UNSPLASH_HOST) return "";

    url.searchParams.set("auto", "format");
    url.searchParams.set("fit", "crop");
    url.searchParams.set("w", String(width));
    url.searchParams.set("q", "80");
    return url.toString();
  } catch {
    // Not a valid address (for example, a relative path). Show the fallback.
    return "";
  }
}