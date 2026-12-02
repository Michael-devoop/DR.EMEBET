import { siteConfig } from "@/config/site";

export function OpeningHours() {
  return (
    <dl className="flex flex-col gap-2">
      {siteConfig.openingHours.map(({ days, hours }) => (
        <div key={days} className="flex flex-wrap justify-between gap-x-6">
          <dt>{days}</dt>
          <dd className="font-semibold">{hours}</dd>
        </div>
      ))}
    </dl>
  );
}
