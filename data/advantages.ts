export type Advantage = {
  title: string;
  description: string;
  points: string[];
  icon: "network" | "warehouse" | "messages-square" | "route";
};

export const advantages: Advantage[] = [
  {
    title: "Satu pintu koordinasi",
    description:
      "Pengiriman, kepabeanan, pergudangan, dan distribusi dikoordinasikan lewat satu tim kontak yang jelas.",
    points: ["Satu mitra untuk alur pengiriman", "Koordinasi laut, udara, dan darat"],
    icon: "network",
  },
  {
    title: "Paham kebutuhan industri",
    description:
      "Kami menyesuaikan penanganan dengan karakter barang, jadwal, dan kebutuhan operasional bisnis Anda.",
    points: ["Dukungan Kawasan & Gudang Berikat", "Pergudangan dan distribusi"],
    icon: "warehouse",
  },
  {
    title: "Komunikasi yang jelas",
    description:
      "Setiap tahap ditindaklanjuti dengan komunikasi yang terarah, supaya Anda tahu progres pekerjaan.",
    points: ["Koordinasi dokumen lebih tertib", "Update status yang bisa diikuti"],
    icon: "messages-square",
  },
  {
    title: "Solusi sesuai kebutuhan",
    description:
      "Kami membantu memilih pendekatan pengiriman yang sesuai dengan jenis barang, tujuan, dan prioritas Anda.",
    points: ["Rekomendasi alur yang realistis", "Disesuaikan dengan proses bisnis"],
    icon: "route",
  },
];
