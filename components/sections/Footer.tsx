"use client";

import Image from "next/image";
import { contact } from "@/data/contact";
import { Year } from "@/components/ui/Year";
import { useLang } from "@/components/LanguageProvider";

export function Footer() {
  const { t } = useLang();
  const links = [
    { href: "#about", label: t.nav.about },
    { href: "#services", label: t.nav.services },
    { href: "#advantages", label: t.nav.advantages },
    { href: "#contact", label: t.nav.contact },
  ];

  return (
    <footer className="bg-d text-white mt-2">
      <div className="wrap py-10 md:py-16 grid grid-cols-[2fr_3fr] md:grid-cols-3 gap-x-5 gap-y-8 md:gap-10 items-start">
        <div className="col-span-2 md:col-span-1">
          <div className="flex items-center gap-3">
            <Image src="/images/logo.png" alt="HSA Logistics logo" width={552} height={567} className="h-12 w-auto shrink-0" />
            <div>
              <p className="h text-lg">Helau Sukses Abadi</p>
              <p className="text-sm text-white/70">{t.footer.tagline}</p>
            </div>
          </div>
          <p className="mt-4 text-sm leading-6 text-white/75 max-w-sm">
            {t.footer.description}
          </p>
        </div>
        
        <div className="min-w-0">
          <p className="h text-sm uppercase tracking-[0.2em] text-g">{t.footer.contactTitle}</p>
          <address className="not-italic mt-4 text-xs md:text-sm leading-5 md:leading-6 text-white/80">
            {contact.addressLines.map((line) => (
              <span key={line} className="block">{line}</span>
            ))}
          </address>
          <div className="mt-4 space-y-2 text-xs md:text-sm">
            <a
              href={contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-wrap items-center gap-x-2 text-white/85 hover:text-g transition"
            >
              <span className="text-g font-semibold">WA</span>
              <span className="whitespace-nowrap">{contact.phoneDisplay}</span>
              <span className="text-white/50 text-xs">({contact.phoneNote})</span>
            </a>
            <a href={`mailto:${contact.email}`} className="block break-all text-g hover:underline">
              {contact.email}
            </a>
          </div>
        </div>
        <div className="min-w-0">
          <p className="h text-sm uppercase tracking-[0.2em] text-g">{t.footer.navTitle}</p>
          <nav aria-label="Footer" className="mt-4 grid gap-2 text-sm">
            {links.map((l) => (
              <a key={l.href} href={l.href} className="text-white/80 hover:text-white transition">
                {l.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="wrap py-5 flex flex-col sm:flex-row gap-2 justify-between text-xs text-white/60">
          <p>&copy; <Year /> PT. Helau Sukses Abadi. {t.footer.rights}</p>
          <p className="font-serif italic text-white/50">{t.footer.bottomTagline}</p>
        </div>
      </div>
    </footer>
  );
}