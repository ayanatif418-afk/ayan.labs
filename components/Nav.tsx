"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { clsx } from "clsx";

const NAV_LINKS = [
  { href: "#work", label: "Work" },
  { href: "#archive", label: "Archive" },
  { href: "#web", label: "Web" },
  { href: "#achievements", label: "Achievements" },
  { href: "#tools", label: "Tools" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.getElementById(l.href.slice(1))).filter(
      (el): el is HTMLElement => el !== null
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={clsx(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled ? "py-3" : "py-6"
      )}
    >
      <div className="container-edge">
        <nav
          className={clsx(
            "mx-auto flex max-w-6xl items-center justify-between rounded-full px-5 py-3 transition-all duration-500",
            scrolled ? "nav-glass" : "bg-transparent border border-transparent"
          )}
        >
          <Link href="#top" className="flex items-center gap-2.5 group">
            <Image
              src="/images/brand/circle-logo.png"
              alt="Ayan Labs"
              width={32}
              height={32}
              className="rounded-full transition-transform duration-500 group-hover:rotate-[20deg]"
              priority
            />
            <span className="font-heading text-sm font-semibold tracking-wide text-ink">
              AYAN LABS
            </span>
          </Link>

          <ul className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.href.slice(1);
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={clsx(
                      "relative rounded-full px-3.5 py-1.5 font-heading text-[13px] font-medium tracking-wide transition-colors duration-300",
                      isActive ? "text-gold" : "text-ink-muted hover:text-ink"
                    )}
                  >
                    {isActive && (
                      <span className="absolute inset-0 -z-10 rounded-full bg-gold/10 ring-1 ring-gold/30" />
                    )}
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <a
            href="#contact"
            className="hidden rounded-full border border-gold/40 px-5 py-2 font-heading text-[13px] font-medium tracking-wide text-gold transition-all duration-300 hover:bg-gold hover:text-void lg:block"
          >
            Let&apos;s Talk
          </a>

          <button
            type="button"
            className="flex h-9 w-9 items-center justify-center text-ink lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </nav>
      </div>

      <div
        className={clsx(
          "fixed inset-0 z-40 flex flex-col items-center justify-center gap-8 bg-void/98 backdrop-blur-2xl transition-opacity duration-400 lg:hidden",
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        )}
      >
        {NAV_LINKS.map((link) => {
          const isActive = activeId === link.href.slice(1);
          return (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className={clsx(
                "font-heading text-2xl font-medium tracking-wide transition-colors duration-300",
                isActive ? "text-gold" : "text-ink hover:text-gold"
              )}
            >
              {link.label}
            </a>
          );
        })}
      </div>
    </header>
  );
}
