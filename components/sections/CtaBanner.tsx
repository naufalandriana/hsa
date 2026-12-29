"use client";

import Image from "next/image";
import { useLang } from "@/components/LanguageProvider";

export function CtaBanner() {
  const { t } = useLang();

  return (
    <section className="relative mx-2 rounded-[2rem] overflow-hidden text-white bg-d">
      <Image
        src="/images/cta.webp"
        alt=""
        fill
        className="absolute inset-0 w-full h-full object-cover opacity-30"
        sizes="100vw"
      />
      <div className="relative wrap py-14 md:py-24 text-center">
        <h2 className="h h2">{t.cta.heading}</h2>
        <p className="mt-4 font-serif italic text-2xl text-g">{t.cta.subtitle}</p>
        <a href="#contact" className="btn mt-8 bg-g text-d">{t.cta.button}</a>
      </div>
    </section>
  );
}
