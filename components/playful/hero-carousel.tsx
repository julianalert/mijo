"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import type { Photo } from "@/lib/images";

export type Slide = {
  id: string;
  name: string;
  tagline: string;
  color: string;
  photo: Photo;
};

const INTERVAL_MS = 3200;

/** Assiette ronde du hero : une sauce cuisinée toutes les 3,2 s. */
export function HeroCarousel({ slides }: { slides: Slide[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  // change à chaque clic sur un point, pour relancer le minuteur
  const [restart, setRestart] = useState(0);

  useEffect(() => {
    if (paused || slides.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(
      () => setIndex((i) => (i + 1) % slides.length),
      INTERVAL_MS,
    );
    return () => window.clearInterval(timer);
  }, [paused, restart, slides.length]);

  const current = slides[index];

  return (
    <div
      className="plate"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div
        className="disc"
        aria-roledescription="carrousel"
        aria-label="Les sauces MIJO une fois cuisinées"
      >
        {slides.map((s, i) => (
          <Image
            key={s.id}
            src={s.photo.src}
            alt={s.photo.alt}
            fill
            sizes="(max-width: 900px) 86vw, 580px"
            className={i === index ? "on" : undefined}
            preload={i === 0}
            loading={i === 0 ? undefined : "eager"}
          />
        ))}
      </div>
      <div className="tagnote" aria-live="polite">
        {current.name}
        <span>{current.tagline}</span>
      </div>
      <div className="dots" role="group" aria-label="Choisir une sauce">
        {slides.map((s, i) => (
          <button
            key={s.id}
            type="button"
            aria-label={s.name}
            aria-current={i === index}
            style={{ "--sauce": s.color } as React.CSSProperties}
            onClick={() => {
              setIndex(i);
              setRestart((n) => n + 1);
            }}
          >
            <svg viewBox="0 0 30 16" aria-hidden="true">
              <path d="M2 15a13 13 0 0 1 26 0Z" />
            </svg>
          </button>
        ))}
      </div>
    </div>
  );
}
