"use client";

import { useEffect, useRef, useState } from "react";
import { contact } from "@/data/contact";
import { services } from "@/data/services";
import { useLang } from "@/components/LanguageProvider";

export function ConsultDialog() {
  const ref = useRef<HTMLDialogElement>(null);
  const [service, setService] = useState("");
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
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const company = String(data.get("company") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    const svc = String(data.get("service") || "").trim();
    const message = String(data.get("message") || "").trim();

    const subject =
      lang === "en"
        ? (svc
            ? `Consultation Request for ${svc} - ${company || name}`
            : `Shipping Consultation Request - ${company || name}`)
        : (svc
            ? `Permintaan Konsultasi Layanan ${svc} - ${company || name}`
            : `Permintaan Konsultasi Pengiriman - ${company || name}`);

    const body =
      lang === "en"
        ? [
            "Dear HESUKA Logistics Team,",
            "",
            `My name is ${name}${company ? ` from ${company}` : ""}.`,
            `I'm reaching out through the HESUKA Logistics website to ${svc ? `consult about ${svc}.` : "consult about my shipping needs."}`,
            "",
            "My details:",
            `Name             : ${name}`,
            `Company          : ${company || "-"}`,
            `Phone            : ${phone || "-"}`,
            `Service          : ${svc || "General consultation"}`,
            `WhatsApp (HSA)   : ${contact.phoneDisplay} (${contact.phoneNote})`,
            "",
            "Shipping needs / message:",
            message,
            "",
            "I look forward to your information and quotation. Thank you.",
            "",
            "Best regards,",
            name,
          ].join("\n")
        : [
            "Yth. Tim HESUKA Logistics,",
            "",
            `Perkenalkan, saya ${name}${company ? ` dari ${company}` : ""}.`,
            `Saya menghubungi melalui website HESUKA Logistics untuk ${svc ? `berkonsultasi mengenai layanan ${svc}.` : "berkonsultasi mengenai kebutuhan pengiriman."}`,
            "",
            "Berikut detail informasi saya:",
            `Nama             : ${name}`,
            `Perusahaan       : ${company || "-"}`,
            `No. Telepon      : ${phone || "-"}`,
            `Layanan          : ${svc || "Konsultasi umum"}`,
            `WhatsApp (HSA)   : ${contact.phoneDisplay} (${contact.phoneNote})`,
            "",
            "Detail kebutuhan pengiriman:",
            message,
            "",
            "Besar harapan saya dapat menerima informasi dan penawaran lebih lanjut. Terima kasih atas perhatian dan kerja samanya.",
            "",
            "Hormat saya,",
            name,
          ].join("\n");

    const gmailUrl = `https://mail.google.com/mail/u/0/?fs=1&tf=cm&source=mailto&to=${encodeURIComponent(contact.email)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    window.open(gmailUrl, "_blank", "noopener,noreferrer");
    ref.current?.close();
    form.reset();
    setService("");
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
        phoneOpt: "(optional)",
        phonePh: "+62...",
        service: "Service",
        servicePh: "Select a service (optional)",
        need: "Shipping needs",
        needPh: "Cargo type, origin, destination, schedule, or your question",
        send: "Send via email",
        cancel: "Cancel",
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
        phoneOpt: "(opsional)",
        phonePh: "08xxxxxxxxxx",
        service: "Layanan",
        servicePh: "Pilih layanan (opsional)",
        need: "Kebutuhan pengiriman",
        needPh: "Jenis barang, asal, tujuan, jadwal, atau pertanyaan Anda",
        send: "Kirim via email",
        cancel: "Batal",
        close: "Tutup",
      };

  return (
    <dialog id="dlg" ref={ref} aria-labelledby="dlg-title">
      <div className="bg-iv text-d p-6 md:p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-m">PT. Helau Sukses Abadi</p>
            <h2 id="dlg-title" className="h text-2xl md:text-3xl text-m mt-1">
              {copy.title}
            </h2>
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
        <p className="mt-3 text-sm leading-6 text-d/80">
          {copy.intro}
        </p>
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
            <span>{copy.phone} <span className="font-normal text-d/50">{copy.phoneOpt}</span></span>
            <input name="phone" type="tel" className="in font-normal" placeholder={copy.phonePh} />
          </label>
          <label className="grid gap-1.5 text-sm font-semibold">
            {copy.service}
            <select
              name="service"
              className="in font-normal"
              value={service}
              onChange={(e) => setService(e.target.value)}
            >
              <option value="">{copy.servicePh}</option>
              {serviceOptions.map((name) => (
                <option key={name} value={name}>
                  {name}
                </option>
              ))}
            </select>
          </label>
          <label className="grid gap-1.5 text-sm font-semibold">
            {copy.need}
            <textarea
              name="message"
              required
              rows={4}
              className="in font-normal resize-y"
              placeholder={copy.needPh}
            />
          </label>
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <button type="submit" className="btn bg-m text-white">
              {copy.send}
            </button>
            <button type="button" className="btn border border-m text-m" onClick={() => ref.current?.close()}>
              {copy.cancel}
            </button>
          </div>
        </form>
      </div>
    </dialog>
  );
}
