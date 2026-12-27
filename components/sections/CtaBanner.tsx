import Image from "next/image";

export function CtaBanner() {
  return (
    <section className="relative mx-2 rounded-[2rem] overflow-hidden text-white bg-d">
      <Image
        src="/images/cta.webp"
        alt=""
        fill
        className="absolute inset-0 w-full h-full object-cover opacity-30"
        sizes="100vw"
      />
      <div className="relative wrap py-14 md:py-24 text-center">
        <h2 className="h h2">From factory gate to final destination</h2>
        <p className="mt-4 font-serif italic text-2xl text-g">Dari pintu pabrik hingga tujuan akhir</p>
        <a href="#contact" className="btn mt-8 bg-g text-d">Mulai konsultasi</a>
      </div>
    </section>
  );
}
