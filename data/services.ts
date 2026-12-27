export type Service = {
  title: string;
  description: string;
  image: "sea" | "air" | "wh" | "land";
};

export const services: Service[] = [
  {
    title: "Freight Forwarding & Cargo",
    description:
      "Pengiriman internasional dan koordinasi kargo via laut, udara, maupun darat.",
    image: "sea",
  },
  {
    title: "PPJK & Customs Clearance",
    description:
      "Pendampingan administrasi kepabeanan impor dan ekspor: kelengkapan dokumen, komunikasi, dan tindak lanjut proses clearance.",
    image: "air",
  },
  {
    title: "Bonded Zone & Warehouse",
    description:
      "Dukungan kebutuhan Kawasan Berikat dan Gudang Berikat, menyesuaikan ruang lingkup layanan serta ketentuan yang berlaku.",
    image: "wh",
  },
  {
    title: "Warehousing & Distribution",
    description:
      "Koordinasi penyimpanan, penanganan barang, dan pengiriman ke tujuan.",
    image: "wh",
  },
  {
    title: "Import–Export Licensing",
    description:
      "Pendampingan administrasi dan koordinasi perizinan kegiatan impor dan ekspor.",
    image: "sea",
  },
  {
    title: "Supply Chain Consulting",
    description:
      "Diskusi kebutuhan pengiriman, alur dokumen, distribusi, dan penyesuaian solusi dengan proses bisnis Anda.",
    image: "land",
  },
];
