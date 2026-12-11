// The address the site is served at. On Vercel this comes from the project's
// production domain (a custom domain once one is added), so links in previews
// and the sitemap follow the domain without a code change.
const production = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL
  ?? (production ? `https://${production}` : "http://localhost:3000");
