"use client";

import { FiArrowUpRight, FiMail, FiMapPin } from "react-icons/fi";
import { SiWhatsapp } from "react-icons/si";
import { contact } from "@/data/contact";
import { useLang } from "@/components/LanguageProvider";

// kartu kontak gaya "kaca": satu warna dengan latar merah, aksen emas
const row =
  "group flex items-center gap-4 rounded-2xl border border-white/15 bg-white/[0.07] p-4 transition duration-300 hover:border-g/70 hover:bg-white/[0.12]";
const badge =
  "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-g/15 text-g ring-1 ring-g/30 transition duration-300 group-hover:bg-g group-hover:text-d";
const label = "block text-[11px] font-semibold uppercase tracking-[0.16em] text-g";
const arrow =
  "ml-auto shrink-0 text-white/40 transition duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-g";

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
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-m to-d text-white p-6 md:p-10">
          <div className="pointer-events-none absolute right-0 top-0 h-56 w-56 opacity-40 [background-image:radial-gradient(#C9A04A_1.5px,transparent_1.5px)] [background-size:18px_18px] [mask-image:radial-gradient(at_top_right,black,transparent_70%)]" aria-hidden="true"></div>
          <div className="relative flex h-full flex-col">
            <h3 className="h text-2xl md:text-3xl">{t.contact.consultTitle}</h3>
            <p className="mt-4 leading-7 text-white/80 max-w-md">{t.contact.consultBody}</p>
            <button type="button" data-konsul="" className="btn mt-6 !flex w-full items-center justify-center gap-2 bg-g text-d hover:brightness-110">
              {t.contact.consultButton}
              <FiArrowUpRight size={18} aria-hidden="true" />
            </button>

            <div className="mt-8 grid gap-3 lg:mt-auto lg:pt-8">
              <a href={contact.whatsappUrl} target="_blank" rel="noopener noreferrer" className={row}>
                <span className={badge}>
                  <SiWhatsapp size={20} aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className={label}>{t.contact.whatsappLabel}</span>
                  <span className="mt-0.5 block font-semibold">{contact.phoneDisplay}</span>
                  <span className="block text-xs text-white/60">{contact.phoneNote}</span>
                </span>
                <FiArrowUpRight size={18} className={arrow} aria-hidden="true" />
              </a>
              <a href={`mailto:${contact.email}`} className={row}>
                <span className={badge}>
                  <FiMail size={20} aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className={label}>{t.contact.emailLabel}</span>
                  <span className="mt-0.5 block font-semibold text-sm break-all">{contact.email}</span>
                </span>
                <FiArrowUpRight size={18} className={arrow} aria-hidden="true" />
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
            loading="lazy"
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
              className="btn mt-5 w-full text-center border border-m text-m"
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