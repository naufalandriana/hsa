"use client";

import { useEffect, useRef, useState } from "react";
import { contact } from "@/data/contact";
import { services } from "@/data/services";

export function ConsultDialog() {
  const ref = useRef<HTMLDialogElement>(null);
  const [service, setService] = useState("");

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

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const company = String(data.get("company") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    const svc = String(data.get("service") || "").trim();
    const message = String(data.get("message") || "").trim();

    const subject = svc
      ? `Permintaan Konsultasi Layanan ${svc} - ${company || name}`
      : `Permintaan Konsultasi Pengiriman - ${company || name}`;

    const body = [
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

  return (
    <dialog id="dlg" ref={ref} aria-labelledby="dlg-title">
      <div className="bg-iv text-d p-6 md:p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-m">PT. Helau Sukses Abadi</p>
            <h2 id="dlg-title" className="h text-2xl md:text-3xl text-m mt-1">
              Konsultasikan kebutuhan Anda
            </h2>
          </div>
          <button
            type="button"
            className="min-h-11 min-w-11 rounded-full border border-d/20 text-d"
            aria-label="Tutup"
            onClick={() => ref.current?.close()}
          >
            ✕
          </button>
        </div>
        <p className="mt-3 text-sm leading-6 text-d/80">
          Isi detail singkat. Kami akan menindaklanjuti kebutuhan pengiriman Anda.
        </p>
        <form className="mt-6 grid gap-4" onSubmit={onSubmit}>
          <label className="grid gap-1.5 text-sm font-semibold">
            Nama
            <input name="name" required className="in font-normal" placeholder="Nama Anda" />
          </label>
          <label className="grid gap-1.5 text-sm font-semibold">
            Perusahaan
            <input name="company" className="in font-normal" placeholder="Nama perusahaan" />
          </label>
          <label className="grid gap-1.5 text-sm font-semibold">
            <span>No. Telepon <span className="font-normal text-d/50">(opsional)</span></span>
            <input name="phone" type="tel" className="in font-normal" placeholder="08xxxxxxxxxx" />
          </label>
          <label className="grid gap-1.5 text-sm font-semibold">
            Layanan
            <select
              name="service"
              className="in font-normal"
              value={service}
              onChange={(e) => setService(e.target.value)}
            >
              <option value="">Pilih layanan (opsional)</option>
              {services.map((s) => (
                <option key={s.title} value={s.title}>
                  {s.title}
                </option>
              ))}
            </select>
          </label>
          <label className="grid gap-1.5 text-sm font-semibold">
            Kebutuhan pengiriman
            <textarea
              name="message"
              required
              rows={4}
              className="in font-normal resize-y"
              placeholder="Jenis barang, asal, tujuan, jadwal, atau pertanyaan Anda"
            />
          </label>
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <button type="submit" className="btn bg-m text-white">
              Kirim via email
            </button>
            <button type="button" className="btn border border-m text-m" onClick={() => ref.current?.close()}>
              Batal
            </button>
          </div>
        </form>
      </div>
    </dialog>
  );
}
