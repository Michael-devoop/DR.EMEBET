"use client";

import { Suspense, useRef, useState } from "react";
import { NavLinks } from "@/components/layout/nav-links";
import { NavList } from "@/components/layout/nav-list";

export function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const close = () => setIsOpen(false);

  return (
    <div
      className="md:hidden"
      onKeyDown={(event) => {
        if (event.key === "Escape" && isOpen) {
          close();
          toggleRef.current?.focus();
        }
      }}
    >
      <button
        ref={toggleRef}
        type="button"
        aria-expanded={isOpen}
        aria-controls="mobile-navigation"
        onClick={() => setIsOpen((open) => !open)}
        className="min-h-11 rounded-full border-2 border-ink px-4 font-semibold"
      >
        Menu
      </button>
      <nav
        id="mobile-navigation"
        aria-label="Main"
        hidden={!isOpen}
        className="absolute inset-x-0 top-full z-10 border-b border-line bg-white p-4 shadow-lg"
      >
        <Suspense fallback={<NavList onNavigate={close} />}>
          <NavLinks onNavigate={close} />
        </Suspense>
      </nav>
    </div>
  );
}
