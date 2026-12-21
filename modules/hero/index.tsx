// import Button from "@/components/ui/Button";
// import Container from "@/components/ui/Container";
// import Eyebrow from "@/components/ui/Eyebrow";
// import Icon from "@/components/ui/Icon";
// import { getHeroContent } from "./data";
// import HeroVideo from "./HeroVideo";

// const chip = "flex items-center gap-3 rounded-[14px] border border-white/90 bg-white/[.88] px-[18px] py-3 shadow-[0_12px_30px_rgba(15,23,42,.18)] backdrop-blur-[10px]";

// export default async function Hero() {
//   const c = await getHeroContent();
//   return (
//     <section id="home" className="relative bg-[linear-gradient(100deg,#fff_0%,#f4f7fb_45%,#e3ecf7_100%)]">
//       <div className="hero-media absolute top-0 right-0 bottom-0 z-0 w-[56%] overflow-hidden bg-[#dfe7f1] max-[900px]:w-full max-[900px]:opacity-[.55]" aria-hidden="true">
//         <HeroVideo poster={c.poster} sources={c.videos} />
//       </div>
//       <div className="pointer-events-none absolute inset-0 z-[1] bg-[image:linear-gradient(0deg,#fff_0,rgba(255,255,255,0)_20%),linear-gradient(90deg,rgba(255,255,255,.55)_0,rgba(255,255,255,0)_46%)] max-[900px]:bg-[image:linear-gradient(180deg,rgba(255,255,255,.85),rgba(255,255,255,.55))]" aria-hidden="true" />
//       <div className="absolute bottom-[134px] z-[3] flex gap-3 right-[max(24px,calc((100%_-_1200px)/2_+_24px))] max-[1100px]:hidden" aria-hidden="true">
//         {c.chips.map((x) => (
//           <div key={x.label} className={chip}>
//             <Icon name={x.icon} className="text-[28px] text-brand" />
//             <div>
//               <b className="block text-[17px] leading-[1.1] text-navy">{x.value}</b>
//               <span className="text-[12px] text-muted">{x.label}</span>
//             </div>
//           </div>
//         ))}
//       </div>
//       <Container flush className="relative z-[2] grid grid-cols-1 content-center items-center gap-5 pt-11 pb-[108px] max-[900px]:pt-10 max-[900px]:pb-[100px]">
//         <div className="max-w-[540px]">
//           <Eyebrow large>{c.eyebrow}</Eyebrow>
//           <h1 className="my-3.5 text-[clamp(38px,4.6vw,60px)] leading-[1.02] font-extrabold tracking-[-.035em]">
//             <span className="text-brand">{c.titleAccent}</span>
//             <br />
//             {c.titleRest}
//           </h1>
//           <p className="mb-[22px] max-w-[480px] text-[15.5px] leading-[1.55] text-[#3a4259]">{c.text}</p>
//           <div className="flex flex-wrap gap-3">
//             <Button href={c.primary.href} size="hero">
//               {c.primary.label} <Icon name="arrow" />
//             </Button>
//             <Button href={c.secondary.href} variant="line" size="hero">
//               <span className="grid size-5 place-items-center rounded-full border-[1.5px] border-current text-[8px]">▶</span> {c.secondary.label}
//             </Button>
//           </div>
//         </div>
//       </Container>
//     </section>
//   );
// }



// "use client";

// import { useCallback, useEffect, useRef, useState } from "react";
// import Button from "@/components/ui/Button";
// import Container from "@/components/ui/Container";
// import Icon, { type IconName } from "@/components/ui/Icon";
// import Photo from "@/components/ui/Photo";
// import type { ImageKey } from "@/lib/images";

// /* ───────────────────────── CONTENT (edit here) ───────────────────────── */

// const content: {
//   eyebrow: string;
//   titleAccent: string;
//   titleRest: string;
//   text: string;
//   /** full-width banner images — keys from lib/images/manifest.ts, shown in this order */
//   slides: ImageKey[];
//   /** time each banner image stays, in ms */
//   interval: number;
//   chips: { icon: IconName; value: string; label: string }[];
//   primary: { label: string; href: string };
//   /** label of the button that swaps the banner for the video */
//   videoButton: string;
//   video: { id: string; start: number; title: string };
// } = {
//   eyebrow: "Engineering solutions for cleaner mobility & safer facilities",
//   titleAccent: "Cleaner fuel.",
//   titleRest: "Safer energy.",
//   text: "Advanced retrofitting and fire protection solutions for a cleaner, safer and more sustainable future.",
//   slides: ["hero.poster", "retrofit.trucks", "fire.extinguishers", "fire.bess"],
//   interval: 2000,
//   chips: [
//     { icon: "truck", value: "1,000+", label: "Retrofits completed" },
//     { icon: "shield", value: "ISO & PESO", label: "Industry compliant" },
//   ],
//   primary: { label: "Explore Our Solutions", href: "/retrofit" },
//   videoButton: "Watch Overview",
//   video: { id: "hNUa5Vm56SA", start: 2, title: "Shigan TechSolutions overview video" },
// };

