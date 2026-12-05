/**
 * Canonical site details used for metadata, the sitemap, robots, and the
 * generated social-sharing image. Override the URL for previews/deployments
 * with the `NEXT_PUBLIC_SITE_URL` environment variable.
 */
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://harikrishnagautam.com.np";

export const siteName = "Harikrishna Gautam Portfolio";

/**
 * Primary SEO title (≤ 60 characters), also used for Open Graph and Twitter
 * cards. Keep it in line with what the page actually shows.
 */
export const siteTitle = "Harikrishna Gautam — Software Developer in Kathmandu, Nepal";

/** Primary meta description (≤ 160 characters), also used for social cards and JSON-LD. */
export const siteDescription =
  "Software developer in Kathmandu, Nepal building production web systems with C#, ASP.NET Core, Laravel, SQL Server and MySQL.";

export const siteDomain = siteUrl.replace(/^https?:\/\//, "").replace(/\/$/, "");
