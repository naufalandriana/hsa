import Image from "next/image";

export function About() {
  return (
    <section id="about" className="wrap py-14 md:py-24 grid md:grid-cols-2 gap-12 items-center">
      <div className="rv">
        <h2 className="h h2 text-m">Menghubungkan pabrik, menggerakkan bisnis lebih maju</h2>
        <p className="mt-6 text-lg leading-8 max-w-prose">
          <strong>PT. Helau Sukses Abadi (HSA)</strong> menawarkan solusi logistik terintegrasi yang menghubungkan kebutuhan industri, pengiriman barang, pengurusan kepabeanan, hingga distribusi.
        </p>
        <p className="mt-5 rounded-2xl bg-white border border-g/40 p-5 leading-7 max-w-prose">
          Satu mitra untuk membantu koordinasi rantai pasok, pengiriman, dan administrasi kepabeanan Anda.
        </p>
        <p className="mt-6 font-serif italic text-2xl text-m border-l-4 border-g pl-4">Where the goodness comes</p>
      </div>
      <div className="rv relative">
        <Image
          src="/images/about.webp"
          alt="Truk kontainer keluar dari gerbang pabrik"
          width={1200}
          height={900}
          className="rounded-tl-[6rem] rounded-br-[6rem] w-full aspect-[4/3] object-cover"
        />
      </div>
    </section>
  );
}
