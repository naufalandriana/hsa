"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { services } from "@/data/services";
import { useLang } from "@/components/LanguageProvider";

const serviceImages: Record<string, { src: string }> = {
  sea: { src: "/images/hero.webp" },
  air: { src: "/images/air.webp" },
  wh: { src: "/images/warehouse.webp" },
  land: { src: "/images/about.webp" },
};

export function Services() {
  const [cur, setCur] = useState(0);
  const [shown, setShown] = useState(0);
  const [visible, setVisible] = useState(true);
  const timer = useRef<number | null>(null);
  const { t } = useLang();

  useEffect(() => {
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, []);

  const pick = (i: number) => {
    if (i === cur) {
      if (window.innerWidth < 1024) setCur(-1);
      return;
    }
    setCur(i);
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (still) {
      setShown(i);
      setVisible(true);
      return;
    }
    setVisible(false);
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      setShown(i);
      setVisible(true);
    }, 180);
  };

  const current = services[shown];
  const currentCopy = t.services.items[shown] ?? { title: current.title, description: current.description };
  const img = serviceImages[current.image];

  return (
    <section id="services" className="mx-2 rounded-[2rem] bg-white py-14 md:py-20 lg:py-10 scroll-mt-24 lg:scroll-mt-28">
      <div className="wrap w-full">
        <p className="text-sm font-semibold tracking-[0.18em] uppercase text-g">{t.nav.services}</p>
        <h2 className="h h2 text-m mt-2">{t.services.heading}</h2>
        <p className="mt-3 lg:mt-2 max-w-2xl leading-7 lg:leading-6 text-d/80">
          {t.services.subtitle}
        </p>

        {/* Mobile accordion */}
        <div className="mt-8 lg:hidden space-y-2" id="list-mobile">
          {services.map((s, i) => {
            const copy = t.services.items[i] ?? { title: s.title, description: s.description };
            const open = i === cur;
            const imgSrc = serviceImages[s.image].src;
            return (
              <div
                key={s.title}
                className={`rounded-2xl border overflow-hidden transition-all duration-300 ease-out ${
                  open
                    ? "border-m/25 bg-white shadow-sm"
                    : "border-d/10 bg-iv/70 hover:border-m/20 hover:bg-white/80"
                }`}
              >
                <button
                  type="button"
                  className={`sv h min-h-11 w-full text-left text-sm px-4 py-3.5 transition-all duration-300 ease-out ${
                    open ? "bg-m text-white" : "text-m active:bg-m/5"
                  }`}
                  aria-pressed={open}
                  aria-expanded={open}
                  onClick={() => pick(i)}
                >
                  <span className="flex items-center justify-between gap-3">
                    <span className="flex items-center gap-3 min-w-0">
                      <span
                        className={`inline-block w-1.5 h-1.5 shrink-0 rounded-full transition-colors duration-300 ${open ? "bg-g" : "bg-g/50"}`}
                        aria-hidden="true"
                      />
                      <span className="min-w-0">{copy.title}</span>
                    </span>
                    <span
                      className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                        open ? "border-white/25 bg-white/10" : "border-d/10 bg-white/70"
                      }`}
                      aria-hidden="true"
                    >
                      <svg
                        viewBox="0 0 20 20"
                        width="14"
                        height="14"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        className={`transition-transform duration-300 ease-out ${open ? "rotate-180" : ""}`}
                      >
                        <path d="M5 7.5l5 5 5-5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                  </span>
                </button>
                <div
                  className={`grid transition-all duration-300 ease-out ${
                    open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0 pointer-events-none"
                  }`}
                  aria-hidden={!open}
                  inert={!open ? true : undefined}
                >
                  <div className="overflow-hidden">
                    <div className={`border-t transition-colors duration-300 ${open ? "border-d/10" : "border-transparent"}`}>
                      <div className="relative h-44 sm:h-52">
                        <Image
                          src={imgSrc}
                          alt={copy.title}
                          fill
                          sizes="100vw"
                          className="object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-m/20 to-transparent" />
                      </div>
                      <div className="p-4">
                        <p className="text-sm leading-7 text-d/85">{copy.description}</p>
                        <a
                          href="#contact"
                          className="btn mt-4 !py-2.5 !px-5 text-sm bg-g text-d"
                          onClick={() => {
                            window.dispatchEvent(new CustomEvent("hsa:select-service", { detail: copy.title }));
                          }}
                        >
                          {t.contact.consultButton}
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Desktop layout */}
        <div className="mt-8 lg:mt-6 hidden lg:grid lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] gap-4 lg:gap-6 lg:items-stretch">
          <div id="list" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2">
            {services.map((s, i) => {
              const copy = t.services.items[i] ?? { title: s.title };
              return (
                <button
                  key={s.title}
                  type="button"
                  className={`sv h min-h-11 w-full text-left text-sm lg:text-lg px-4 py-3 rounded-2xl border transition duration-200 ${
                    i === cur
                      ? "bg-m text-white border-m shadow-sm"
                      : "bg-iv/70 text-m border-d/10 hover:bg-m/5 hover:border-m/20"
                  }`}
                  aria-pressed={i === cur}
                  onClick={() => pick(i)}
                >
                  <span className="flex items-center gap-3">
                    <span className={`inline-block w-1.5 h-1.5 rounded-full ${i === cur ? "bg-g" : "bg-g/50"}`} aria-hidden="true" />
                    {copy.title}
                  </span>
                </button>
              );
            })}
          </div>
          <div className="rounded-3xl overflow-hidden bg-m text-white border border-d/10 shadow-sm lg:h-full lg:flex lg:flex-col">
            <div className={`transition-all duration-300 ease-out lg:flex lg:flex-col lg:h-full lg:min-h-0 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"}`}>
              <div className="relative h-48 sm:h-56 lg:h-auto lg:flex-1 lg:min-h-[180px]">
                <Image
                  id="pic"
                  src={img.src}
                  alt={currentCopy.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-m/30 to-transparent" />
              </div>
              <div className="p-5 lg:px-5 lg:py-4" aria-live="polite">
                <p className="text-xs font-semibold tracking-[0.16em] uppercase text-g/90">
                  {t.services.heading}
                </p>
                <h3 id="pt" className="h text-2xl lg:text-[1.7rem] mt-2 lg:mt-1.5">{currentCopy.title}</h3>
                <p id="pd" className="mt-2 lg:mt-1.5 text-sm lg:text-[15px] leading-7 lg:leading-6 text-white/85 max-w-prose">{currentCopy.description}</p>
                <a
                  id="ask"
                  href="#contact"
                  className="btn mt-5 lg:mt-4 !py-2.5 !px-5 text-sm bg-g text-d"
                  onClick={() => {
                    window.dispatchEvent(new CustomEvent("hsa:select-service", { detail: currentCopy.title }));
                  }}
                >
                  {t.contact.consultButton}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