// /* ───────────────────────── STYLES ───────────────────────── */

// const chip =
//   "flex items-center gap-3 rounded-[14px] border border-white/90 bg-white/[.88] px-[18px] py-3 shadow-[0_12px_30px_rgba(15,23,42,.18)] backdrop-blur-[10px]";
// const glass =
//   "transition-quick border border-white/90 bg-white/[.88] text-navy shadow-[0_6px_16px_rgba(15,23,42,.18)] backdrop-blur-[10px] hover:bg-brand hover:text-white";
// const ctrl = `${glass} grid size-9 place-items-center rounded-full text-[18px]`;
// const pill = `${glass} inline-flex h-9 items-center rounded-full px-4 text-[13px] font-bold`;
// const rightAligned = "right-[max(24px,calc((100%_-_1200px)/2_+_24px))]";

// /* ───────────────────────── HERO ───────────────────────── */

// /**
//  * Full-width banner slider with the text overlaid on top.
//  * "Watch Overview" replaces the banner with the YouTube video — full-bleed (cover), muted,
//  * autoplay + loop. While it plays the slider, controls, overlay, chips and text are hidden.
//  * Top-right: Mute/Unmute and Close (X). Esc also closes.
//  * Server-rendered on first load; the video is only loaded after the click.
//  */
// export default function Hero() {
//   const { slides, interval, video } = content;
//   const n = slides.length;
//   const [i, setI] = useState(0);
//   const [paused, setPaused] = useState(false);
//   const [reduced, setReduced] = useState(false);
//   const [playing, setPlaying] = useState(false);
//   const [muted, setMuted] = useState(true);
//   const yt = useRef<HTMLIFrameElement>(null);

//   const go = useCallback((to: number) => setI(((to % n) + n) % n), [n]);

//     // flag the page while the video plays so other sections (e.g. the solution cards) can react via CSS
//   useEffect(() => {
//     document.documentElement.toggleAttribute("data-hero-video", playing);
//     return () => document.documentElement.removeAttribute("data-hero-video");
//   }, [playing]);

//   useEffect(() => {
//     setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
//   }, []);

//   // banner autoplay (`i` is a dependency so a manual change restarts the timer)
//   useEffect(() => {
//     if (paused || reduced || playing || n < 2) return;
//     const t = setInterval(() => setI((x) => (x + 1) % n), interval);
//     return () => clearInterval(t);
//   }, [paused, reduced, playing, n, interval, i]);

//   // Esc closes the video
//   useEffect(() => {
//     if (!playing) return;
//     const onKey = (e: KeyboardEvent) => e.key === "Escape" && setPlaying(false);
//     document.addEventListener("keydown", onKey);
//     return () => document.removeEventListener("keydown", onKey);
//   }, [playing]);

//   const openVideo = () => {
//     setMuted(true);
//     setPlaying(true);
//   };

//   // mute / unmute the YouTube player without loading its API script
//   const toggleSound = () => {
//     const next = !muted;
//     yt.current?.contentWindow?.postMessage(JSON.stringify({ event: "command", func: next ? "mute" : "unMute", args: [] }), "*");
//     setMuted(next);
//   };

//   // muted + autoplay + loop, no player UI; enablejsapi lets the Mute/Unmute button work
//   const videoSrc = `https://www.youtube-nocookie.com/embed/${video.id}?start=${video.start}&autoplay=1&mute=1&loop=1&playlist=${video.id}&controls=0&rel=0&playsinline=1&modestbranding=1&enablejsapi=1`;

