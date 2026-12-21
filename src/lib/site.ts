import { profile } from "./cv-data";

/**
 * The site's public origin. Vercel sets VERCEL_PROJECT_PRODUCTION_URL on every deployment;
 * NEXT_PUBLIC_SITE_URL can override it (e.g. once a custom domain is attached).
 */
export const siteUrl = new URL(
  process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000"),
);

export const siteTitle = `${profile.name} — Interactive CV`;
export const siteDescription =
  "Computer Science educator, researcher, and technical product manager in Cebu, Philippines. Explore teaching, research, and work history.";
