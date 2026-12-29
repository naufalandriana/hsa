"use client";

import { contact } from "@/data/contact";
import { useLang } from "@/components/LanguageProvider";

export function Contact() {
  const { t } = useLang();

  return (
    <section id="contact" className="wrap py-14 md:py-24">
      <div className="max-w-2xl">
        <h2 className="h h2 text-m">{t.contact.heading}</h2>
        <p className="mt-4">{t.contact.subtitle}</p>
      </div>
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-5 gap-5 items-start">
        <div className="w-full min-w-0 lg:col-span-2 rounded-3xl overflow-hidden bg-white border border-d/10">
          <iframe
            title={t.contact.addressTitle}
            className="w-full h-72 md:h-60 block"
            width={600}
            height={288}
            style={{ width: "100%", minWidth: "100%", border: 0 }}
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
            src={contact.mapEmbedUrl}
          />
          <div className="p-6">
            <h3 className="h text-xl text-m">{t.contact.addressTitle}</h3>
            <address className="not-italic mt-2 text-sm leading-6">
              {contact.addressLines.map((line, i) => (
                <span key={line}>
                  {line}
                  {i < contact.addressLines.length - 1 && <br />}
                </span>
              ))}
            </address>
            <div className="mt-5 space-y-3 text-sm">
              <a
                href={contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 rounded-2xl border border-g/30 bg-iv/60 px-4 py-3 hover:border-m/30 transition"
              >
                <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-m/10 text-m font-bold text-[11px]">
                  WA
                </span>
                <span className="min-w-0">
                  <span className="block font-semibold text-d">{t.contact.whatsappLabel}</span>
                  <span className="block text-d/80">{contact.phoneDisplay}</span>
                  <span className="block text-xs text-d/55">{contact.phoneNote}</span>
                </span>
              </a>
              <a
                href={`mailto:${contact.email}`}
                className="flex items-start gap-3 rounded-2xl border border-g/30 bg-iv/60 px-4 py-3 hover:border-m/30 transition"
              >
                <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-m/10 text-m font-bold text-[11px]">
                  @
                </span>
                <span className="min-w-0">
                  <span className="block font-semibold text-d">{t.contact.emailLabel}</span>
                  <span className="block text-d/80 break-all">{contact.email}</span>
                </span>
              </a>
            </div>
            <a
              className="btn mt-5 w-full text-center border border-m text-m"
              target="_blank"
              rel="noopener noreferrer"
              href={contact.mapLink}
            >
              {t.contact.mapButton}
            </a>
          </div>
        </div>
        <div className="lg:col-span-3 rounded-3xl bg-m text-white p-6 md:p-10">
          <h3 className="h text-2xl md:text-3xl">{t.contact.consultTitle}</h3>
          <p className="mt-4 leading-7 text-white/85 max-w-md">
            {t.contact.consultBody}
          </p>
          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            <a
              href={contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn bg-white text-m w-full sm:w-auto"
            >
              WhatsApp
            </a>
            <button type="button" data-konsul="" className="btn bg-g text-d w-full sm:w-auto">
              {t.contact.consultButton}
            </button>
          </div>
          <p className="mt-4 text-sm text-white/70">
            {contact.phoneDisplay} <span className="text-white/50">({contact.phoneNote})</span>
          </p>
        </div>
      </div>
    </section>
  );
}