//   return (
//     <section
//       id="home"
//       className="relative min-h-[600px] overflow-hidden bg-navy max-[900px]:min-h-[560px]"
//       onMouseEnter={() => setPaused(true)}
//       onMouseLeave={() => setPaused(false)}
//       onFocus={() => setPaused(true)}
//       onBlur={() => setPaused(false)}
//     >
//       {/* banner slides (kept mounted, just hidden while the video plays) */}
//       <div className={`absolute inset-0 z-0 ${playing ? "hidden" : ""}`} role="region" aria-roledescription="carousel" aria-label="Featured work">
//         {slides.map((id, idx) => (
//           <div
//             key={id}
//             role="group"
//             aria-roledescription="slide"
//             aria-label={`${idx + 1} of ${n}`}
//             aria-hidden={idx !== i}
//             className={`img absolute inset-0 !rounded-none !bg-transparent transition-opacity duration-500 ${idx === i ? "opacity-100" : "opacity-0"}`}
//           >
//             <Photo id={id} sizes="100vw" priority={idx === 0} />
//           </div>
//         ))}
//       </div>

//       {playing ? (
//         /* ── VIDEO MODE: replaces the banner, full-bleed ── */
//         <>
//           {/* container-type:size lets the iframe "cover" the banner area (like object-fit: cover) */}
//           <div className="absolute inset-0 z-[6] overflow-hidden bg-black [container-type:size]">
//             <iframe
//               ref={yt}
//               className="pointer-events-none absolute top-1/2 left-1/2 h-[max(100cqh,56.25cqw)] min-h-full w-[max(100cqw,177.78cqh)] min-w-full -translate-x-1/2 -translate-y-1/2 border-0"
//               src={videoSrc}
//               title={video.title}
//               tabIndex={-1}
//               allow="autoplay; encrypted-media; picture-in-picture"
//               referrerPolicy="strict-origin-when-cross-origin"
//             />
//           </div>
//           <div className="absolute top-4 right-4 z-[7] flex items-center gap-2.5">
//             <button type="button" className={pill} aria-label={muted ? "Unmute video" : "Mute video"} onClick={toggleSound}>
//               {muted ? "Unmute" : "Mute"}
//             </button>
//             <button type="button" className={ctrl} aria-label="Close video" onClick={() => setPlaying(false)}>
//               <Icon name="x" />
//             </button>
//           </div>
//         </>
//       ) : (
//         /* ── BANNER MODE ── */
//         <>
//           {/* dark overlay so the text stays readable on any photo */}
//           <div
//             className="pointer-events-none absolute inset-0 z-[1] bg-[image:linear-gradient(90deg,rgba(11,20,50,.88)_0%,rgba(11,20,50,.62)_45%,rgba(11,20,50,.12)_100%)] max-[900px]:bg-[image:linear-gradient(180deg,rgba(11,20,50,.78),rgba(11,20,50,.62))]"
//             aria-hidden="true"
//           />

//           {/* floating stat chips */}
//           <div className={`absolute bottom-[150px] z-[3] flex gap-3 ${rightAligned} max-[1100px]:hidden`} aria-hidden="true">
//             {content.chips.map((x) => (
//               <div key={x.label} className={chip}>
//                 <Icon name={x.icon} className="text-[28px] text-brand" />
//                 <div>
//                   <b className="block text-[17px] leading-[1.1] text-navy">{x.value}</b>
//                   <span className="text-[12px] text-muted">{x.label}</span>
//                 </div>
//               </div>
//             ))}
//           </div>

//           {/* slider controls */}
//           {n > 1 && (
//             <div className={`absolute bottom-[98px] z-[4] flex items-center gap-3 ${rightAligned} max-[900px]:bottom-[84px]`}>
//               <button type="button" className={ctrl} aria-label="Previous slide" onClick={() => go(i - 1)}>
//                 <Icon name="chevR" className="rotate-180" />
//               </button>
//               <div className="flex h-9 items-center gap-2 rounded-full border border-white/90 bg-white/[.88] px-3.5 backdrop-blur-[10px]">
//                 {slides.map((id, idx) => (
//                   <button
//                     key={id}
//                     type="button"
//                     aria-label={`Go to slide ${idx + 1}`}
//                     aria-current={idx === i}
//                     onClick={() => go(idx)}
//                     className={`h-2 rounded-full transition-all duration-300 ${idx === i ? "w-6 bg-brand" : "w-2 bg-navy/30 hover:bg-navy/50"}`}
//                   />
//                 ))}
//               </div>
//               <button type="button" className={ctrl} aria-label="Next slide" onClick={() => go(i + 1)}>
//                 <Icon name="chevR" />
//               </button>
//             </div>
//           )}

