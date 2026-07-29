import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [
        "/aplicar/obrigado",
        "/aplicar/obrigado-qualificado",
      ],
    },
    sitemap: "https://bbmspace.com/sitemap.xml",
  };
}
