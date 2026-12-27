"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const links = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About Us" },
  { href: "#services", label: "Services" },
  { href: "#advantages", label: "Why Choose Us" },
  { href: "#contact", label: "Contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <header
      id="hd"
      className={`fixed top-0 inset-x-0 lg:top-3 lg:inset-x-3 z-50 mx-auto lg:max-w-6xl lg:rounded-full transition bg-iv/95 backdrop-blur border-b lg:border border-g/30 ${scrolled ? "shadow-md" : ""}`}
    >
      <div className="flex items-center justify-between h-16 px-4 md:px-6">
        <a href="#home" className="flex items-center gap-3 text-m shrink-0">
          <Image
            src="/images/logo.png"
            alt="Logo HSA"
            width={552}
            height={567}
            className="h-11 w-auto shrink-0"
            priority
          />
          <span className="h text-base md:text-lg max-[379px]:sr-only">
            Helau Sukses Abadi
          </span>
        </a>
        <button
          id="mb"
          className="lg:hidden min-h-11 rounded-full border border-m text-m px-4 py-2 font-semibold"
          aria-expanded={open}
          aria-controls="nv"
          onClick={() => setOpen((v) => !v)}
        >
          Menu
        </button>
        <nav
          id="nv"
          className={`${open ? "flex" : "hidden"} lg:flex absolute lg:static top-16 lg:top-auto inset-x-0 border-b border-g/30 lg:border-0 max-h-[75svh] overflow-y-auto flex-col lg:flex-row gap-5 lg:gap-8 lg:items-center bg-iv lg:bg-transparent p-6 lg:p-0 text-sm font-semibold shadow-xl lg:shadow-none`}
          onClick={(e) => {
            if ((e.target as HTMLElement).closest("a")) setOpen(false);
          }}
        >
          {links.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
          <a href="#contact" className="btn bg-m text-white !py-2.5 text-center">
            Konsultasi
          </a>
        </nav>
      </div>
    </header>
  );
}
