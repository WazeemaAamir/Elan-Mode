"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, Search, ShoppingBag, X } from "lucide-react";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/lib/site";
const navLinks = [
  { href: "/shop", label: "Shop" },
  { href: "/shop?category=dresses", label: "Dresses" },
  { href: "/shop?category=outerwear", label: "Outerwear" },
  { href: "/shop?category=accessories", label: "Accessories" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Close the mobile menu when the visitor presses Escape.
  useEffect(() => {
    if (!isMenuOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setIsMenuOpen(false);
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isMenuOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-stone/60 bg-ivory/95 backdrop-blur">
      <Container className="flex h-16 items-center justify-between md:h-20">
        <div className="flex items-center gap-4">
          <button
            type="button"
            className="-ml-2 p-2 md:hidden"
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            {isMenuOpen ? <X size={22} strokeWidth={1.5} /> : <Menu size={22} strokeWidth={1.5} />}
          </button>

          <Link
            href="/"
            className="font-serif text-xl uppercase tracking-[0.25em] text-ink md:text-2xl"
          >
            {siteConfig.name}
          </Link>
        </div>

        <nav aria-label="Main navigation" className="hidden md:block">
          <ul className="flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="font-sans text-xs uppercase tracking-[0.18em] text-ink transition-opacity hover:opacity-60"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-4">
          <Link
            href="/shop"
            className="p-2 transition-opacity hover:opacity-60"
            aria-label="Search the collection"
          >
            <Search size={20} strokeWidth={1.5} />
          </Link>
          <Link
            href="/cart"
            className="p-2 transition-opacity hover:opacity-60"
            aria-label="View shopping bag"
          >
            <ShoppingBag size={20} strokeWidth={1.5} />
          </Link>
        </div>
      </Container>

      {isMenuOpen && (
        <nav
          id="mobile-menu"
          aria-label="Mobile navigation"
          className="border-t border-stone/60 bg-ivory md:hidden"
        >
          <Container>
            <ul className="flex flex-col py-6">
              {navLinks.map((link) => (
                <li key={link.href} className="border-b border-stone/40 last:border-b-0">
                  <Link
                    href={link.href}
                    className="block py-4 font-serif text-2xl text-ink"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </Container>
        </nav>
      )}
    </header>
  );
}