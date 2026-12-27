export type Mode = {
  title: string;
  key: "sea" | "air" | "land";
  description: string;
};

export const modes: Mode[] = [
  {
    title: "Sea Freight",
    key: "sea",
    description: "Koordinasi pengiriman kargo melalui jalur laut.",
  },
  {
    title: "Air Freight",
    key: "air",
    description: "Koordinasi pengiriman kargo melalui jalur udara.",
  },
  {
    title: "Land Transport",
    key: "land",
    description: "Koordinasi angkutan darat hingga ke tujuan.",
  },
];
