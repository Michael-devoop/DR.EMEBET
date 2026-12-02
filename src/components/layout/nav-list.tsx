import Link from "next/link";
import { mainNav } from "@/config/navigation";
import { cn } from "@/lib/cn";

type NavListProps = {
  pathname?: string;
  onNavigate?: () => void;
};

export function NavList({ pathname, onNavigate }: NavListProps) {
  return (
    <ul className="flex flex-col gap-1 md:flex-row">
      {mainNav.map(({ href, label }) => {
        const isCurrent =
          href === "/"
            ? pathname === "/"
            : pathname === href || pathname?.startsWith(`${href}/`);

        return (
          <li key={href}>
            <Link
              href={href}
              onClick={onNavigate}
              aria-current={isCurrent ? "page" : undefined}
              className={cn(
                "flex min-h-11 items-center rounded-full px-4 font-medium hover:bg-tint",
                isCurrent && "bg-tint text-primary-strong",
              )}
            >
              {label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
