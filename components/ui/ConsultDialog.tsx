"use client";

import { useEffect, useRef, useState } from "react";
import { SiGmail, SiWhatsapp } from "react-icons/si";
import { contact } from "@/data/contact";
import { services } from "@/data/services";
import { useLang } from "@/components/LanguageProvider";

const countryCodes = [
  { code: "+62", flag: "🇮🇩", label: "Indonesia" },
  { code: "+65", flag: "🇸🇬", label: "Singapore" },
  { code: "+60", flag: "🇲🇾", label: "Malaysia" },
  { code: "+66", flag: "🇹🇭", label: "Thailand" },
  { code: "+63", flag: "🇵🇭", label: "Philippines" },
  { code: "+84", flag: "🇻🇳", label: "Vietnam" },
  { code: "+81", flag: "🇯🇵", label: "Japan" },
  { code: "+82", flag: "🇰🇷", label: "South Korea" },
  { code: "+86", flag: "🇨🇳", label: "China" },
  { code: "+91", flag: "🇮🇳", label: "India" },
  { code: "+971", flag: "🇦🇪", label: "UAE" },
  { code: "+966", flag: "🇸🇦", label: "Saudi Arabia" },
  { code: "+61", flag: "🇦🇺", label: "Australia" },
  { code: "+44", flag: "🇬🇧", label: "United Kingdom" },
  { code: "+1", flag: "🇺🇸", label: "United States" },
] as const;

