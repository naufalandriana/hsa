"use client";

import { useEffect } from "react";
import { steps } from "@/data/steps";
import { useLang } from "@/components/LanguageProvider";

export function Process() {
  const { t } = useLang();

  useEffect(() => {
    const track = document.getElementById("track") as HTMLElement | null;
    const bar = document.getElementById("bar") as HTMLElement | null;
    const stepsEl = document.getElementById("steps");
    if (!track || !bar || !stepsEl) return;

    const sc = () => {
      const items = Array.from(document.querySelectorAll<HTMLElement>(".st"));
      if (items.length === 0) return;
      const last = items[items.length - 1];
      const wide = window.innerWidth >= 1024;
      const len = wide ? last.offsetLeft : last.offsetTop;
      // garis mulai jalan pas daftar step nyampe titik ini di layar
      // (0.5 = tengah layar; kecilin biar mulainya makin telat)
      const start = window.innerHeight * (wide ? 0.6 : 0.5);
      const distance = wide ? window.innerHeight * 0.35 : len || 1;
      const p = Math.max(0, Math.min(1, (start - stepsEl.getBoundingClientRect().top) / distance));
      Object.assign(track.style, wide ? { width: len + "px", height: "4px" } : { width: "4px", height: len + "px" });
      Object.assign(bar.style, wide ? { width: p * 100 + "%", height: "100%" } : { width: "100%", height: p * 100 + "%" });
      items.forEach((l, i) => {
        const pos = wide ? l.offsetLeft : l.offsetTop;
        l.classList.toggle("lit", p > 0 && p >= pos / (len || 1) - 0.01);
      });
    };

    window.addEventListener("resize", sc);
    window.addEventListener("scroll", sc, { passive: true });
    sc();
    return () => {
      window.removeEventListener("resize", sc);
      window.removeEventListener("scroll", sc);
    };
  }, []);

  return (
    <section id="process" className="mx-2 rounded-[2rem] bg-m text-white py-14 md:py-24">
      <div className="wrap">
        <h2 className="h h2">{t.process.heading}</h2>
        <p className="mt-4 text-white/80">{t.process.subtitle}</p>
        <div id="flow" className="relative mt-10">
          <div id="track" className="absolute left-[11px] top-[11px] w-1 h-0 rounded-full bg-white/20">
            <div id="bar" className="rounded-full bg-g w-full h-0"></div>
          </div>
          <ol id="steps" className="relative grid grid-cols-1 lg:grid-cols-4 gap-10 lg:gap-8">
            {steps.map((s, i) => {
              const copy = t.process.steps[i];
              return (
                <li key={s.title} className="st relative pl-12 lg:pl-0 lg:pt-12">
                  <span className="dot absolute left-0 top-0 w-[26px] h-[26px] rounded-full border-4 border-g bg-m transition" aria-hidden="true"></span>
                  <h3 className="h text-2xl text-g">{i + 1}. {copy?.title ?? s.title}</h3>
                  <p className="mt-3 text-white/85">{copy?.description ?? s.description}</p>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}