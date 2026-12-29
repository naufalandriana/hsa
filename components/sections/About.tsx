"use client";

import Image from "next/image";
import { useLang } from "@/components/LanguageProvider";

export function About() {
  const { t } = useLang();

  return (
    <section id="about" className="wrap py-14 md:py-24 grid md:grid-cols-2 gap-12 items-center">
      <div className="rv">
        <h2 className="h h2 text-m">{t.about.heading}</h2>
        <p className="mt-6 text-lg leading-8 max-w-prose">
          <strong>PT. Helau Sukses Abadi (HSA)</strong> {t.about.p1}
        </p>
        <p className="mt-5 rounded-2xl bg-white border border-g/40 p-5 leading-7 max-w-prose">
          {t.about.p2}
        </p>
        <p className="mt-6 font-serif italic text-2xl text-m border-l-4 border-g pl-4">{t.about.tagline}</p>
      </div>
      <div className="rv relative">
        <Image
          src="/images/about.webp"
          alt={t.about.imageAlt}
          width={1200}
          height={900}
          className="rounded-tl-[6rem] rounded-br-[6rem] w-full aspect-[4/3] object-cover"
        />
      </div>
    </section>
  );
}
