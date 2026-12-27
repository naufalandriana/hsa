"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { services } from "@/data/services";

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

  useEffect(() => {
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, []);

  const pick = (i: number) => {
    if (i === cur) return;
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
  const img = serviceImages[current.image];

  return (
    <section id="services" className="mx-2 rounded-[2rem] bg-white py-14 md:py-20">
      <div className="wrap w-full">
        <p className="text-sm font-semibold tracking-[0.18em] uppercase text-g">Layanan kami</p>
        <h2 className="h h2 text-m mt-2">Our Services</h2>
        <p className="mt-4 max-w-2xl leading-7 text-d/80">
          Pilih layanan yang Anda butuhkan, lalu konsultasikan detail pengirimannya dengan tim kami.
        </p>
        <div className="mt-8 lg:mt-10 grid lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] gap-4 lg:gap-8 items-start">
          <div id="list" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2">
            {services.map((s, i) => (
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
                  {s.title}
                </span>
              </button>
            ))}
          </div>
          <div className="rounded-3xl overflow-hidden bg-m text-white border border-d/10 shadow-sm">
            <div className={`transition-all duration-300 ease-out ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"}`}>
              <div className="relative h-48 sm:h-56 lg:h-64">
                <Image
                  id="pic"
                  src={img.src}
                  alt={current.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-m/30 to-transparent" />
              </div>
              <div className="p-5 lg:p-6" aria-live="polite">
                <p className="text-xs font-semibold tracking-[0.16em] uppercase text-g/90">Layanan terpilih</p>
                <h3 id="pt" className="h text-2xl mt-2">{current.title}</h3>
                <p id="pd" className="mt-2 text-sm lg:text-base leading-7 text-white/85 max-w-prose">{current.description}</p>
                <a
                  id="ask"
                  href="#contact"
                  className="btn mt-5 !py-2.5 !px-5 text-sm bg-g text-d"
                  onClick={() => {
                    window.dispatchEvent(new CustomEvent("hsa:select-service", { detail: current.title }));
                  }}
                >
                  Tanyakan layanan ini
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
