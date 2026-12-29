"use client";

import { ReactLenis } from "lenis/react";
import "lenis/dist/lenis.css";

export function SmoothScroll() {
  return (
    <ReactLenis
      root
      options={{
        smoothWheel: false, // scroll mouse/touchpad tetap normal bawaan browser
        // klik menu: meluncur 2,2 detik, pelan di awal dan akhir
        anchors: { duration: 2.2, easing: (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2) },
        autoToggle: true, // berhenti otomatis pas dialog kebuka
        allowNestedScroll: true, // isi dialog/menu tetap bisa di-scroll
      }}
    />
  );
}