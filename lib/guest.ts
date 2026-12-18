const MAX_GUEST_NAME_LENGTH = 80;

/**
 * Turn a URL segment such as `Budi+Santoso` or `Budi%20Santoso` into a display name.
 * Next.js hands dynamic params over still percent-encoded (a literal `+` arrives as `%2B`),
 * so decode first and then treat `+` as a space.
 * Never throws: malformed percent-encoding falls back to the raw segment.
 */
export function guestNameFromSlug(slug: string): string {
  let decoded: string;
  try {
    decoded = decodeURIComponent(slug);
  } catch {
    decoded = slug;
  }
  return decoded.replace(/\+/g, " ").replace(/\s+/g, " ").trim().slice(0, MAX_GUEST_NAME_LENGTH);
}
