import type { MetadataRoute } from "next";
import { mainNav } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { getPosts } from "@/features/blog/queries";
import { getServices } from "@/features/services/queries";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    ...mainNav.map((item) => item.href),
    ...getServices().map((service) => `/services/${service.slug}`),
    ...getPosts().map((post) => `/blog/${post.slug}`),
  ];

  return paths.map((path) => ({ url: new URL(path, siteConfig.url).href }));
}
