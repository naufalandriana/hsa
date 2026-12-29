"use client";

import Image from "next/image";
import { useLang } from "@/components/LanguageProvider";

export function About() {
  const { t } = useLang();

  return (
    <section id="about" className="relative overflow-hidden">
      <div className="pointer-events-none absolute right-0 top-0 h-56 w-56 md:h-80 md:w-80 opacity-30 [background-image:radial-gradient(#7A1420_1.5px,transparent_1.5px)] [background-size:18px_18px] [mask-image:radial-gradient(at_top_right,black,transparent_70%)]" aria-hidden="true"></div>
      <div className="pointer-events-none absolute left-0 bottom-0 h-56 w-56 md:h-80 md:w-80 opacity-30 [background-image:radial-gradient(#7A1420_1.5px,transparent_1.5px)] [background-size:18px_18px] [mask-image:radial-gradient(at_bottom_left,black,transparent_70%)]" aria-hidden="true"></div>

      <div className="relative wrap py-14 md:py-24 grid gap-6 md:grid-cols-2 md:gap-x-14 items-center">
        <div className="rv md:col-start-1 md:row-start-1 md:self-end">
          <span className="block h-1 w-12 rounded-full bg-g mb-3" aria-hidden="true"></span>
          <h2 className="h h2 text-m">{t.about.heading}</h2>
        </div>

        <div className="rv md:col-start-2 md:row-start-1 md:row-span-2">
          <Image
            src="/images/about.webp"
            alt={t.about.imageAlt}
            width={1200}
            height={900}
            sizes="(min-width: 768px) 50vw, 100vw"
            className="w-full aspect-[4/3] md:aspect-square object-cover rounded-3xl"
          />
        </div>

        <div className="rv md:col-start-1 md:row-start-2 md:self-start">
          <p className="text-base md:text-lg leading-7 md:leading-8 max-w-prose">
            <strong>PT. Helau Sukses Abadi (HSA)</strong> {t.about.p1}
          </p>
          <div className="mt-5 max-w-prose overflow-hidden rounded-3xl border border-g/40 bg-white">
            <p className="p-5 md:p-6 leading-7">{t.about.p2}</p>
            <p className="bg-m px-5 md:px-6 py-4 font-serif italic text-xl md:text-2xl text-white">
              {t.about.tagline}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}