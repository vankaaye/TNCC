"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const NAV_LINKS = [
  { label: "Programs", href: "#programs" },
  { label: "About", href: "#about" },
  { label: "Gallery", href: "#gallery" },
  { label: "Fees", href: "#fees" },
  { label: "Schedule", href: "#schedule" },
  { label: "News", href: "#news" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  // Stop the page scrolling behind the full-screen mobile menu.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 h-[68px] border-b-[3px] border-gold bg-navy">
      <nav
        aria-label="Primary"
        className="container-tncc flex h-[65px] items-center justify-between gap-4"
      >
        <Link
          href="#home"
          className="flex items-center gap-3"
          onClick={() => setOpen(false)}
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gold font-display text-lg leading-none tracking-wide text-navy">
            TNCC
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display text-lg tracking-wide text-white sm:text-xl">
              Tarneit North Cricket Club
            </span>
            <span className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-gold">
              Melbourne&apos;s West
            </span>
          </span>
        </Link>

        <ul className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="text-sm font-medium text-white/85 transition-colors hover:text-gold"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <Link
            href="#join"
            className="hidden rounded-md bg-gold px-5 py-2.5 text-xs font-bold uppercase tracking-[0.12em] text-navy transition-all hover:-translate-y-0.5 hover:bg-[#ffd83d] sm:inline-flex"
          >
            Register Now
          </Link>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="flex h-10 w-10 flex-col items-center justify-center gap-[5px] rounded-md border border-white/20 lg:hidden"
          >
            <span
              className={`block h-0.5 w-5 bg-white transition-transform duration-200 ${
                open ? "translate-y-[7px] rotate-45" : ""
              }`}
            />
            <span
              className={`block h-0.5 w-5 bg-white transition-opacity duration-200 ${
                open ? "opacity-0" : ""
              }`}
            />
            <span
              className={`block h-0.5 w-5 bg-white transition-transform duration-200 ${
                open ? "-translate-y-[7px] -rotate-45" : ""
              }`}
            />
          </button>
        </div>
      </nav>

      <div
        id="mobile-menu"
        hidden={!open}
        className="fixed inset-x-0 bottom-0 top-[68px] z-40 overflow-y-auto bg-navy lg:hidden"
      >
        <ul className="container-tncc flex flex-col py-6">
          {NAV_LINKS.map((link) => (
            <li key={link.href} className="border-b border-white/10">
              <Link
                href={link.href}
                onClick={() => setOpen(false)}
                className="block py-5 font-display text-3xl tracking-wide text-white transition-colors hover:text-gold"
              >
                {link.label}
              </Link>
            </li>
          ))}
          <li className="pt-8">
            <Link
              href="#join"
              onClick={() => setOpen(false)}
              className="btn-gold w-full"
            >
              Register Now
            </Link>
          </li>
        </ul>
      </div>
    </header>
  );
}
