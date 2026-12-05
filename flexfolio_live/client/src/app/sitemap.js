
import { templates } from "@/lib/templates";

const BASE_URL = "https://flexfolio.online";

export default function sitemap() {
  const staticPages = [
    "",
    "/templates",
    "/pricing",
    "/auth/login",
    "/auth/signup",
  ];

  const staticUrls = staticPages.map((path) => ({
    url: `${BASE_URL}${path}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: path === "" ? 1 : 0.8,
  }));

  const templateUrls = Object.keys(templates).map((key) => {
    const [category, template] = key.split("~");

    return {
      url: `${BASE_URL}/templates/${category}/${template}`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    };
  });

  return [...staticUrls, ...templateUrls];
}
