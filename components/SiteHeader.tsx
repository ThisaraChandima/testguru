"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Button } from "./Button";

const navLinks = [
  {
    href: "/tutors",
    en: "Find Tutors",
    si: "\u0d9c\u0dd4\u0dbb\u0dd4\u0dc0\u0dbb\u0dd4\u0db1\u0dca \u0dc3\u0ddc\u0dba\u0db1\u0dca\u0db1",
  },
  { href: "/subjects", en: "Subjects", si: "\u0dc0\u0dd2\u0dc2\u0dba\u0dba\u0db1\u0dca" },
  { href: "/blog", en: "Blog", si: "\u0db6\u0dca\u0dbd\u0ddc\u0d9c\u0dca" },
];

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white/85 shadow-sm backdrop-blur-xl" : "bg-white/40 backdrop-blur-md"
      }`}
      style={{ transitionTimingFunction: "var(--ease-out)" }}
    >
      <div className="container-x flex h-[72px] items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5">
          <span
            className="display flex h-9 items-center rounded-full px-4 text-xl text-white"
            style={{ background: "linear-gradient(135deg, var(--brown2), var(--brown))" }}
          >
            GUIDE
          </span>
          <span className="font-sinhala text-sm font-bold text-brown">
            {"\u0d9c\u0dba\u0dd2\u0da9\u0dca"}
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="group flex flex-col text-sm font-medium text-body transition-colors hover:text-gold"
            >
              <span className="font-sinhala text-[13px] leading-tight">{l.si}</span>
              <span className="text-[11px] uppercase tracking-wide text-muted">{l.en}</span>
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="hidden text-sm font-medium text-body transition-colors hover:text-gold sm:block"
          >
            Login
          </Link>
          <Button href="/review" variant="fill" className="!px-5 !py-2.5 text-sm">
            <span className="font-sinhala">
              {"\u0dc3\u0db8\u0dd3\u0d9a\u0dca\u0dc2\u0dab\u0dba\u0d9a\u0dca"}
            </span>
            <span>Review</span>
          </Button>
        </div>
      </div>
    </header>
  );
}
