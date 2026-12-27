"use client";

import Image from "next/image";
import { useState } from "react";
import { modes } from "@/data/modes";

const modeImages: Record<string, string> = {
  sea: "/images/hero.webp",
  air: "/images/air.webp",
  land: "/images/about.webp",
};

export function Modes() {
  const [active, setActive] = useState(0);

  return (
    <section id="modes" className="wrap pb-14 md:pb-24">
      <h2 className="h h2 max-w-2xl rv">Sea Freight, Air Freight, dan Land Transport</h2>
      <div id="md" className="mt-8 flex gap-2 md:gap-3 h-80 md:h-[30rem]">
        {modes.map((m, i) => (
          <article
            key={m.key}
            tabIndex={0}
            className={`md_ relative overflow-hidden rounded-3xl text-white transition-all duration-500 ${i === active ? "on" : ""}`}
            onMouseEnter={() => setActive(i)}
            onFocus={() => setActive(i)}
            onClick={() => setActive(i)}
          >
            <Image
              src={modeImages[m.key]}
              alt={m.title}
              fill
              className="absolute inset-0 w-full h-full object-cover transition duration-700"
              sizes="(max-width: 768px) 80vw, 40vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-d via-d/20"></div>
            <div className="absolute bottom-0 p-3 md:p-6">
              <h3 className="h text-xl md:text-2xl">{m.title}</h3>
              <p className="mt-2 text-sm">{m.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
