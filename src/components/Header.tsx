"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone, Menu, X } from "lucide-react";
import { useState } from "react";
import { BUSINESS } from "@/lib/business";

const NAV_LINKS = [
  { href: "/", label: "Accueil" },
  { href: "/prestations", label: "Prestations" },
  { href: "/entreprise", label: "L’artisan" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b hairline bg-plaster/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-5 sm:h-20 sm:px-8">
        <Link
          href="/"
          className="group flex flex-col leading-tight focus:outline-none"
          onClick={() => setOpen(false)}
        >
          <span className="font-serif text-lg font-medium tracking-tight text-charcoal sm:text-xl">
            {BUSINESS.name}
          </span>
          <span className="text-[11px] uppercase tracking-[0.16em] text-oak">
            {BUSINESS.subtitle}
          </span>
        </Link>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Navigation principale">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm transition-colors ${
                  active
                    ? "font-medium text-charcoal underline decoration-oak decoration-2 underline-offset-8"
                    : "text-charcoal-muted hover:text-charcoal"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <a
            href={BUSINESS.phoneHref}
            className="inline-flex items-center gap-2 rounded-sm bg-charcoal px-4 py-2 text-sm font-medium text-plaster-light transition-colors hover:bg-oak"
          >
            <Phone className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{BUSINESS.phoneDisplay}</span>
          </a>
        </nav>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-sm border hairline text-charcoal md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <nav
          className="border-t hairline bg-plaster-light px-5 py-4 md:hidden"
          aria-label="Navigation mobile"
        >
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const active = pathname === link.href;
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className={`block rounded-sm px-3 py-2.5 text-sm ${
                      active
                        ? "bg-plaster-deep font-medium text-charcoal"
                        : "text-charcoal-muted hover:bg-plaster"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
