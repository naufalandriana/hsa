"use client";

import DottedMap from "dotted-map";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { useLang } from "@/components/LanguageProvider";

// peta titik-titik, dibuat sekali saja
const map = new DottedMap({ height: 60, grid: "diagonal" });
const { width: MW, height: MH } = map.image;
const mapSrc = `data:image/svg+xml;utf8,${encodeURIComponent(
  map.getSVG({ radius: 0.24, color: "#F2C96B", backgroundColor: "transparent", shape: "circle" })
)}`;

// lat/lng -> posisi 0-1 di atas peta (pakai proyeksi yang sama dengan petanya)
const pin = (lat: number, lng: number) => {
  const p = map.getPin({ lat, lng })!;
  return [p.x / MW, p.y / MH];
};

const jakarta = pin(-6.2, 106.8); // hub utama
const shanghai = pin(31.2, 121.5);
const tokyo = pin(35.7, 139.7);
const sydney = pin(-33.9, 151.2);
const mumbai = pin(19.1, 72.9);
const dubai = pin(25.2, 55.3);
const rotterdam = pin(51.9, 4.5);
const durban = pin(-29.9, 31);
const newYork = pin(40.7, -74);
const santos = pin(-23.9, -46.3);
const losAngeles = pin(34, -118.2);

// [dari, ke, tingkat]
const links: [number[], number[], number][] = [
  [jakarta, shanghai, 0],
  [jakarta, tokyo, 0],
  [jakarta, sydney, 0],
  [jakarta, mumbai, 0],
  [jakarta, dubai, 0],
  [dubai, rotterdam, 1],
  [dubai, durban, 1],
  [rotterdam, newYork, 2],
  [rotterdam, santos, 2],
  [newYork, losAngeles, 3],
];

function drawRoutes(canvas: HTMLCanvasElement, section: HTMLElement, still: boolean) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const hub = jakarta;
  // [mulaiX, mulaiY, lengkungX, lengkungY, akhirX, akhirY, tingkat]
  const routes = links.map(([[x1, y1], [x2, y2], depth]) => [
    x1, y1,
    (x1 + x2) / 2, Math.min(y1, y2) - 0.04 - Math.abs(x2 - x1) * 0.25,
    x2, y2, depth,
  ]);
  const gold = "242,201,107";
  let w = 0, h = 0, raf = 0, visible = true;
  let z = 1; // skala titik dan garis, mengecil di layar kecil

  const point = (r: number[], t: number) => {
    const u = 1 - t;
    return [
      (u * u * r[0] + 2 * u * t * r[2] + t * t * r[4]) * w,
      (u * u * r[1] + 2 * u * t * r[3] + t * t * r[5]) * h,
    ];
  };
  const line = (r: number[], from: number, to: number) => {
    const a = point(r, from), b = point(r, to);
    ctx.beginPath();
    ctx.moveTo(a[0], a[1]);
    ctx.lineTo(b[0], b[1]);
    ctx.stroke();
  };
  const circle = (x: number, y: number, radius: number) => {
    ctx.beginPath();
    ctx.arc(x, y, radius * z, 0, Math.PI * 2);
  };
  const glow = (x: number, y: number, radius: number, alpha: number) => {
    const g = ctx.createRadialGradient(x, y, 0, x, y, radius * z);
    g.addColorStop(0, `rgba(255,241,194,${alpha})`);
    g.addColorStop(1, `rgba(${gold},0)`);
    ctx.fillStyle = g;
    circle(x, y, radius);
    ctx.fill();
  };

  const loop = (time = 0) => {
    if (!still) raf = requestAnimationFrame(loop);
    if (!visible) return;
    ctx.clearRect(0, 0, w, h);

    // hub utama: gelombang dan cincin berputar
    const hx = hub[0] * w, hy = hub[1] * h;
    glow(hx, hy, 32, 0.55);
    ctx.lineWidth = 1.2;
    for (let n = 0; n < 2; n++) {
      const k = (time / 2800 + n / 2) % 1;
      ctx.strokeStyle = `rgba(${gold},${0.6 * (1 - k)})`;
      circle(hx, hy, 5 + k * 26);
      ctx.stroke();
    }
    routes.forEach((r) => {
      // garis dasar tipis
      ctx.lineWidth = 1;
      ctx.strokeStyle = `rgba(${gold},0.4)`;
      const a = point(r, 0), b = point(r, 1);
      ctx.beginPath();
      ctx.moveTo(a[0], a[1]);
      ctx.quadraticCurveTo(r[2] * w, r[3] * h, b[0], b[1]);
      ctx.stroke();

      // komet: kepala 0..1.4 supaya ekornya sempat masuk ke tujuan
      const head = ((((time / 4200 - r[6] / 4) % 1) + 1) % 1) * 1.4; // menyebar dari pusat
      // ekor mengikuti lengkungan
      for (let s = 0; s < 30; s++) {
        const from = head - 0.35 + (s / 30) * 0.35;
        const to = from + 0.35 / 30;
        if (to <= 0 || from >= 1) continue;
        const k = (s + 1) / 30;
        ctx.lineWidth = (0.5 + k * 1.8) * z;
        ctx.strokeStyle = `rgba(${gold},${k * k})`;
        line(r, Math.max(from, 0), Math.min(to, 1));
      }
      if (head <= 1) {
        const p = point(r, head);
        glow(p[0], p[1], 11, 0.9);
      }

      // titik tujuan berdenyut saat komet tiba
      glow(b[0], b[1], 8, 0.4);
      ctx.fillStyle = "#fff1c2";
      circle(b[0], b[1], 2.5);
      ctx.fill();
      const k = (head - 1) / 0.4;
      if (k >= 0) {
        ctx.lineWidth = 1.5;
        ctx.strokeStyle = `rgba(${gold},${1 - k})`;
        circle(b[0], b[1], 3 + k * 16);
        ctx.stroke();
      }
    });
    ctx.fillStyle = "#fff1c2";
    circle(hx, hy, 4.5);
    ctx.fill();
  };

  const resize = () => {
    const d = Math.min(window.devicePixelRatio, 2);
    w = canvas.clientWidth;
    h = canvas.clientHeight;
    z = Math.min(1, Math.max(0.55, w / 900));
    canvas.width = w * d;
    canvas.height = h * d;
    ctx.setTransform(d, 0, 0, d, 0, 0);
    if (still) loop(2400); // animasi dimatikan di perangkat: tampilkan diam
  };
  const ro = new ResizeObserver(resize);
  ro.observe(canvas);
  const io = new IntersectionObserver((e) => { visible = e[0].isIntersecting; });
  io.observe(section);
  resize();
  if (!still) raf = requestAnimationFrame(loop);

  return () => {
    cancelAnimationFrame(raf);
    ro.disconnect();
    io.disconnect();
  };
}