//           {/* overlaid text */}
//           <Container flush className="relative z-[2] grid min-h-[600px] grid-cols-1 content-center items-center gap-5 px-6 pt-14 pb-[140px] max-[900px]:min-h-[560px] max-[900px]:pt-10 max-[900px]:pb-[120px] min-[1248px]:px-0">
//             <div className="max-w-[560px]">
//               <span className="inline-flex items-center gap-2.5 text-[11.5px] font-extrabold tracking-[.12em] text-white/90 uppercase before:h-0.5 before:w-[22px] before:bg-brand before:content-['']">
//                 {content.eyebrow}
//               </span>
//               <h1 className="my-3.5 text-[clamp(38px,4.8vw,64px)] leading-[1.02] font-extrabold tracking-[-.035em] text-white">
//                 <span className="text-[#ff4d5e]">{content.titleAccent}</span>
//                 <br />
//                 {content.titleRest}
//               </h1>
//               <p className="mb-[22px] max-w-[480px] text-[16px] leading-[1.55] text-white/90">{content.text}</p>
//               <div className="flex flex-wrap gap-3">
//                 <Button href={content.primary.href} size="hero">
//                   {content.primary.label} <Icon name="arrow" />
//                 </Button>
//                 <Button type="button" variant="line" size="hero" onClick={openVideo}>
//                   <span className="grid size-5 place-items-center rounded-full border-[1.5px] border-current text-[8px]">▶</span> {content.videoButton}
//                 </Button>
//               </div>
//             </div>
//           </Container>
//         </>
//       )}
//     </section>
//   );
// }



"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Icon from "@/components/ui/Icon";
import Photo from "@/components/ui/Photo";
import type { HeroContent } from "./data";

/* ───────────────────────── STYLES ───────────────────────── */

const chip =
  "flex items-center gap-3 rounded-[14px] border border-white/90 bg-white/[.88] px-[18px] py-3 shadow-[0_12px_30px_rgba(15,23,42,.18)] backdrop-blur-[10px]";
const glass =
  "transition-quick border border-white/90 bg-white/[.88] text-navy shadow-[0_6px_16px_rgba(15,23,42,.18)] backdrop-blur-[10px] hover:bg-brand hover:text-white";
const ctrl = `${glass} grid size-9 place-items-center rounded-full text-[18px]`;
const pill = `${glass} inline-flex h-9 items-center rounded-full px-4 text-[13px] font-bold`;
const rightAligned = "right-[max(24px,calc((100%_-_1200px)/2_+_24px))]";

/* ───────────────────────── HERO COMPONENT ───────────────────────── */

