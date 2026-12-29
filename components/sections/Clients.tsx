"use client";

import Image from "next/image";
import { clients } from "@/data/clients";
import { useLang } from "@/components/LanguageProvider";

function ClientItems({ hidden, nextLabel }: { hidden?: boolean; nextLabel: string }) {
  return (
    <>
      {clients.map((c) => (
        <div key={`${c.name}-${c.src}`} className={`cl ${c.bg}`}>
          <Image
            className={`${c.imgClass} w-auto h-auto object-contain`}
            src={c.src}
            alt={c.name}
            width={c.width}
            height={c.height}
          />
        </div>
      ))}
      <a
        href="#contact"
        tabIndex={hidden ? -1 : undefined}
        className="cl !border-2 !border-dashed !border-m text-m text-center h text-lg bg-white/40 whitespace-pre-line"
      >
        {nextLabel}
      </a>
    </>
  );
}

export function Clients() {
  const { t, lang } = useLang();
  const nextLabel = lang === "en" ? "Your company\nnext?" : "Perusahaan Anda\nberikutnya?";

  return (
    <section id="clients" className="wrap py-14 md:py-20">
      <h2 className="h h2 text-m">{t.clients.heading}</h2>
      <p className="mt-4 max-w-2xl leading-7">
        {t.clients.subtitle}
      </p>
      <div className="mq mt-8">
        <div className="mq-t md:block">
          <div className="mq-g md:grid md:grid-cols-4 md:gap-3">
            <ClientItems nextLabel={nextLabel} />
          </div>
          <div className="mq-g md:hidden" aria-hidden="true">
            <ClientItems hidden nextLabel={nextLabel} />
          </div>
        </div>
      </div>
    </section>
  );
}
