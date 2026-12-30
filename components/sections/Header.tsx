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
            <span className="hidden sm:inline">{label}</span>
          </button>
        );
      })}
    </div>
  );
}

// top = transparan total, glass = udah mulai scroll, solid = udah nyampe about
type Stage = "top" | "glass" | "solid";

const stageClass: Record<Stage, string> = {
  top: "bg-transparent border-transparent",
  glass: "bg-white/10 backdrop-blur-md backdrop-saturate-150 border-white/20 shadow-lg shadow-black/10",
  solid: "bg-iv/95 backdrop-blur border-g/30 shadow-md",
};

export function Header() {
  const [open, setOpen] = useState(false);
  const [stage, setStage] = useState<Stage>("top");
  const { lang, setLang, t } = useLang();

  const links = [
    { href: "#home", label: t.nav.home },
    { href: "#about", label: t.nav.about },
    { href: "#services", label: t.nav.services },
    { href: "#advantages", label: t.nav.advantages },
    { href: "#contact", label: t.nav.contact },
  ];

  useEffect(() => {
    const onScroll = () => {
      const about = document.getElementById("about");
      const reachedAbout = about ? about.getBoundingClientRect().top <= 100 : window.scrollY > 20;
      if (reachedAbout) setStage("solid");
      else setStage(window.scrollY > 10 ? "glass" : "top");
    };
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

  // menu HP kebuka juga bikin header berwarna
  const solid = stage === "solid" || open;

  return (
    <header
      id="hd"
      className={`fixed top-2 inset-x-2 lg:top-3 lg:inset-x-3 z-50 mx-auto lg:max-w-6xl rounded-full transition duration-300 border ${stageClass[solid ? "solid" : stage]}`}
    >
      <div className="flex items-center justify-between min-h-16 py-2 px-3 md:px-6 gap-2 sm:gap-3">
        <a href="#home" className="flex items-center gap-2 sm:gap-3 text-m min-w-0 flex-1">
          <Image
            src="/images/logo.png"
            alt="HSA Logistics logo"
            width={552}
            height={567}
            className="h-9 sm:h-11 w-auto shrink-0 object-contain"
            priority
          />
          <span className="min-w-0 block">
            <span className={`h block whitespace-nowrap text-[length:min(15px,calc((100vw-225px)/10.6))] sm:text-base md:text-lg leading-tight transition-colors ${solid ? "text-m" : "text-white"}`}>
              Helau Sukses Abadi
            </span>
            <span className={`hidden min-[360px]:block text-[length:min(9px,calc((100vw-225px)/18))] sm:text-[10px] md:text-[11px] font-semibold tracking-[0.1em] sm:tracking-[0.18em] uppercase leading-tight mt-0.5 truncate transition-colors ${solid ? "text-d/60" : "text-white/75"}`}>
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
          aria-label="Primary"
          className={`${
            open
              ? "visible opacity-100 translate-y-0"
              : "invisible opacity-0 -translate-y-3 pointer-events-none"
          } flex lg:visible lg:opacity-100 lg:translate-y-0 lg:pointer-events-auto transition-[opacity,transform,translate,visibility] duration-300 ease-out lg:transition-none absolute lg:static top-[calc(100%+0.5rem)] lg:top-auto inset-x-0 rounded-3xl lg:rounded-none border border-g/30 lg:border-0 max-h-[75svh] overflow-y-auto flex-col lg:flex-row gap-5 lg:gap-7 xl:gap-8 lg:items-center bg-iv lg:bg-transparent p-6 lg:p-0 text-sm font-semibold shadow-xl lg:shadow-none ${solid ? "" : "lg:text-white"}`}
          onClick={(e) => {
            if ((e.target as HTMLElement).closest("a")) setOpen(false);
          }}
        >
          {links.map((l) => (
            <a key={l.href} href={l.href} className={`transition-colors ${solid ? "hover:text-m" : "hover:text-m lg:hover:text-g"}`}>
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