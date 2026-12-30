"use client";

import { useRef, useState } from "react";
import AppLink from "@/components/ui/AppLink";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Icon, { type IconName } from "@/components/ui/Icon";
import PageHero from "@/components/ui/PageHero";

/* ───────────────────────── CONTENT (PDF Wireframe) ───────────────────────── */

const content = {
  hero: {
    eyebrow: "SHIGAN TECHSOLUTIONS · MARINE",
    title: "CNG / LNG Conversion for Fishing Trawlers & Boats",
    text: "Running fishing boats on natural gas along with diesel: fuel options, safety and approvals.",
    image: "/images/retrofit/marine/marinebanner.png",
    imageAlt: "Fishing trawler docked at harbour with dual-fuel marine system",
  },

  whyGas: {
    title: "Why Switch Your Boat to Gas?",
    sub: "Safer ignition, cleaner burning and lower operating cost.",
    stats: [
      {
        value: "540 °C",
        label: "Auto-ignition temperature of natural gas. Diesel: 210 °C.",
      },
      { value: "No lead", label: "Natural gas is also sulphur free." },
      { value: "Less GHG", label: "Lower greenhouse gas emissions." },
      { value: "Engine life", label: "Non-corrosive, so components last longer." },
    ],
  },

  fuelChoice: {
    title: "Short Trip or Deep Sea?",
    sub: "Your trip length decides the fuel.",
    cng: {
      label: "CNG",
      text: "Cylinders at 200–250 bar. For day boats, gill-netters and smaller trawlers on 1–3 day trips.",
      image: "/images/retrofit/marine/CNGboat.png",
      imageAlt: "CNG cylinders installed on a small fishing trawler",
      active: false,
    },
    lng: {
      label: "LNG",
      text: "Cryogenic tank at −162 °C. For mid and large trawlers, purse seiners and deep-sea boats on 7–20 day trips.",
      image: "/images/retrofit/marine/LNGboat.png",
      imageAlt: "Cryogenic LNG tank installed on a deep-sea trawler",
      active: false,
    },
  },

  onboard: {
    title: "What Changes On Board?",
    sub: "Storage, weight, range and refuelling compared.",
    tabs: [
      {
        label: "Storage",
        cng: "Cylinders at 200–250 bar.",
        lng: "Insulated cryogenic tank at −162 °C.",
      },
      { label: "Weight", cng: "Heavier storage.", lng: "Lighter storage." },
      {
        label: "Range",
        cng: "Less energy per volume.",
        lng: "About 3 times CNG, so more range per tank.",
      },
      {
        label: "Refuelling",
        cng: "Mobile cascade or jetty dispenser.",
        lng: "Tanker to jetty, or harbour station.",
      },
    ],
  },

  engine: {
    title: "Your Diesel Engine, Now on Gas Too",
    sub: "The existing engine stays. A small diesel injection ignites the gas.",
    steps: [
      { n: "01", title: "Mix", text: "Gas mixes with air in the intake." },
      { n: "02", title: "Ignite", text: "Diesel injection ignites the mixture." },
      { n: "03", title: "Control", text: "Gas quantity is controlled electronically." },
      { n: "04", title: "Start and stop", text: "The engine starts and shuts down on diesel." },
    ],
  },

  layout: {
    title: "Where Does Everything Fit?",
    sub: "Select a part to see its approximate place on the trawler.",
    parts: [
      "Gas storage",
      "Vaporiser / regulator",
      "Gas valve unit",
      "Gas admission",
      "Dual-fuel ECU",
      "Gas detection",
      "Vent mast",
    ],
    video: "/images/retrofit/marine/Shigan_Marine_Dual_Fuel.mp4",
    videoPoster: "/images/retrofit/marine/trawler-layout.png",
  },

  globalVessels: {
    title: "Natural Gas Vessels Around the World",
    sub: "Projects by other organisations.",
    images: [
      {
        src: "/images/retrofit/marine/Picture1.png",
        alt: "Natural gas fishing vessel project",
      },
      {
        src: "/images/retrofit/marine/Picture2.png",
        alt: "LNG / dual-fuel vessel conversion project",
      },
    ],
    items: [
      { country: "NORWAY", title: "Libas", text: "LNG-powered fishing vessel." },
      {
        country: "ITALY · 2012",
        title: "Porticello, Sicily",
        text: "Dual-fuel fishing boats.",
      },
      {
        country: "INDIA · KOCHI",
        title: "ICAR-CIFT",
        text: "LNG-diesel trawler pilot.",
      },
      {
        country: "CHINA",
        title: "Guangdong",
        text: "Programme to convert inland vessels to LNG.",
      },
    ],
  },

  approvals: {
    title: "Approvals Needed Before Sailing",
    sub: "Required for a converted vessel.",
    items: [
      {
        n: "01",
        title: "Survey",
        text: "Layout and stability.",
        image: "/images/retrofit/marine/approval-survey.jpg",
        imageAlt: "Surveyor checking layout and stability on a converted fishing vessel",
      },
      {
        n: "02",
        title: "Class",
        text: "Indian Register of Shipping.",
        image: "/images/retrofit/marine/approval-class.jpg",
        imageAlt: "Class society inspection of the converted trawler",
      },
      {
        n: "03",
        title: "Statutory",
        text: "Fisheries records.",
        image: "/images/retrofit/marine/approval-statutory.jpg",
        imageAlt: "Fisheries registration records and documentation",
      },
      {
        n: "04",
        title: "Equipment",
        text: "PESO approval.",
        image: "/images/retrofit/marine/approval-peso.jpg",
        imageAlt: "PESO-approved gas cylinders and fittings",
      },
      {
        n: "05",
        title: "Sea trial",
        text: "Commissioning and crew training.",
        image: "/images/retrofit/marine/approval-seatrial.jpg",
        imageAlt: "Sea trial of a converted fishing trawler",
      },
    ],
  },

  pilotPlan: {
    title: "The Pilot Plan in Five Steps",
    sub: "From harbour survey to sea trials.",
    phases: [
      { phase: "PHASE 1", title: "Survey", text: "Visit and study the boats.", highlight: false },
      { phase: "PHASE 2", title: "Feasibility", text: "Choose CNG or LNG.", highlight: false },
      { phase: "PHASE 3", title: "Design", text: "Layout and approvals.", highlight: false },
      { phase: "PHASE 4", title: "Pilot", text: "Convert 1–2 boats.", highlight: true },
      { phase: "PHASE 5", title: "Trials", text: "Test at sea and record data.", highlight: false },
    ],
  },

  cta: {
    title: ["Ready to convert", "your fishing vessel?"],
    text: "Talk to our marine team about CNG/LNG options, approvals and pilot programmes.",
    button: { label: "Talk to Our Experts", href: "/contact" },
    more: { label: "See all retrofit options", href: "/retrofit-solutions" },
  },
};

