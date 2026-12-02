import Link from "next/link";
import { Suspense } from "react";
import { MobileMenu } from "@/components/layout/mobile-menu";
import { NavLinks } from "@/components/layout/nav-links";
import { NavList } from "@/components/layout/nav-list";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/config/site";

export function SiteHeader() {
  return (
    <header className="relative border-b border-line bg-white">
      <Container className="flex min-h-18 items-center justify-between gap-4">
        <Link href="/" className="font-display text-xl font-bold">
          {siteConfig.name}
        </Link>
        <nav aria-label="Main" className="hidden md:block">
          {/* usePathname can suspend while prerendering dynamic routes */}
          <Suspense fallback={<NavList />}>
            <NavLinks />
          </Suspense>
        </nav>
        <MobileMenu />
      </Container>
    </header>
  );
}
