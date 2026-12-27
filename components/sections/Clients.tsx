import Image from "next/image";
import { clients } from "@/data/clients";

function ClientItems({ hidden }: { hidden?: boolean }) {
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
        className="cl !border-2 !border-dashed !border-m text-m text-center h text-lg bg-white/40"
      >
        Perusahaan Anda
        <br />
        berikutnya?
      </a>
    </>
  );
}

export function Clients() {
  return (
    <section id="clients" className="wrap py-14 md:py-20">
      <h2 className="h h2 text-m">Klien kami</h2>
      <p className="mt-4 max-w-2xl leading-7">
        Dipercaya untuk mendukung kebutuhan logistik pelaku industri. Daftar ini terus bertumbuh, dan kami siap menyambut perusahaan Anda sebagai mitra berikutnya.
      </p>
      <div className="mq mt-8">
        <div className="mq-t md:block">
          <div className="mq-g md:grid md:grid-cols-4 md:gap-3">
            <ClientItems />
          </div>
          <div className="mq-g md:hidden" aria-hidden="true">
            <ClientItems hidden />
          </div>
        </div>
      </div>
    </section>
  );
}
