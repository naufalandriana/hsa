export type ClientLogo = {
  name: string;
  src: string;
  bg: string;
  imgClass: string;
  width: number;
  height: number;
};

export const clients: ClientLogo[] = [
  {
    name: "Flexi Components",
    src: "/images/client-flexi.png",
    bg: "bg-[#04317c]",
    imgClass: "max-h-14 md:max-h-16",
    width: 272,
    height: 119,
  },
  {
    name: "PT. Glory Offset Press",
    src: "/images/client-glory.png",
    bg: "bg-white",
    imgClass: "max-h-20 md:max-h-24",
    width: 271,
    height: 300,
  },
  {
    name: "PT. EDMI Manufacturing Indonesia",
    src: "/images/client-edmi.png",
    bg: "bg-white",
    imgClass: "max-h-14 md:max-h-16",
    width: 330,
    height: 90,
  },
];
