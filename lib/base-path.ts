/**
 * The sub-path Dala dári is served from. `next.config.ts` normalises
 * NEXT_PUBLIC_BASE_PATH (default "/dala-dari", "/" or "" for root) and inlines
 * the result, so this is "" or a "/segment" string with no trailing slash.
 */
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/**
 * Prefixes a root-relative path for plain `fetch` / `<a>` / `<img>` use.
 * `next/link`, `next/navigation` and `next/image` add the basePath themselves;
 * do not wrap their hrefs with this.
 */
export function apiUrl(path: string): string {
  return `${basePath}${path.startsWith("/") ? path : `/${path}`}`;
}