/* ───────────────────────── PAGE ───────────────────────── */

export default function MarineRetrofitPage() {
  const {
    hero,
    whyGas,
    fuelChoice,
    onboard,
    engine,
    layout,
    globalVessels,
    approvals,
    pilotPlan,
    cta,
  } = content;

  const [activeOnboardTab, setActiveOnboardTab] = useState(0);
  const [activeLayoutPart, setActiveLayoutPart] = useState(0);
  const [playing, setPlaying] = useState(true);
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
      {/* 1 ─ PAGE HERO */}
      <PageHero eyebrow={hero.eyebrow} title={hero.title} text={hero.text} />

      {/* HERO BANNER */}
      <section className="bg-white py-8">
        <Container>
          <figure className="overflow-hidden rounded-2xl border border-line bg-white shadow-card">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={hero.image}
              alt={hero.imageAlt}
              className="h-[320px] w-full object-cover max-[620px]:h-[200px]"
              loading="eager"
            />
          </figure>
        </Container>
      </section>

      {/* 2 ─ WHY SWITCH */}
      <section className="py-14">
        <Container>
          <h2 className="text-[clamp(24px,2.8vw,32px)] font-extrabold text-navy">
            {whyGas.title}
          </h2>
          <p className="mt-1 mb-6 text-[13.5px] text-muted">{whyGas.sub}</p>

          <div className="grid grid-cols-4 gap-4 max-[900px]:grid-cols-2 max-[520px]:grid-cols-1">
            {whyGas.stats.map((s) => (
              <div
                key={s.value}
                className="rounded-xl border border-line bg-white p-5 shadow-sm"
              >
                <b className="block text-[22px] leading-[1.15] font-extrabold text-navy">
                  {s.value}
                </b>
                <span className="mt-2 block text-[12.5px] leading-[1.45] text-muted">
                  {s.label}
                </span>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 3 ─ SHORT TRIP OR DEEP SEA */}
      <section className="bg-[#f6f7fa] py-14">
        <Container>
          <h2 className="text-[clamp(24px,2.8vw,32px)] font-extrabold text-navy">
            {fuelChoice.title}
          </h2>
          <p className="mt-1 mb-5 text-[13.5px] text-muted">{fuelChoice.sub}</p>

          <div className="grid grid-cols-2 gap-5 max-[800px]:grid-cols-1">
            {[fuelChoice.cng, fuelChoice.lng].map((f) => (
              <div
                key={f.label}
                className={`overflow-hidden rounded-xl border shadow-sm ${
                  f.active ? "border-[#081b44] bg-white" : "border-line bg-white/70"
                }`}
              >
                <figure className="h-[210px] w-full overflow-hidden bg-[#eef1f6]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={f.image}
                    alt={f.imageAlt}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </figure>

                <div className="p-5">
                  <span
                    className={`inline-block rounded-md px-3.5 py-1 text-[12px] font-extrabold ${
                      f.active
                        ? "bg-[#081b44] text-white"
                        : "border border-line bg-white text-navy"
                    }`}
                  >
                    {f.label}
                  </span>
                  <p className="mt-3 text-[13.5px] leading-[1.55] text-navy">
                    {f.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 4 ─ WHAT CHANGES ON BOARD (INTERACTIVE TABS) */}
      <section className="py-14">
        <Container>
          <h2 className="text-[clamp(24px,2.8vw,32px)] font-extrabold text-navy">
            {onboard.title}
          </h2>
          <p className="mt-1 mb-5 text-[13.5px] text-muted">{onboard.sub}</p>

          <div className="mb-5 flex flex-wrap gap-2">
            {onboard.tabs.map((tab, i) => (
              <button
                key={tab.label}
                type="button"
                onClick={() => setActiveOnboardTab(i)}
                className={`rounded-md px-4 py-1.5 text-[12px] font-bold shadow-sm transition-colors ${
                  i === activeOnboardTab
                    ? "bg-[#081b44] text-white"
                    : "border border-line bg-white text-navy hover:border-brand hover:text-brand"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="rounded-xl border border-line bg-white p-5 shadow-sm">
            <div className="grid grid-cols-2 gap-6 max-[640px]:grid-cols-1">
              <div>
                <b className="block text-[14px] font-extrabold text-navy">CNG</b>
                <p className="mt-1.5 text-[13.5px] leading-[1.55] text-muted">
                  {onboard.tabs[activeOnboardTab].cng}
                </p>
              </div>
              <div>
                <b className="block text-[14px] font-extrabold text-navy">LNG</b>
                <p className="mt-1.5 text-[13.5px] leading-[1.55] text-muted">
                  {onboard.tabs[activeOnboardTab].lng}
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 5 ─ ENGINE STEPS */}
      <section className="bg-[#f6f7fa] py-14">
        <Container>
          <h2 className="text-[clamp(24px,2.8vw,32px)] font-extrabold text-navy">
            {engine.title}
          </h2>
          <p className="mt-1 mb-6 text-[13.5px] text-muted">{engine.sub}</p>

          <div className="grid grid-cols-4 gap-4 max-[900px]:grid-cols-2 max-[520px]:grid-cols-1">
            {engine.steps.map((step) => (
              <div
                key={step.n}
                className="rounded-xl border border-line bg-white p-5 shadow-sm"
              >
                <span className="block text-[11px] font-extrabold text-brand">
                  {step.n}
                </span>
                <b className="mt-1 block text-[15px] font-extrabold text-navy">
                  {step.title}
                </b>
                <p className="mt-2 text-[12.5px] leading-[1.45] text-muted">
                  {step.text}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 6 ─ WHERE DOES EVERYTHING FIT (INTERACTIVE PARTS + AUTOPLAY VIDEO) */}
      <section className="py-14">
        <Container>
          <h2 className="text-[clamp(24px,2.8vw,32px)] font-extrabold text-navy">
            {layout.title}
          </h2>
          {/* <p className="mt-1 mb-5 text-[13.5px] text-muted">{layout.sub}</p> */}

                    <div className="mb-6">
            <b className="mb-2.5 block text-[13px] font-extrabold tracking-[.06em] text-navy uppercase">
              Kit components
            </b>
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {layout.parts.map((part) => (
                <li
                  key={part}
                  className="flex items-center gap-2 text-[13.5px] font-semibold text-navy"
                >
                  <span className="size-1.5 rounded-full bg-brand" />
                  {part}
                </li>
              ))}
            </ul>
          </div>

          {/* Edge-to-edge autoplay video */}
          <figure className="relative overflow-hidden rounded-xl border border-line bg-white shadow-sm">
            <video
              ref={videoRef}
              className="block h-auto w-full object-contain"
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              poster={layout.videoPoster}
              onPlay={() => setPlaying(true)}
              onPause={() => setPlaying(false)}
              aria-label="Fishing trawler layout showing gas storage, ECU, main engine and fish hold"
            >
              <source src={layout.video} type="video/mp4" />
              Your browser does not support the video tag.
            </video>

            <button
              type="button"
              onClick={togglePlay}
              className="absolute bottom-4 left-4 z-10 rounded-full bg-brand px-5 py-2 text-[12.5px] font-extrabold text-white shadow-lg transition-colors hover:bg-brand-d"
            >
              {playing ? "■ Stop" : "▶ Start"}
            </button>
          </figure>
        </Container>
      </section>

      {/* 7 ─ GLOBAL VESSELS (FULL IMAGES — NO CROP) */}
      <section className="bg-[#f6f7fa] py-14">
        <Container>
          <h2 className="text-[clamp(24px,2.8vw,32px)] font-extrabold text-navy">
            {globalVessels.title}
          </h2>
          <p className="mt-1 mb-6 text-[13.5px] text-muted">{globalVessels.sub}</p>

          {/* Two project images — full picture visible */}
          <div className="mb-8 grid grid-cols-2 gap-5 max-[800px]:grid-cols-1">
            {globalVessels.images.map((img) => (
              <figure
                key={img.src}
                className="flex items-center justify-center overflow-hidden rounded-xl border border-line bg-white p-3 shadow-sm"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={img.src}
                  alt={img.alt}
                  className="h-auto max-h-[420px] w-full object-contain"
                  loading="lazy"
                />
              </figure>
            ))}
          </div>

          {/* Country cards */}
          <div className="grid grid-cols-4 gap-4 max-[900px]:grid-cols-2 max-[520px]:grid-cols-1">
            {globalVessels.items.map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-line bg-white p-5 shadow-sm"
              >
                <span className="block text-[10.5px] font-extrabold tracking-[.06em] text-brand uppercase">
                  {item.country}
                </span>
                <b className="mt-1.5 block text-[14.5px] font-extrabold text-navy">
                  {item.title}
                </b>
                <p className="mt-1.5 text-[12.5px] leading-[1.45] text-muted">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 8 ─ APPROVALS */}
      <section className="py-14">
        <Container>
          <h2 className="text-[clamp(24px,2.8vw,32px)] font-extrabold text-navy">
            {approvals.title}
          </h2>
          <p className="mt-1 mb-6 text-[13.5px] text-muted">{approvals.sub}</p>

          <div className="grid grid-cols-4 gap-4 max-[900px]:grid-cols-2 max-[520px]:grid-cols-1">
            {approvals.items.slice(0, 4).map((a) => (
              <div
                key={a.n}
                className="overflow-hidden rounded-xl border border-line bg-white shadow-sm"
              >
                <figure className="h-[150px] w-full overflow-hidden bg-[#eef1f6]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={a.image}
                    alt={a.imageAlt}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </figure>

                <div className="p-5">
                  <span className="block text-[10.5px] font-extrabold text-brand">
                    {a.n}
                  </span>
                  <b className="mt-1 block text-[14px] font-extrabold text-navy">
                    {a.title}
                  </b>
                  <p className="mt-1.5 text-[12px] text-muted">{a.text}</p>
                </div>
              </div>
            ))}
          </div>

          {/* 05 full width with image */}
          <div className="mt-4 grid grid-cols-[1fr_1.5fr] overflow-hidden rounded-xl border border-line bg-white shadow-sm max-[720px]:grid-cols-1">
            <figure className="h-full min-h-[160px] w-full overflow-hidden bg-[#eef1f6]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={approvals.items[4].image}
                alt={approvals.items[4].imageAlt}
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </figure>
            <div className="flex flex-col justify-center p-5">
              <span className="block text-[10.5px] font-extrabold text-brand">
                {approvals.items[4].n}
              </span>
              <b className="mt-1 block text-[15px] font-extrabold text-navy">
                {approvals.items[4].title}
              </b>
              <p className="mt-1.5 text-[13px] text-muted">
                {approvals.items[4].text}
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* 9 ─ PILOT PLAN */}
      <section className="bg-[#f6f7fa] py-14">
        <Container>
          <h2 className="text-[clamp(24px,2.8vw,32px)] font-extrabold text-navy">
            {pilotPlan.title}
          </h2>
          <p className="mt-1 mb-8 text-[13.5px] text-muted">{pilotPlan.sub}</p>

          <div className="grid grid-cols-5 gap-4 max-[900px]:grid-cols-2 max-[520px]:grid-cols-1">
            {pilotPlan.phases.map((p) => (
              <div key={p.phase} className="pt-3">
                <span
                  className={`block border-t-[3px] pt-3 text-[10.5px] font-extrabold uppercase ${
                    p.highlight
                      ? "border-brand text-brand"
                      : "border-[#081b44] text-[#081b44]"
                  }`}
                >
                  {p.phase}
                </span>
                <b className="mt-1.5 block text-[15px] font-extrabold text-navy">
                  {p.title}
                </b>
                <p className="mt-1 text-[12.5px] leading-[1.45] text-muted">
                  {p.text}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* CTA band */}
      <section className="py-14">
        <Container>
          <div className="flex flex-wrap items-center gap-6 rounded-[22px] bg-[linear-gradient(100deg,#b80416,#e1061c_60%,#c4051a)] px-8 py-7 text-white shadow-[0_18px_40px_rgba(225,6,28,.28)] max-[900px]:justify-center max-[900px]:text-center">
            <div className="flex items-center gap-6 border-r border-white/30 pr-6 max-[900px]:border-0 max-[900px]:pr-0">
              <Icon name="ship" className="text-[54px] text-white/90" />
              <h2 className="text-[clamp(22px,2.4vw,30px)] leading-[1.15] font-extrabold text-white">
                {cta.title[0]}
                <br />
                {cta.title[1]}
              </h2>
            </div>
            <div className="max-w-[380px] flex-1">
              <p className="text-[14.5px] leading-[1.5] text-white/95">{cta.text}</p>
              <AppLink
                href={cta.more.href}
                className="mt-2 inline-flex items-center gap-1.5 text-[13.5px] font-bold text-white underline-offset-4 hover:underline"
              >
                {cta.more.label} <Icon name="arrow" />
              </AppLink>
            </div>
            <Button
              href={cta.button.href}
              variant="white"
              size="xl"
              className="!px-8 !text-[16px] font-extrabold"
            >
              {cta.button.label} <Icon name="arrow" />
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}