"use client";

import { usePathname } from "next/navigation";
import { NavList } from "@/components/layout/nav-list";

/** Adds the current-page state to the navigation. */
export function NavLinks({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  return <NavList pathname={pathname} onNavigate={onNavigate} />;
}
