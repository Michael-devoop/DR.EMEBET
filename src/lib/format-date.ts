import { siteConfig } from "@/config/site";

const formatter = new Intl.DateTimeFormat(siteConfig.locale, {
  dateStyle: "long",
  timeZone: "UTC",
});

/** Formats an ISO date (YYYY-MM-DD). */
export function formatDate(isoDate: string) {
  return formatter.format(new Date(isoDate));
}
