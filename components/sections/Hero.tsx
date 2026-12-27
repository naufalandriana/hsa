"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

export function Hero() {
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
    if (!canvas || !section || still) return;

    let disposed = false;
    let raf = 0;
    let cleanupThree: (() => void) | undefined;

    const run = async () => {
      const THREE = await import("three");
      if (disposed) return;

      const R = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
      const sn = new THREE.Scene();
      const cam = new THREE.OrthographicCamera(0, 1, 1, 0, -1, 1);
      R.setPixelRatio(Math.min(window.devicePixelRatio, 2));

      const V = (x: number, y: number) => new THREE.Vector3(x, y, 0);
      const curves = [
        [0.52, 0.5, 0.66, 0.82, 0.8, 0.62],
        [0.52, 0.5, 0.72, 0.66, 0.94, 0.56],
        [0.52, 0.5, 0.38, 0.74, 0.2, 0.56],
        [0.8, 0.62, 0.86, 0.88, 0.74, 0.86],
      ].map((a) => {
        const c = new THREE.QuadraticBezierCurve3(V(a[0], a[1]), V(a[2], a[3]), V(a[4], a[5]));
        sn.add(
          new THREE.Line(
            new THREE.BufferGeometry().setFromPoints(c.getPoints(60)),
            new THREE.LineBasicMaterial({ color: 0xf2c96b, transparent: true, opacity: 0.75 }),
          ),
        );
        const p = new THREE.Points(
          new THREE.BufferGeometry().setFromPoints([V(0, 0)]),
          new THREE.PointsMaterial({
            color: 0xfff1c2,
            size: 7 * R.getPixelRatio(),
            sizeAttenuation: false,
          }),
        );
        sn.add(p);
        return [c, p] as const;
      });

      const size = () => R.setSize(canvas.clientWidth, canvas.clientHeight, false);
      window.addEventListener("resize", size);
      size();

      let visible = true;
      const io = new IntersectionObserver(
        (entries) => {
          visible = entries[0]?.isIntersecting ?? false;
        },
        { threshold: 0 },
      );
      io.observe(section);

      const loop = (t = 0) => {
        raf = requestAnimationFrame(loop);
        if (!visible) return;
        curves.forEach(([c, p], i) => {
          p.position.copy(c.getPoint(((t / 3500 + i * 0.27) % 1 + 1) % 1));
        });
        R.render(sn, cam);
      };
      raf = requestAnimationFrame(loop);

      cleanupThree = () => {
        window.removeEventListener("resize", size);
        io.disconnect();
        cancelAnimationFrame(raf);
        curves.forEach(([c, p]) => {
          p.geometry.dispose();
          (p.material as import("three").Material).dispose();
          // line geometries/materials are in scene children; dispose all
          void c;
        });
        sn.traverse((obj) => {
          const o = obj as import("three").Line | import("three").Points;
          if ((o as import("three").Line).geometry) (o as import("three").Line).geometry.dispose();
          const mat = (o as import("three").Line).material as import("three").Material | import("three").Material[] | undefined;
          if (Array.isArray(mat)) mat.forEach((m) => m.dispose());
          else mat?.dispose?.();
        });
        R.dispose();
      };
    };

    run().catch(() => {
      canvas.remove();
    });

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      cleanupThree?.();
    };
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
      <div className="absolute inset-0 bg-gradient-to-t from-d via-d/60 to-d/10"></div>
      <canvas id="c3" ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" aria-hidden="true"></canvas>
      <div className="relative wrap w-full pb-14 pt-32">
        <h1 className="h text-4xl sm:text-5xl md:text-7xl max-w-4xl">Your Industrial Logistics Partner</h1>
        <div className="mt-6 grid md:grid-cols-2 gap-6 items-end border-t border-g/60 pt-6">
          <p className="text-lg text-white/85 max-w-lg">Mitra logistik industri Anda. Kami menghubungkan kebutuhan pengiriman, kepabeanan, hingga distribusi dalam satu koordinasi.</p>
          <div className="flex flex-wrap gap-3 md:justify-end">
            <a className="btn bg-g text-d" href="#contact">Konsultasikan kebutuhan Anda</a>
            <a className="btn border border-white/60" href="#services">Lihat layanan</a>
          </div>
        </div>
      </div>
    </section>
  );
}
