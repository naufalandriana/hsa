"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { useLang } from "@/components/LanguageProvider";

function drawRoutes(canvas: HTMLCanvasElement, section: HTMLElement, still: boolean) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  // [mulaiX, mulaiY, lengkungX, lengkungY, akhirX, akhirY], skala 0-1 dari kiri atas
  const hub = [0.5, 0.36];
  // sisi kiri [dariX, dariY, keX, keY, tingkat], sisi kanan dicerminkan otomatis
  const left = [
    [...hub, 0.32, 0.29, 0],
    [...hub, 0.36, 0.15, 0],
    [0.32, 0.29, 0.14, 0.37, 1],
    [0.32, 0.29, 0.17, 0.2, 1],
    [0.36, 0.15, 0.22, 0.09, 1],
    [0.17, 0.2, 0.05, 0.27, 2],
  ];
  const routes = [
    ...left,
    ...left.map(([x1, y1, x2, y2, n]) => [1 - x1, y1, 1 - x2, y2, n]),
    [...hub, 0.5, 0.11, 0],
  ].map(([x1, y1, x2, y2, depth]) => [x1, y1, (x1 + x2) / 2, Math.min(y1, y2) - 0.045, x2, y2, depth]);
  const gold = "242,201,107";
  let w = 0, h = 0, raf = 0, visible = true;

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
    ctx.arc(x, y, radius, 0, Math.PI * 2);
  };
  const glow = (x: number, y: number, radius: number, alpha: number) => {
    const g = ctx.createRadialGradient(x, y, 0, x, y, radius);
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
    glow(hx, hy, 42, 0.55);
    ctx.lineWidth = 1.2;
    for (let n = 0; n < 2; n++) {
      const k = (time / 2800 + n / 2) % 1;
      ctx.strokeStyle = `rgba(${gold},${0.6 * (1 - k)})`;
      circle(hx, hy, 6 + k * 34);
      ctx.stroke();
    }
    routes.forEach((r) => {
      // garis dasar tipis
      ctx.lineWidth = 1;
      ctx.strokeStyle = `rgba(${gold},0.5)`;
      const a = point(r, 0), b = point(r, 1);
      ctx.beginPath();
      ctx.moveTo(a[0], a[1]);
      ctx.quadraticCurveTo(r[2] * w, r[3] * h, b[0], b[1]);
      ctx.stroke();

      // komet: kepala 0..1.4 supaya ekornya sempat masuk ke tujuan
      const head = ((((time / 4200 - r[6] / 1.4) % 1) + 1) % 1) * 1.4; // menyebar dari pusat
      for (let s = 0; s < 40; s++) {
        const from = head - 0.35 + (s / 40) * 0.35;
        const to = from + 0.35 / 40;
        if (to <= 0 || from >= 1) continue;
        const k = (s + 1) / 40;
        ctx.lineWidth = 0.5 + k * 2;
        ctx.strokeStyle = `rgba(${gold},${k * k})`;
        line(r, Math.max(from, 0), Math.min(to, 1));
      }
      if (head <= 1) {
        const p = point(r, head);
        glow(p[0], p[1], 14, 0.9);
      }

      // titik asal dan tujuan, tujuan berdenyut saat komet tiba
      [b].forEach((n) => {
        glow(n[0], n[1], 10, 0.4);
        ctx.fillStyle = "#fff1c2";
        circle(n[0], n[1], 3);
        ctx.fill();
        const k = (head - 1) / 0.4;
        if (k >= 0) {
          ctx.lineWidth = 1.5;
          ctx.strokeStyle = `rgba(${gold},${1 - k})`;
          circle(n[0], n[1], 4 + k * 22);
          ctx.stroke();
        }
      });
    });
    ctx.fillStyle = "#fff1c2";
    circle(hx, hy, 5);
    ctx.fill();
  };

  const resize = () => {
    const d = Math.min(window.devicePixelRatio, 2);
    w = canvas.clientWidth;
    h = canvas.clientHeight;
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

  useEffect(() => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const img = imgRef.current;
    const onScroll = () => {
      if (!still && img && window.scrollY < window.innerHeight) {
        img.style.transform = `translateY(${window.scrollY * 0.2}px) scale(1.05)`;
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
    <section id="home" ref={heroRef} className="relative min-h-[92svh] flex items-end overflow-hidden bg-d text-white">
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
      <div className="absolute inset-0 bg-d/5" aria-hidden="true"></div>
      <div className="absolute inset-0 bg-gradient-to-r from-d/90 via-d/60 to-transparent" aria-hidden="true"></div>
      <div className="absolute inset-0 bg-gradient-to-t from-d via-d/80 to-transparent" aria-hidden="true"></div>
      <div className="absolute right-0 top-0 h-56 w-56 md:h-80 md:w-80 opacity-70 [background-image:radial-gradient(#C9A04A_1.5px,transparent_1.5px)] [background-size:18px_18px] [mask-image:radial-gradient(at_top_right,black,transparent_70%)]" aria-hidden="true"></div>
      <div className="absolute left-0 bottom-0 h-56 w-56 md:h-80 md:w-80 opacity-70 [background-image:radial-gradient(#C9A04A_1.5px,transparent_1.5px)] [background-size:18px_18px] [mask-image:radial-gradient(at_bottom_left,black,transparent_70%)]" aria-hidden="true"></div>
      <canvas key="routes-2d" id="c3" ref={canvasRef} className="absolute left-0 top-24 w-full h-[80%] pointer-events-none" aria-hidden="true"></canvas>
      <div className="relative wrap w-full pb-14 pt-32 [text-shadow:0_2px_16px_rgba(43,5,8,0.8)]">
        <h1 className="h text-4xl sm:text-5xl md:text-7xl max-w-4xl">{t.hero.title}</h1>
        <div className="mt-6 grid md:grid-cols-2 gap-6 items-end border-t border-g/60 pt-6">
          <p className="text-lg text-white max-w-lg">{t.hero.subtitle}</p>
          <div className="flex flex-wrap gap-3 md:justify-end">
            <a className="btn bg-g text-d" href="#contact">{t.hero.ctaPrimary}</a>
            <a className="btn border border-white/60" href="#services">{t.hero.ctaSecondary}</a>
          </div>
        </div>
      </div>
    </section>
  );
}