export default function Hero({ content }: { content: HeroContent }) {
  const { slides, video, chips, primary } = content;
  const n = slides.length;
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const yt = useRef<HTMLIFrameElement>(null);

  const go = useCallback((to: number) => setI(((to % n) + n) % n), [n]);

  // flag the page while the video plays
  useEffect(() => {
    document.documentElement.toggleAttribute("data-hero-video", playing);
    return () => document.documentElement.removeAttribute("data-hero-video");
  }, [playing]);

  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  // banner autoplay (4 seconds per slide)
  useEffect(() => {
    if (paused || reduced || playing || n < 2) return;
    const t = setInterval(() => setI((x) => (x + 1) % n), 4000);
    return () => clearInterval(t);
  }, [paused, reduced, playing, n, i]);

  // Esc closes the video
  useEffect(() => {
    if (!playing) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setPlaying(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [playing]);

  const openVideo = () => {
    setMuted(true);
    setPlaying(true);
  };

  const toggleSound = () => {
    const next = !muted;
    yt.current?.contentWindow?.postMessage(
      JSON.stringify({ event: "command", func: next ? "mute" : "unMute", args: [] }),
      "*"
    );
    setMuted(next);
  };

  const videoSrc = `https://www.youtube-nocookie.com/embed/${video.id}?start=${video.start}&autoplay=1&mute=1&loop=1&playlist=${video.id}&controls=0&rel=0&playsinline=1&modestbranding=1&enablejsapi=1`;

  return (
    <section
      id="home"
      className="relative min-h-[600px] overflow-hidden bg-navy max-[900px]:min-h-[560px]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {/* BACKGROUND IMAGES */}
      <div className={`absolute inset-0 z-0 ${playing ? "hidden" : ""}`} role="region" aria-roledescription="carousel">
        {slides.map((slide, idx) => (
          <div
            key={slide.image}
            className={`img absolute inset-0 !rounded-none !bg-transparent transition-opacity duration-700 ${idx === i ? "opacity-100" : "opacity-0"}`}
          >
            <Photo id={slide.image} sizes="100vw" priority={idx === 0} />
          </div>
        ))}
      </div>

      {playing ? (
        /* VIDEO MODE */
        <>
          <div className="absolute inset-0 z-[6] overflow-hidden bg-black [container-type:size]">
            <iframe
              ref={yt}
              className="pointer-events-none absolute top-1/2 left-1/2 h-[max(100cqh,56.25cqw)] min-h-full w-[max(100cqw,177.78cqh)] min-w-full -translate-x-1/2 -translate-y-1/2 border-0"
              src={videoSrc}
              title={video.title}
              tabIndex={-1}
              allow="autoplay; encrypted-media; picture-in-picture"
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>
          <div className="absolute top-4 right-4 z-[7] flex items-center gap-2.5">
            <button type="button" className={pill} aria-label={muted ? "Unmute video" : "Mute video"} onClick={toggleSound}>
              {muted ? "Unmute" : "Mute"}
            </button>
            <button type="button" className={ctrl} aria-label="Close video" onClick={() => setPlaying(false)}>
              <Icon name="x" />
            </button>
          </div>
        </>
      ) : (
        /* BANNER MODE */
        <>
          <div
            className="pointer-events-none absolute inset-0 z-[1] bg-[image:linear-gradient(90deg,rgba(11,20,50,.88)_0%,rgba(11,20,50,.62)_45%,rgba(11,20,50,.12)_100%)] max-[900px]:bg-[image:linear-gradient(180deg,rgba(11,20,50,.78),rgba(11,20,50,.62))]"
            aria-hidden="true"
          />

          {/* <div className={`absolute bottom-[150px] z-[3] flex gap-3 ${rightAligned} max-[1100px]:hidden`} aria-hidden="true">
            {chips.map((x) => (
              <div key={x.label} className={chip}>
                <Icon name={x.icon} className="text-[28px] text-brand" />
                <div>
                  <b className="block text-[17px] leading-[1.1] text-navy">{x.value}</b>
                  <span className="text-[12px] text-muted">{x.label}</span>
                </div>
              </div>
            ))}
          </div> */}

          {/* SLIDER CONTROLS */}
          {n > 1 && (
            <div className={`absolute bottom-[98px] z-[4] flex items-center gap-3 ${rightAligned} max-[900px]:bottom-[84px]`}>
              <button type="button" className={ctrl} aria-label="Previous slide" onClick={() => go(i - 1)}>
                <Icon name="chevR" className="rotate-180" />
              </button>
              <div className="flex h-9 items-center gap-2 rounded-full border border-white/90 bg-white/[.88] px-3.5 backdrop-blur-[10px]">
                {slides.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    aria-label={`Go to slide ${idx + 1}`}
                    aria-current={idx === i}
                    onClick={() => go(idx)}
                    className={`h-2 rounded-full transition-all duration-300 ${idx === i ? "w-6 bg-brand" : "w-2 bg-navy/30 hover:bg-navy/50"}`}
                  />
                ))}
              </div>
              <button type="button" className={ctrl} aria-label="Next slide" onClick={() => go(i + 1)}>
                <Icon name="chevR" />
              </button>
            </div>
          )}

          {/* OVERLAY TEXT (Changes based on current slide) */}
          <Container flush className="relative z-[2] grid min-h-[600px] grid-cols-1 content-center items-center gap-5 px-6 pt-14 pb-[140px] max-[900px]:min-h-[560px] max-[900px]:pt-10 max-[900px]:pb-[120px] min-[1248px]:px-0">
            <div className="max-w-[560px]">
              <span className="inline-flex items-center gap-2.5 text-[11.5px] font-extrabold tracking-[.12em] text-white/90 uppercase before:h-0.5 before:w-[22px] before:bg-brand before:content-['']">
                {content.eyebrow}
              </span>
              
              {/* Slide ka title aur text yahan dynamically change hoga */}
              <h1 className="my-3.5 text-[clamp(38px,4.8vw,64px)] leading-[1.02] font-extrabold tracking-[-.035em] text-white">
                <span className="text-[#ff4d5e]">{slides[i].titleAccent}</span>
                <br />
                {slides[i].titleRest}
              </h1>
              <p className="mb-[22px] max-w-[480px] text-[16px] leading-[1.55] text-white/90">
                {slides[i].text}
              </p>
              
              <div className="flex flex-wrap gap-3">
                <Button href={primary.href} size="hero">
                  {primary.label} <Icon name="arrow" />
                </Button>
                <Button type="button" variant="line" size="hero" onClick={openVideo}>
                  <span className="grid size-5 place-items-center rounded-full border-[1.5px] border-current text-[8px]">▶</span> {content.videoButton}
                </Button>
              </div>
            </div>
          </Container>
        </>
      )}
    </section>
  );
}