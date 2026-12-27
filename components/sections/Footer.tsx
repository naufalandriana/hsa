import Image from "next/image";
import { contact } from "@/data/contact";
import { Year } from "@/components/ui/Year";

const links = [
  { href: "#about", label: "About Us" },
  { href: "#services", label: "Services" },
  { href: "#advantages", label: "Why Choose Us" },
  { href: "#contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="bg-d text-white mt-2">
      <div className="wrap py-12 md:py-16 grid gap-10 md:grid-cols-3 items-start">
        <div>
          <div className="flex items-center gap-3">
            <Image src="/images/logo.png" alt="Logo HSA" width={552} height={567} className="h-12 w-auto shrink-0" />
            <div>
              <p className="h text-lg">Helau Sukses Abadi</p>
              <p className="text-sm text-white/70">Your Industrial Logistics Partner</p>
            </div>
          </div>
          <p className="mt-4 text-sm leading-6 text-white/75 max-w-sm">
            Solusi logistik terintegrasi untuk kebutuhan pengiriman, kepabeanan, pergudangan, dan distribusi industri.
          </p>
        </div>
        <div>
          <p className="h text-sm uppercase tracking-[0.2em] text-g">Navigasi</p>
          <nav className="mt-4 grid gap-2 text-sm">
            {links.map((l) => (
              <a key={l.href} href={l.href} className="text-white/80 hover:text-white transition">
                {l.label}
              </a>
            ))}
          </nav>
        </div>
        <div>
          <p className="h text-sm uppercase tracking-[0.2em] text-g">Kontak</p>
          <address className="not-italic mt-4 text-sm leading-6 text-white/80">
            {contact.addressLines.map((line, i) => (
              <span key={line}>
                {line}
                {i < contact.addressLines.length - 1 && <br />}
              </span>
            ))}
          </address>
          <a href={`mailto:${contact.email}`} className="mt-3 inline-block text-sm text-g hover:underline">
            {contact.email}
          </a>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="wrap py-5 flex flex-col sm:flex-row gap-2 justify-between text-xs text-white/60">
          <p>© <Year /> PT. Helau Sukses Abadi. All rights reserved.</p>
          <p className="font-serif italic text-white/50">Where the goodness comes</p>
        </div>
      </div>
    </footer>
  );
}
