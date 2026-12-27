/** Address of the API. Both values are read while the site is built, see .env.example. */
export const apiOrigin = (
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000"
).replace(/\/$/, "");
export const apiUrl = `${apiOrigin}/api/v1`;

export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
).replace(/\/$/, "");