export function Hero() {
  const { t } = useLang();
  const heroRef = useRef<HTMLElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mapRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  // HP: titik Jakarta disejajarkan dengan baris pertama judul
  useEffect(() => {
    const section = heroRef.current, box = mapRef.current, title = titleRef.current;
    if (!section || !box || !title) return;
    const place = () => {
      if (window.innerWidth >= 768) {
        box.style.top = "";
        return;
      }
      const titleTop = (textRef.current?.offsetTop ?? 0) + title.offsetTop;
      const line = parseFloat(getComputedStyle(title).lineHeight) || 44;
      box.style.top = `${titleTop + line / 2 - box.offsetHeight * jakarta[1]}px`;
    };
    const ro = new ResizeObserver(place);
    ro.observe(section);
    ro.observe(title);
    place();
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const img = imgRef.current;
    const onScroll = () => {
      const y = window.scrollY;
      if (still || y > window.innerHeight) return;
      const mobile = window.innerWidth < 768;
      // makin besar angkanya, makin "ketinggalan" lapisannya (kesan makin jauh)
      if (img) img.style.transform = `translateY(${y * (mobile ? 0.3 : 0.4)}px) scale(1.05)`;
      const map = mapRef.current, text = textRef.current;
      if (map) map.style.transform = `translateY(${y * (mobile ? 0.15 : 0.25)}px)`;
      if (text) {
        text.style.transform = `translateY(${y * (mobile ? 0.06 : 0.12)}px)`;
        text.style.opacity = String(Math.max(0, 1 - y / (window.innerHeight * (mobile ? 0.75 : 0.85))));
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const canvas = canvasRef.current;
    const section = heroRef.current;
    if (!canvas || !section) return;
    return drawRoutes(canvas, section, still);
  }, []);

  return (
    <section id="home" ref={heroRef} className="relative min-h-[82svh] md:min-h-[100svh] flex items-start md:items-end overflow-hidden bg-d text-white">
      <Image
        ref={imgRef}
        id="hero"
        src="/images/hero.webp"
        alt="Terminal peti kemas, kapal kargo, truk, dan pesawat"
        fill
        priority
        className="absolute inset-0 w-full h-full object-cover scale-105"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-d/10" aria-hidden="true"></div>
      <div className="absolute inset-0 bg-gradient-to-r from-d/60 via-d/25 to-transparent md:from-d/80 md:via-d/40" aria-hidden="true"></div>
      <div className="absolute inset-0 bg-gradient-to-t from-d via-d/75 to-transparent" aria-hidden="true"></div>

      <div className="absolute left-0 bottom-0 h-56 w-56 md:h-80 md:w-80 opacity-70 [background-image:radial-gradient(#C9A04A_1.5px,transparent_1.5px)] [background-size:18px_18px] [mask-image:radial-gradient(at_bottom_left,black,transparent_70%)]" aria-hidden="true"></div>

      {/* peta + rute: satu kotak dengan rasio yang sama, jadi titiknya selalu pas */}
      <div
        ref={mapRef}
        className="absolute top-44 md:top-20 left-1/2 -translate-x-1/2 w-[88%] md:w-[80%] max-w-5xl pointer-events-none"
        style={{ aspectRatio: `${MW} / ${MH}` }}
        aria-hidden="true"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={mapSrc}
          alt=""
          draggable={false}
          className="absolute inset-0 h-full w-full select-none opacity-60 md:opacity-35 drop-shadow-[0_0_2px_rgba(43,5,8,0.9)] [mask-image:radial-gradient(ellipse_at_center,black_65%,transparent_100%)]"
        />
        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
      </div>

      <div ref={textRef} className="relative wrap w-full pb-10 pt-[25svh] md:pb-14 md:pt-32 [text-shadow:0_2px_16px_rgba(43,5,8,0.8)]">
        <h1 ref={titleRef} className="h text-4xl sm:text-5xl md:text-7xl max-w-4xl">{t.hero.title}</h1>
        <div className="mt-7 grid md:grid-cols-2 gap-7 items-end border-t border-g/60 pt-7 md:mt-6 md:gap-6 md:pt-6">
          <p className="text-lg text-white max-w-lg">{t.hero.subtitle}</p>
          <div className="grid grid-cols-2 gap-3 md:flex md:flex-wrap md:justify-end">
            <a className="btn bg-g text-d justify-center text-center max-md:!px-2 max-md:text-sm" href="#contact">{t.hero.ctaPrimary}</a>
            <a className="btn border border-white/60 justify-center text-center max-md:!px-2 max-md:text-sm" href="#services">{t.hero.ctaSecondary}</a>
          </div>
        </div>
      </div>
    </section>
  );
}