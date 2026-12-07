/** How long to wait for the Strapi CMS before giving up and showing a fallback. */
export const CMS_TIMEOUT_MS = 3000;

type CmsInit = RequestInit & { next?: { revalidate?: number } };

/**
 * Fetch JSON from the CMS (NEXT_PUBLIC_API_URL + path).
 * Returns null instead of throwing when the CMS is unset, slow, down or returns an error.
 */
export async function cmsFetch<T = unknown>(path: string, init: CmsInit = {}): Promise<T | null> {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL;
  if (!apiUrl) return null;
  try {
    const res = await fetch(`${apiUrl}${path}`, {
      ...init,
      signal: AbortSignal.timeout(CMS_TIMEOUT_MS),
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}