export function ConsultDialog() {
  const ref = useRef<HTMLDialogElement>(null);
  const [service, setService] = useState("");
  const [countryCode, setCountryCode] = useState("+62");
  const { lang, t } = useLang();

  useEffect(() => {
    const dlg = ref.current;
    if (!dlg) return;

    const open = () => {
      if (!dlg.open) dlg.showModal();
    };
    const onClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest("[data-konsul]")) {
        e.preventDefault();
        open();
      }
      if (target === dlg) dlg.close();
    };
    const onService = (e: Event) => {
      const detail = (e as CustomEvent<string>).detail;
      if (typeof detail === "string") setService(detail);
      open();
    };

    document.addEventListener("click", onClick);
    window.addEventListener("hsa:select-service", onService as EventListener);
    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener("hsa:select-service", onService as EventListener);
    };
  }, []);

  const serviceOptions = services.map((s, i) => t.services.items[i]?.title ?? s.title);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const via = (e.nativeEvent as SubmitEvent).submitter?.getAttribute("value");
    const data = new FormData(form);
    const get = (key: string) => String(data.get(key) || "").trim();
    const name = get("name");
    const company = get("company");
    const country = get("countryCode") || "+62";
    let phoneDigits = get("phone").replace(/\D/g, "");
    const ccDigits = country.replace("+", "");
    if (ccDigits && phoneDigits.startsWith(ccDigits)) phoneDigits = phoneDigits.slice(ccDigits.length);
    phoneDigits = phoneDigits.replace(/^0+/, "");
    const phone = phoneDigits ? `${country}${phoneDigits}` : "";
    const svc = get("service");
    const message = get("message");
    const en = lang === "en";

    const subject = en
      ? svc
        ? `Consultation Request for ${svc} - ${company || name}`
        : `Shipping Consultation Request - ${company || name}`
      : svc
        ? `Permintaan Konsultasi Layanan ${svc} - ${company || name}`
        : `Permintaan Konsultasi Pengiriman - ${company || name}`;

    const body = (
      en
        ? [
            "Dear HESUKA Logistics Team,",
            "",
            `My name is ${name}${company ? ` from ${company}` : ""}.`,
            `I'm reaching out through the HESUKA Logistics website to ${svc ? `consult about ${svc}.` : "consult about my shipping needs."}`,
            "",
            "My details:",
            `Name    : ${name}`,
            `Company : ${company || "-"}`,
            `Phone   : ${phone || "-"}`,
            `Service : ${svc || "General consultation"}`,
            "",
            "Shipping needs / message:",
            message,
            "",
            "I look forward to your information and quotation. Thank you.",
            "",
            "Best regards,",
            name,
          ]
        : [
            "Yth. Tim HESUKA Logistics,",
            "",
            `Perkenalkan, saya ${name}${company ? ` dari ${company}` : ""}.`,
            `Saya menghubungi melalui website HESUKA Logistics untuk ${svc ? `berkonsultasi mengenai layanan ${svc}.` : "berkonsultasi mengenai kebutuhan pengiriman."}`,
            "",
            "Berikut detail informasi saya:",
            `Nama        : ${name}`,
            `Perusahaan  : ${company || "-"}`,
            `No. Telepon : ${phone || "-"}`,
            `Layanan     : ${svc || "Konsultasi umum"}`,
            "",
            "Detail kebutuhan pengiriman:",
            message,
            "",
            "Besar harapan saya dapat menerima informasi dan penawaran lebih lanjut. Terima kasih.",
            "",
            "Hormat saya,",
            name,
          ]
    ).join("\n");

    let url: string;
    if (via === "gmail") {
      url = `https://mail.google.com/mail/u/0/?fs=1&tf=cm&source=mailto&to=${encodeURIComponent(contact.email)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    } else {
      const wa = new URL(contact.whatsappUrl);
      wa.searchParams.set("text", body);
      url = wa.toString();
    }

    window.open(url, "_blank", "noopener,noreferrer");
    ref.current?.close();
    form.reset();
    setService("");
    setCountryCode("+62");
  };

  const copy = lang === "en"
    ? {
        title: "Discuss your needs",
        intro: "Fill in a few details. We'll follow up on your shipping needs.",
        name: "Name",
        namePh: "Your name",
        company: "Company",
        companyPh: "Company name",
        phone: "Phone number",
        phonePh: "81234567890",
        phoneTitle: "Enter a valid phone number",
        service: "Service",
        servicePh: "Select a service (optional)",
        need: "Shipping needs",
        needPh: "Cargo type, origin, destination, schedule, or your question",
        via: "Send via",
        close: "Close",
      }
    : {
        title: "Konsultasikan kebutuhan Anda",
        intro: "Isi detail singkat. Kami akan menindaklanjuti kebutuhan pengiriman Anda.",
        name: "Nama",
        namePh: "Nama Anda",
        company: "Perusahaan",
        companyPh: "Nama perusahaan",
        phone: "No. Telepon",
        phonePh: "81234567890",
        phoneTitle: "Masukkan nomor telepon yang valid",
        service: "Layanan",
        servicePh: "Pilih layanan (opsional)",
        need: "Kebutuhan pengiriman",
        needPh: "Jenis barang, asal, tujuan, jadwal, atau pertanyaan Anda",
        via: "Kirim lewat",
        close: "Tutup",
      };

  return (
    <dialog
      id="dlg"
      ref={ref}
      aria-labelledby="dlg-title"
      style={{ borderRadius: 24, overflow: "hidden", padding: 0, border: 0, maxHeight: "90dvh", background: "transparent" }}
    >
      <div className="max-h-[90dvh] overflow-y-auto overscroll-contain bg-iv text-d p-6 md:p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-m">PT. Helau Sukses Abadi</p>
            <h2 id="dlg-title" className="h text-2xl md:text-3xl text-m mt-1">{copy.title}</h2>
          </div>
          <button
            type="button"
            className="min-h-11 min-w-11 rounded-full border border-d/20 text-d"
            aria-label={copy.close}
            onClick={() => ref.current?.close()}
          >
            <span aria-hidden="true" className="text-lg leading-none">&times;</span>
          </button>
        </div>
        <p className="mt-3 text-sm leading-6 text-d/80">{copy.intro}</p>
        <form className="mt-6 grid gap-4" onSubmit={onSubmit}>
          <label className="grid gap-1.5 text-sm font-semibold">
            {copy.name}
            <input name="name" required className="in font-normal" placeholder={copy.namePh} />
          </label>
          <label className="grid gap-1.5 text-sm font-semibold">
            {copy.company}
            <input name="company" className="in font-normal" placeholder={copy.companyPh} />
          </label>
          <label className="grid gap-1.5 text-sm font-semibold">
            {copy.phone}
            <div className="flex gap-2">
              <select
                name="countryCode"
                aria-label={lang === "en" ? "Country code" : "Kode negara"}
                className="in font-normal !w-[112px] shrink-0 !px-2"
                value={countryCode}
                onChange={(e) => setCountryCode(e.target.value)}
              >
                {countryCodes.map((c) => (
                  <option key={c.code + c.label} value={c.code}>
                    {c.flag} {c.code}
                  </option>
                ))}
              </select>
              <input
                name="phone"
                type="tel"
                required
                inputMode="numeric"
                autoComplete="tel-national"
                pattern="[0-9]{6,15}"
                minLength={6}
                maxLength={15}
                title={copy.phoneTitle}
                className="in font-normal min-w-0"
                placeholder={copy.phonePh}
                onInput={(e) => {
                  const input = e.currentTarget;
                  let v = input.value.replace(/\D/g, "");
                  const cc = countryCode.replace("+", "");
                  if (cc && v.startsWith(cc)) v = v.slice(cc.length);
                  v = v.replace(/^0+/, "");
                  input.value = v;
                }}
              />
            </div>
          </label>
          <label className="grid gap-1.5 text-sm font-semibold">
            {copy.service}
            <select name="service" className="in font-normal" value={service} onChange={(e) => setService(e.target.value)}>
              <option value="">{copy.servicePh}</option>
              {serviceOptions.map((name) => (
                <option key={name} value={name}>{name}</option>
              ))}
            </select>
          </label>
          <label className="grid gap-1.5 text-sm font-semibold">
            {copy.need}
            <textarea name="message" required rows={4} className="in font-normal resize-y" placeholder={copy.needPh} />
          </label>
          <fieldset className="pt-2">
            <legend className="text-sm font-semibold mb-2">{copy.via}</legend>
            <div className="grid grid-cols-1 min-[360px]:grid-cols-2 gap-3">
              <button type="submit" value="whatsapp" className="inline-flex min-h-12 w-full items-center justify-center gap-2 whitespace-nowrap rounded-full px-4 text-sm font-semibold transition bg-m text-white hover:opacity-90">
                <SiWhatsapp size={18} className="shrink-0" aria-hidden="true" />
                <span>WhatsApp</span>
              </button>
              <button type="submit" value="gmail" className="inline-flex min-h-12 w-full items-center justify-center gap-2 whitespace-nowrap rounded-full px-4 text-sm font-semibold transition border border-m bg-white text-m hover:bg-m/5">
                <SiGmail size={18} className="shrink-0" aria-hidden="true" />
                <span>Gmail</span>
              </button>
            </div>
          </fieldset>
        </form>
      </div>
    </dialog>
  );
}