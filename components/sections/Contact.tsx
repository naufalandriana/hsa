"use client";

import { FiMail, FiMapPin } from "react-icons/fi";
import { SiGmail, SiWhatsapp } from "react-icons/si";
import { contact } from "@/data/contact";
import { useLang } from "@/components/LanguageProvider";

const row =
  "flex items-center gap-4 rounded-2xl bg-white p-4 text-d border border-transparent transition duration-200 hover:-translate-y-0.5 hover:border-g/30 motion-reduce:hover:translate-y-0";
const badge = "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl";

export function Contact() {
  const { t } = useLang();

  return (
    <section id="contact" className="wrap py-14 md:py-24">
      <div className="max-w-2xl">
        <span className="block h-1 w-12 rounded-full bg-g mb-3" aria-hidden="true"></span>
        <h2 className="h h2 text-m">{t.contact.heading}</h2>
        <p className="mt-4">{t.contact.subtitle}</p>
      </div>

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="relative overflow-hidden rounded-3xl bg-m text-white p-6 md:p-10">
          <div className="pointer-events-none absolute right-0 top-0 h-56 w-56 opacity-40 [background-image:radial-gradient(#C9A04A_1.5px,transparent_1.5px)] [background-size:18px_18px] [mask-image:radial-gradient(at_top_right,black,transparent_70%)]" aria-hidden="true"></div>
          <div className="relative">
            <h3 className="h text-2xl md:text-3xl">{t.contact.consultTitle}</h3>
            <p className="mt-4 leading-7 text-white/85 max-w-md">{t.contact.consultBody}</p>
            <button type="button" data-konsul="" className="btn mt-6 !rounded-2xl bg-g text-d w-full">
              {t.contact.consultButton}
            </button>

            <div className="mt-8 grid gap-3">
              <a href={contact.whatsappUrl} target="_blank" rel="noopener noreferrer" className={row}>
                <span className={`${badge} bg-[#25D366] text-white`}>
                  <SiWhatsapp size={22} aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block font-semibold">{t.contact.whatsappLabel}</span>
                  <span className="block text-sm">
                    {contact.phoneDisplay} <span className="text-xs text-d/60">({contact.phoneNote})</span>
                  </span>
                </span>
              </a>
              <a href={`mailto:${contact.email}`} className={row}>
                <span className={`${badge} bg-[#EA4335]/10 text-[#EA4335]`}>
                  <SiGmail size={22} aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block font-semibold">{t.contact.emailLabel}</span>
                  <span className="block text-sm break-all">{contact.email}</span>
                </span>
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col overflow-hidden rounded-3xl border border-g/40 bg-white">
          <iframe
            title={t.contact.addressTitle}
            className="block w-full h-64 lg:h-auto lg:flex-1 lg:min-h-64 border-0"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
            src={contact.mapEmbedUrl}
          />
          <div className="p-6">
            <h3 className="h flex items-center gap-2 text-xl text-m">
              <FiMapPin aria-hidden="true" /> {t.contact.addressTitle}
            </h3>
            <address className="not-italic mt-2 text-sm leading-6">
              {contact.addressLines.map((line) => (
                <span key={line} className="block">{line}</span>
              ))}
            </address>
            <a
              className="btn mt-5 !rounded-2xl w-full text-center border border-m text-m"
              target="_blank"
              rel="noopener noreferrer"
              href={contact.mapLink}
            >
              {t.contact.mapButton}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}