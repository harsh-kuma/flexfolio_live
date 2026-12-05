
export default function robots() {
  return {
    rules: {
      userAgent: "*",
      allow: [
        "/",
        "/templates/",
        "/pricing",
        "/auth/login",
        "/auth/signup",
        "/preview/",
      ],
      disallow: [
        "/dashboard/",
        "/api/",
      ],
    },
    sitemap: "https://flexfolio.online/sitemap.xml",
  };
}
