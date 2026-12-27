import { contact } from "@/data/contact";

export function Contact() {
  return (
    <section id="contact" className="wrap py-14 md:py-24">
      <div className="max-w-2xl">
        <h2 className="h h2 text-m">Contact Us</h2>
        <p className="mt-4">Mari bergerak maju bersama. Ceritakan kebutuhan pengiriman Anda.</p>
      </div>
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-5 gap-5 items-start">
        <div className="w-full min-w-0 lg:col-span-2 rounded-3xl overflow-hidden bg-white border border-d/10">
          <iframe
            title="Peta lokasi kantor HSA"
            className="w-full h-72 md:h-60 block"
            width={600}
            height={288}
            style={{ width: "100%", minWidth: "100%", border: 0 }}
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
            src={contact.mapEmbedUrl}
          />
          <div className="p-6">
            <h3 className="h text-xl text-m">Alamat kantor</h3>
            <address className="not-italic mt-2 text-sm leading-6">
              {contact.addressLines.map((line, i) => (
                <span key={line}>
                  {line}
                  {i < contact.addressLines.length - 1 && <br />}
                </span>
              ))}
            </address>
            <a
              className="btn mt-5 w-full text-center border border-m text-m"
              target="_blank"
              rel="noopener noreferrer"
              href={contact.mapLink}
            >
              Buka di Google Maps
            </a>
          </div>
        </div>
        <div className="lg:col-span-3 rounded-3xl bg-m text-white p-6 md:p-10">
          <h3 className="h text-2xl md:text-3xl">Konsultasikan kebutuhan Anda</h3>
          <p className="mt-4 leading-7 text-white/85 max-w-md">
            Siapkan jenis barang, asal, tujuan, dan jadwal pengiriman, lalu isi form singkatnya.
          </p>
          <button type="button" data-konsul="" className="btn mt-6 bg-g text-d w-full sm:w-auto">
            Isi form konsultasi
          </button>
        </div>
      </div>
    </section>
  );
}
