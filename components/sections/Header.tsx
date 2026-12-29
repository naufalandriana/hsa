"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { useLang } from "@/components/LanguageProvider";
import type { Lang } from "@/data/i18n";

function FlagID({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 3 2" className={className} aria-hidden="true">
      <rect width="3" height="2" fill="#CE1126" />
      <rect y="1" width="3" height="1" fill="#FFFFFF" />
    </svg>
  );
}

function FlagGB({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 60 30" className={className} aria-hidden="true">
      <clipPath id="gb-clip">
        <path d="M0,0 v30 h60 v-30 z" />
      </clipPath>
      <g clipPath="url(#gb-clip)">
        <path d="M0,0 v30 h60 v-30 z" fill="#012169" />
        <path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" strokeWidth="6" />
        <path d="M0,0 L60,30 M60,0 L0,30" stroke="#C8102E" strokeWidth="4" clipPath="url(#gb-clip)" />
        <path d="M30,0 v30 M0,15 h60" stroke="#fff" strokeWidth="10" />
        <path d="M30,0 v30 M0,15 h60" stroke="#C8102E" strokeWidth="6" />
      </g>
    </svg>
  );
}

function LangSwitch({
  lang,
  setLang,
}: {
  lang: Lang;
  setLang: (lang: Lang) => void;
}) {
  const options: { code: Lang; label: string; Flag: typeof FlagID; flagClass: string }[] = [
    { code: "id", label: "ID", Flag: FlagID, flagClass: "h-3 w-[18px] sm:h-3.5 sm:w-[21px]" },
    { code: "en", label: "EN", Flag: FlagGB, flagClass: "h-3 w-6 sm:h-3.5 sm:w-7" },
  ];

  return (
    <div
      className="inline-flex items-center gap-0.5 sm:gap-1 rounded-full border border-g/40 bg-white/70 p-0.5 sm:p-1 shrink-0"
      aria-label="Language"
    >
      {options.map(({ code, label, Flag, flagClass }) => {
        const active = lang === code;
        return (
          <button
            key={code}
            type="button"
            onClick={() => setLang(code)}
            aria-pressed={active}
            aria-label={code === "id" ? "Bahasa Indonesia" : "English"}
            className={`inline-flex items-center gap-1 sm:gap-1.5 rounded-full px-2 sm:px-2.5 py-1.5 text-[10px] sm:text-[11px] font-bold tracking-wide transition ${
              active
                ? "bg-m text-white shadow-sm"
                : "text-d/70 hover:text-m hover:bg-m/5"
            }`}
          >
            <Flag className={`${flagClass} rounded-[2px] ring-1 ring-black/10 shrink-0 block`} />
            <span>{label}</span>
          </button>
        );
      })}
    </div>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { lang, setLang, t } = useLang();

  const links = [
    { href: "#home", label: t.nav.home },
    { href: "#about", label: t.nav.about },
    { href: "#services", label: t.nav.services },
    { href: "#advantages", label: t.nav.advantages },
    { href: "#contact", label: t.nav.contact },
  ];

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
      <div className="flex items-center justify-between min-h-16 py-2 px-4 md:px-6 gap-2 sm:gap-3">
        <a href="#home" className="flex items-center gap-2 sm:gap-3 text-m min-w-0 flex-1">
          <Image
            src="/images/logo.png"
            alt="Logo HSA"
            width={552}
            height={567}
            className="h-10 sm:h-11 w-auto shrink-0 object-contain"
            priority
          />
          <span className="min-w-0 hidden min-[420px]:block">
            <span className="h block text-[15px] sm:text-base md:text-lg leading-tight text-m truncate">
              Helau Sukses Abadi
            </span>
            <span className="block text-[9px] sm:text-[10px] md:text-[11px] font-semibold tracking-[0.14em] sm:tracking-[0.18em] uppercase text-d/60 leading-tight mt-0.5 truncate">
              {t.nav.tagline}
            </span>
          </span>
        </a>
        <div className="flex items-center gap-1.5 sm:gap-2 lg:hidden shrink-0">
          <LangSwitch lang={lang} setLang={setLang} />
          <button
            id="mb"
            className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-full border border-m p-2.5 text-m bg-iv"
            aria-expanded={open}
            aria-controls="nv"
            aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="relative block h-4 w-5" aria-hidden="true">
              <span
                className={`absolute left-0 block h-0.5 w-5 rounded-full bg-current transition-all duration-300 ${open ? "top-[7px] rotate-45" : "top-0"}`}
              />
              <span
                className={`absolute left-0 top-[7px] block h-0.5 w-5 rounded-full bg-current transition-all duration-300 ${open ? "scale-x-0 opacity-0" : "opacity-100"}`}
              />
              <span
                className={`absolute left-0 block h-0.5 w-5 rounded-full bg-current transition-all duration-300 ${open ? "top-[7px] -rotate-45" : "top-[14px]"}`}
              />
            </span>
          </button>
        </div>
        <nav
          id="nv"
          className={`${open ? "flex" : "hidden"} lg:flex absolute lg:static top-full lg:top-auto inset-x-0 border-b border-g/30 lg:border-0 max-h-[75svh] overflow-y-auto flex-col lg:flex-row gap-5 lg:gap-7 xl:gap-8 lg:items-center bg-iv lg:bg-transparent p-6 lg:p-0 text-sm font-semibold shadow-xl lg:shadow-none`}
          onClick={(e) => {
            if ((e.target as HTMLElement).closest("a")) setOpen(false);
          }}
        >
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-m transition-colors">
              {l.label}
            </a>
          ))}
          <div className="hidden lg:block">
            <LangSwitch lang={lang} setLang={setLang} />
          </div>
          <a href="#contact" className="btn bg-m text-white !py-2.5 text-center">
            {t.nav.cta}
          </a>
        </nav>
      </div>
    </header>
  );
}

