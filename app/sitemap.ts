import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://iflowsystems.co.in";

  const pages = [
    { path: "", priority: 1, changeFrequency: "weekly" as const },
    { path: "/about", priority: 0.7, changeFrequency: "monthly" as const },
    { path: "/book-service", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/brands", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/brands/acer", priority: 0.7, changeFrequency: "monthly" as const },
    { path: "/brands/asus", priority: 0.7, changeFrequency: "monthly" as const },
    { path: "/brands/dell", priority: 0.7, changeFrequency: "monthly" as const },
    { path: "/brands/hp", priority: 0.7, changeFrequency: "monthly" as const },
    { path: "/brands/lenovo", priority: 0.7, changeFrequency: "monthly" as const },
    { path: "/contact", priority: 0.7, changeFrequency: "monthly" as const },
    { path: "/data-recovery", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/ecr", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/ecr/data-recovery", priority: 0.7, changeFrequency: "monthly" as const },
    { path: "/omr", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/omr/data-recovery", priority: 0.7, changeFrequency: "monthly" as const },
    { path: "/quick%20services", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/services", priority: 0.8, changeFrequency: "monthly" as const },
  ];

  return pages.map((page) => ({
    url: `${baseUrl}${page.path}`,
    changeFrequency: page.changeFrequency,
    priority: page.priority,
  }));
}
