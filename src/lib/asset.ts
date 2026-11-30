/** A file in public/, with the site's base path in front (NEXT_PUBLIC_BASE_PATH, empty by default). */
export const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export const asset = (path: string) =>
  path.startsWith("http://") || path.startsWith("https://") || (BASE && path.startsWith(`${BASE}/`))
    ? path
    : `${BASE}${path}`;
