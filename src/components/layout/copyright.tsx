import { cacheLife } from "next/cache";
import { siteConfig } from "@/config/site";

/** Cached because Cache Components doesn't allow a bare `new Date()` at prerender. */
export async function Copyright() {
  "use cache";
  cacheLife("days");

  return (
    <p>
      © {new Date().getFullYear()} {siteConfig.name}
    </p>
  );
}
