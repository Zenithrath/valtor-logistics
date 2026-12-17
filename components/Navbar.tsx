"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import ValtorMark from "./ValtorMark";

const LINKS = [
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "Capabilities", href: "#capabilities" },
  { label: "Track & Rates", href: "#console" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-250 ${
        scrolled
          ? "border-b border-white/10 bg-[#0D0E10]/95"
          : "bg-gradient-to-b from-black/55 via-black/20 to-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
        {/* Brand */}
        <a
          href="#hero"
          className="inline-flex items-center gap-2.5 text-white transition-opacity hover:opacity-90"
        >
          <ValtorMark className="h-5 w-5" />
          <span className="text-[15px] font-semibold tracking-[0.22em]">
            VALTOR
          </span>
        </a>

        {/* Desktop Nav */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-8 md:flex"
        >
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[12px] font-medium uppercase tracking-[0.14em] text-white/80 transition-colors hover:text-[#E3C13B]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <a
            href="#quote"
            className="hidden rounded-[3px] bg-white px-4 py-2 text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#0D0E10] transition-colors hover:bg-[#E3C13B] md:inline-flex"
          >
            Get a Quote
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-[3px] border border-white/20 bg-black/55 text-white md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#0D0E10] px-5 pb-6 pt-4 md:hidden">
          <nav className="flex flex-col divide-y divide-white/10">
            {LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-3.5 text-[13px] font-medium uppercase tracking-[0.14em] text-white/85"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <a
            href="#quote"
            onClick={() => setMobileOpen(false)}
            className="mt-4 inline-flex w-full items-center justify-center rounded-[3px] bg-[#E3C13B] py-3 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#0D0E10]"
          >
            Request a Quote
          </a>
        </div>
      )}
    </header>
  );
}
