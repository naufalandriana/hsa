"use client";

import { useEffect } from "react";

export function RevealObserver() {
  useEffect(() => {
    const show = (el: HTMLElement) => el.classList.add("on");
    const all = () => Array.from(document.querySelectorAll<HTMLElement>(".rv"));

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      all().forEach(show);
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            show(entry.target as HTMLElement);
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 },
    );

    const observeAll = () => {
      all().forEach((el) => {
        if (!el.classList.contains("on")) io.observe(el);
      });
    };

    observeAll();
    const mo = new MutationObserver(() => observeAll());
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);

  return null;
}
