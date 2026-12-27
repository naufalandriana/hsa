import { MessagesSquare, Network, Route, Warehouse } from "lucide-react";
import { advantages } from "@/data/advantages";

const icons = {
  network: Network,
  warehouse: Warehouse,
  "messages-square": MessagesSquare,
  route: Route,
} as const;

export function Advantages() {
  return (
    <section id="advantages" className="wrap py-14 md:py-24">
      <div className="rv max-w-2xl">
        <p className="text-sm font-semibold tracking-[0.18em] uppercase text-g">Kenapa HSA</p>
        <h2 className="h h2 text-m mt-2">Why Choose Us</h2>
        <p className="mt-4 leading-7 text-d/85">
          Pengiriman industri butuh lebih dari sekadar angkut barang. Dibutuhkan koordinasi yang rapi,
          dokumen yang tertib, dan komunikasi yang bisa diandalkan.
        </p>
      </div>

      <div id="val" className="mt-10 grid md:grid-cols-2 gap-4">
        {advantages.map((v) => {
          const Icon = icons[v.icon];
          return (
            <article
              key={v.title}
              className="group rv rounded-3xl bg-white border border-d/10 p-6 md:p-8 shadow-[0_1px_0_rgba(43,5,8,0.04)] transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-g/40"
            >
              <div className="flex items-center gap-4">
                <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-m text-g ring-1 ring-g/20 transition-colors duration-300 group-hover:bg-g group-hover:text-d group-hover:ring-g/40">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="h text-2xl text-m">{v.title}</h3>
              </div>
              <p className="mt-4 leading-7 text-d/85">{v.description}</p>
              <ul className="mt-5 pt-4 border-t border-g/40 space-y-2 text-sm font-semibold text-d/90">
                {v.points.map((x) => (
                  <li key={x} className="flex gap-2.5">
                    <span
                      className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-g/15 text-g"
                      aria-hidden="true"
                    >
                      <svg
                        viewBox="0 0 20 20"
                        width="12"
                        height="12"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M4 10l4 4 8-8" />
                      </svg>
                    </span>
                    <span>{x}</span>
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>

      <div className="mt-4 rounded-3xl bg-d text-white p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-5">
        <div className="max-w-xl">
          <p className="h text-xl md:text-2xl">Butuh mitra yang responsif dan jelas alurnya?</p>
          <p className="mt-2 leading-7 text-white/80">
            Ceritakan jenis barang, asal, tujuan, dan jadwal Anda. Kami bantu arahkan opsi yang paling sesuai.
          </p>
        </div>
        <a href="#contact" className="btn bg-g text-d text-center shrink-0">
          Diskusikan kebutuhan
        </a>
      </div>
    </section>
  );
}
