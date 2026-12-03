"use client";

import { useEffect, useRef, useState } from "react";
import type { Testimonial } from "./data";

export default function FeedbackSlider({ items }: { items: Testimonial[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [perView, setPerView] = useState(2);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  const total = items.length;

  // 2 cards on desktop, 1 on mobile
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 800px)");
    const update = () => setPerView(mq.matches ? 1 : 2);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // Max starting index so the last page doesn't leave blank space
  const maxIndex = Math.max(0, total - perView);

  // Clamp index when perView changes
  useEffect(() => {
    setIndex((i) => Math.min(i, maxIndex));
  }, [maxIndex]);

  const go = (dir: 1 | -1) => {
    setIndex((i) => {
      const next = i + dir;
      if (next < 0) return maxIndex;
      if (next > maxIndex) return 0;
      return next;
    });
  };

  useEffect(() => {
    if (paused || total <= perView) return;
    timer.current = setInterval(() => {
      setIndex((i) => (i >= maxIndex ? 0 : i + 1));
    }, 5000);
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, [paused, total, perView, maxIndex]);

  const slideWidth = 100 / perView;

  return (
    <div
      className="relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="overflow-hidden">
        <div
          className="flex transition-transform duration-500 ease-in-out"
          style={{ transform: `translateX(-${index * slideWidth}%)` }}
        >
          {items.map((t) => (
            <div
              key={t.name}
              className="shrink-0 px-2"
              style={{ width: `${slideWidth}%` }}
            >
              <div className="t-card flex h-full flex-col gap-[18px] rounded-card border border-line bg-white p-[22px] shadow-card">
                <q className="text-[14px] leading-[1.6] text-ink">
                  {t.quote}
                </q>
                <div className="mt-auto flex items-center gap-3">
                  <div className="grid size-11 place-items-center rounded-full bg-[linear-gradient(135deg,#ffb3ba,#e1061c)] text-[15px] font-extrabold text-white">
                    {t.initials}
                  </div>
                  <div>
                    <b className="block text-[14px] text-navy">{t.name}</b>
                    <span className="text-[12px] text-muted">{t.role}</span>
                  </div>
                  <span
                    className="ml-auto rounded-md border border-line px-2.5 py-1 text-[13px] font-extrabold text-[#1b4aa6]"
                    style={
                      t.companyColor ? { color: t.companyColor } : undefined
                    }
                  >
                    {t.company}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <button
        type="button"
        aria-label="Previous testimonial"
        onClick={() => go(-1)}
        className="absolute top-1/2 left-0 z-10 grid size-9 -translate-y-1/2 place-items-center rounded-full border border-line bg-white/90 text-navy shadow-card backdrop-blur transition hover:bg-white"
      >
        ‹
      </button>
      <button
        type="button"
        aria-label="Next testimonial"
        onClick={() => go(1)}
        className="absolute top-1/2 right-0 z-10 grid size-9 -translate-y-1/2 place-items-center rounded-full border border-line bg-white/90 text-navy shadow-card backdrop-blur transition hover:bg-white"
      >
        ›
      </button>

      <div className="mt-4 flex items-center justify-center gap-2">
        {Array.from({ length: maxIndex + 1 }).map((_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`Go to slide ${i + 1}`}
            onClick={() => setIndex(i)}
            className={`size-2 rounded-full transition ${
              i === index ? "bg-[#e1061c]" : "bg-line"
            }`}
          />
        ))}
      </div>
    </div>
  );
}