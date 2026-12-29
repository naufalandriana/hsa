"use client";

import { MessagesSquare, Network, Route, Warehouse } from "lucide-react";
import { advantages } from "@/data/advantages";
import { useLang } from "@/components/LanguageProvider";

const icons = {
  network: Network,
  warehouse: Warehouse,
  "messages-square": MessagesSquare,
  route: Route,
} as const;

export function Advantages() {
  const { t, lang } = useLang();

  return (
    <section id="advantages" className="wrap py-14 md:py-24">
      <div className="rv max-w-2xl">
        <p className="text-sm font-semibold tracking-[0.18em] uppercase text-g">
          {lang === "en" ? "Why HSA" : "Kenapa HSA"}
        </p>
        <h2 className="h h2 text-m mt-2">{t.advantages.heading}</h2>
        <p className="mt-4 leading-7 text-d/85">
          {t.advantages.subtitle}
        </p>
      </div>

      <div id="val" className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-4">
        {advantages.map((v, i) => {
          const Icon = icons[v.icon];
          const copy = t.advantages.items[i];
          return (
            <article
              key={v.title}
              className="group rv min-w-0 rounded-3xl bg-white border border-d/10 p-5 sm:p-6 md:p-8 shadow-[0_1px_0_rgba(43,5,8,0.04)] transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-g/40"
            >
              <div className="flex items-start sm:items-center gap-4 min-w-0">
                <span className="inline-flex h-11 w-11 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-2xl bg-m text-g ring-1 ring-g/20 transition-colors duration-300 group-hover:bg-g group-hover:text-d group-hover:ring-g/40">
                  <Icon className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
                </span>
                <h3 className="h text-xl sm:text-2xl text-m min-w-0 break-words">{copy?.title ?? v.title}</h3>
              </div>
              <p className="mt-4 leading-7 text-d/85 break-words">{copy?.description ?? v.description}</p>
              <ul className="mt-5 pt-4 border-t border-g/40 space-y-2 text-sm font-semibold text-d/90">
                {(copy?.points ?? v.points).map((x) => (
                  <li key={x} className="flex gap-2.5 min-w-0">
                    <span
                      className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-g/15 text-g"
                      aria-hidden="true"
                    >
                      <svg
                        viewBox="0 0 20 20"
                        width="12"
                        height="12"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M4 10l4 4 8-8" />
                      </svg>
                    </span>
                    <span className="min-w-0 break-words">{x}</span>
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>

      <div className="mt-4 rounded-3xl bg-d text-white p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-5">
        <div className="max-w-xl min-w-0">
          <p className="h text-xl md:text-2xl">{t.contact.consultTitle}</p>
          <p className="mt-2 leading-7 text-white/80">
            {t.contact.consultBody}
          </p>
        </div>
        <a href="#contact" className="btn bg-g text-d text-center shrink-0 w-full md:w-auto">
          {t.nav.cta}
        </a>
      </div>
    </section>
  );
}
