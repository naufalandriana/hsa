"use client";

import DottedMap from "dotted-map";
import Image from "next/image";
import { useEffect, useRef, type CSSProperties } from "react";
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
  let w = 0, h = 0, raf = 0, visible = true, last = 0;
  let z = 1; // skala titik dan garis, mengecil di layar kecil
  let small = false; // HP: gambar lebih ringan

  // cahaya digambar sekali, lalu tinggal ditempel (jauh lebih ringan)
  const sprite = document.createElement("canvas");
  sprite.width = sprite.height = 64;
  const sctx = sprite.getContext("2d")!;
  const grad = sctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, "rgba(255,241,194,1)");
  grad.addColorStop(1, `rgba(${gold},0)`);
  sctx.fillStyle = grad;
  sctx.fillRect(0, 0, 64, 64);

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
    const s = radius * z;
    ctx.globalAlpha = alpha;
    ctx.drawImage(sprite, x - s, y - s, s * 2, s * 2);
    ctx.globalAlpha = 1;
  };

  const loop = (time = 0) => {
    if (!still) raf = requestAnimationFrame(loop);
    if (!visible) return;
    if (!still && small && time - last < 32) return; // HP: cukup 30fps
    last = time;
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
    const steps = small ? 14 : 30;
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
      for (let s = 0; s < steps; s++) {
        const from = head - 0.35 + (s / steps) * 0.35;
        const to = from + 0.35 / steps;
        if (to <= 0 || from >= 1) continue;
        const k = (s + 1) / steps;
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
    small = window.innerWidth < 768;
    const d = Math.min(window.devicePixelRatio, small ? 1.5 : 2);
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
  const textRef = useRef<HTMLDivElement>(null);

  // parallax saat scroll, maksimal sekali per frame
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const height = heroRef.current?.offsetHeight ?? window.innerHeight;
      const y = Math.min(window.scrollY, height);
      const mobile = window.innerWidth < 768;
      // makin besar angkanya, makin "ketinggalan" lapisannya (kesan makin jauh)
      const img = imgRef.current, map = mapRef.current, text = textRef.current;
      if (img) img.style.transform = `translate3d(0, ${y * (mobile ? 0.3 : 0.4)}px, 0) scale(1.05)`;
      if (map) map.style.transform = `translate3d(0, ${y * (mobile ? 0.15 : 0.25)}px, 0)`;
      if (text) {
        text.style.transform = `translate3d(0, ${y * (mobile ? 0.06 : 0.12)}px, 0)`;
        text.style.opacity = String(Math.max(0, 1 - y / (height * (mobile ? 0.75 : 0.85))));
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    update();
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const canvas = canvasRef.current;
    const section = heroRef.current;
    if (!canvas || !section) return;
    return drawRoutes(canvas, section, still);
  }, []);

  return (
    // --hero-top = jarak konten dari atas di HP: Android 29svh, iPhone 34svh
    // HP: pakai lvh supaya About tidak mengintip saat address bar browser mengecil
    <section id="home" ref={heroRef} className="relative [--hero-top:29svh] supports-[-webkit-touch-callout:none]:[--hero-top:34svh] min-h-[100lvh] md:min-h-[100svh] flex items-start md:items-end overflow-hidden bg-d text-white">
      <Image
        ref={imgRef}
        id="hero"
        src="/images/hero.webp"
        alt="Terminal peti kemas, kapal kargo, truk, dan pesawat"
        fill
        priority
        className="absolute inset-0 w-full h-full object-cover scale-105 will-change-transform"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-d/10" aria-hidden="true"></div>
      <div className="absolute inset-0 bg-gradient-to-r from-d/60 via-d/25 to-transparent md:from-d/80 md:via-d/40" aria-hidden="true"></div>
      <div className="absolute inset-0 bg-gradient-to-t from-d via-d/75 to-transparent" aria-hidden="true"></div>

      <div className="absolute left-0 bottom-0 h-56 w-56 md:h-80 md:w-80 opacity-70 [background-image:radial-gradient(#C9A04A_1.5px,transparent_1.5px)] [background-size:18px_18px] [mask-image:radial-gradient(at_bottom_left,black,transparent_70%)]" aria-hidden="true"></div>

      {/* peta + rute: satu kotak dengan rasio yang sama, jadi titiknya selalu pas */}
      <div
        ref={mapRef}
        className="absolute top-[var(--map-top)] md:top-20 left-1/2 -translate-x-1/2 w-[88%] md:w-[80%] max-w-5xl pointer-events-none will-change-transform"
        style={{
          aspectRatio: `${MW} / ${MH}`,
          // HP: titik Jakarta pas di baris pertama judul (--hero-top = pt teks, 19px = setengah baris, 88vw = lebar peta)
          "--map-top": `calc(var(--hero-top) + 19px - ${(88 * MH * jakarta[1]) / MW}vw)`,
        } as CSSProperties}
        aria-hidden="true"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={mapSrc}
          alt=""
          draggable={false}
          className="absolute inset-0 h-full w-full select-none opacity-60 md:opacity-35 md:drop-shadow-[0_0_2px_rgba(43,5,8,0.9)] [mask-image:radial-gradient(ellipse_at_center,black_65%,transparent_100%)]"
        />
        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
      </div>

      {/* judul, subjudul, tombol */}
      <div ref={textRef} className="relative wrap w-full pb-10 pt-[var(--hero-top)] md:pb-14 md:pt-32 will-change-[transform,opacity] [text-shadow:0_2px_16px_rgba(43,5,8,0.8)]">
        <h1 className="h text-4xl sm:text-5xl md:text-7xl max-w-4xl">{t.hero.title}</h1>
        <div className="mt-[calc(1.75rem-2svh)] grid md:grid-cols-2 gap-7 items-end border-t border-g/60 pt-7 md:mt-6 md:gap-6 md:pt-6">
          <p className="text-lg text-white max-w-lg">{t.hero.subtitle}</p>
          <div className="flex gap-2 md:gap-3 md:flex-wrap md:justify-end">
            <a className="btn bg-g text-d !inline-flex items-center justify-center text-center whitespace-nowrap [text-shadow:none] max-md:flex-auto max-md:min-h-11 max-md:!px-3 max-md:text-xs" href="#contact">{t.hero.ctaPrimary}</a>
            <a className="btn border border-white/60 !inline-flex items-center justify-center text-center whitespace-nowrap max-md:flex-auto max-md:min-h-11 max-md:!px-3 max-md:text-xs" href="#services">{t.hero.ctaSecondary}</a>
          </div>
        </div>
      </div>
    </section>
  );
}