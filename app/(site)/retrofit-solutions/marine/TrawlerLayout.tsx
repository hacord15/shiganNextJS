"use client";

import { useRef, useState } from "react";

type Part = { label: string; heading: string; desc: string };

export default function TrawlerLayout({
  parts,
  video,
  poster,
}: {
  parts: Part[];
  video: string;
  poster: string;
}) {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play();
      setPlaying(true);
    } else {
      v.pause();
      setPlaying(false);
    }
  };

  return (
    <>
      {/* 7 interactive part pills */}
      <div className="mb-5 flex flex-wrap gap-2">
        {parts.map((part, i) => (
          <button
            key={part.label}
            type="button"
            onClick={() => setActive(i)}
            className={`rounded-md px-3.5 py-1.5 text-[12px] font-bold shadow-sm transition-colors ${
              i === active
                ? "bg-[#081b44] text-white"
                : "border border-line bg-white text-navy hover:border-brand hover:text-brand"
            }`}
          >
            {part.label}
          </button>
        ))}
      </div>

      {/* Video + overlays */}
      <figure className="overflow-hidden rounded-xl border border-line bg-white p-4 shadow-sm">
        <div className="relative mx-auto w-full max-w-[860px] overflow-hidden rounded-lg bg-black">
          <video
            ref={videoRef}
            className="h-auto w-full object-contain"
            muted
            loop
            playsInline
            preload="metadata"
            poster={poster}
            onEnded={() => setPlaying(false)}
          >
            <source src={video} type="video/mp4" />
            Your browser does not support the video tag.
          </video>

          {/* Start / Stop button */}
          <button
            type="button"
            onClick={togglePlay}
            className="absolute bottom-4 left-4 z-10 rounded-full bg-brand px-5 py-2 text-[12.5px] font-extrabold text-white shadow-lg transition-colors hover:bg-brand-d"
          >
            {playing ? "■ Stop" : "▶ Start"}
          </button>
        </div>

        {/* Dynamic process heading & description */}
        <div className="mt-5 rounded-lg bg-[#f6f7fa] p-4">
          <b className="block text-[15px] font-extrabold text-navy">
            {parts[active].heading}
          </b>
          <p className="mt-1.5 text-[13.5px] leading-[1.5] text-muted">
            {parts[active].desc}
          </p>
        </div>
      </figure>
    </>
  );
}