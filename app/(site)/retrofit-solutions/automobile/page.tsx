import AppLink from "@/components/ui/AppLink";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import Icon, { type IconName } from "@/components/ui/Icon";
import PageHero from "@/components/ui/PageHero";
import { pageMetadata } from "@/lib/seo";
import SavingsCalculator from "./SavingsCalculator";

export const metadata = pageMetadata("/retrofitting/automobile");

type TitlePart = { text: string; accent?: boolean };

const content = {
  hero: {
    eyebrow: "Retrofitting · Automobile",
    title: "Mono-Fuel & Heavy-Duty CNG/LNG",
    text: "Run your car, taxi, LCV or heavy-duty truck on cleaner fuel — with approved kits, RTO support, and high-capacity conversions up to 60 tons.",
    image: "/images/retrofit/automobile/hero.jpg",
    imageAlt: "Heavy-duty truck with a CNG/LNG conversion kit fitted",
  },

  toc: [
    { label: "Heavy Duty", href: "#heavy-duty" },
    { label: "Who it suits", href: "#suits" },
    { label: "How it works", href: "#explainer" },
    { label: "Savings", href: "#savings" },
    { label: "Safety & RTO", href: "#safety" },
    { label: "Process", href: "#process" },
    { label: "Vehicles", href: "#vehicles" },
    { label: "FAQs", href: "#faqs" },
    { label: "Kit components", href: "#kit" },
  ],

  heavyDuty: {
    eyebrow: "Heavy Commercial & Logistics",
    title: [{ text: "High-Capacity " }, { text: "CNG / LNG", accent: true }, { text: " Conversions" }] as TitlePart[],
    text: "Our engineering suite supports class-leading conversions for heavy-duty vehicles. We also specialise in upgrading older BS-III & BS-IV diesel engines to BS-IV OBD-II compliance, extending the life of your fleet.",
    blocks: [
      {
        icon: "chart" as IconName,
        title: "High-Capacity Limits",
        stat: "55t / 60t",
        text: "Heavy-duty optimized capacities supporting up to 55 tons for CNG and 60 tons for LNG, built for long-haul logistics.",
        tone: "bg-[#eaf3ff] text-[#1f6fd0]"
      },
      {
        icon: "shield" as IconName,
        title: "BS-III & BS-IV Upgrades",
        stat: "OBD-II",
        text: "Convert older diesel engines to CNG/LNG while ensuring full BS-IV OBD-II compliance, avoiding premature decommissioning.",
        tone: "bg-brand-soft text-brand"
      },
      {
        icon: "waypoints" as IconName,
        title: "Dual Fuel System",
        stat: "Diesel + Gas",
        text: "Integration that lets assets run on a mix of diesel and gas — a strategic hedge against infrastructure gaps and fuel security.",
        tone: "bg-leaf-soft text-leaf"
      }
    ]
  },

  suits: {
    eyebrow: "Who it suits",
    title: [{ text: "Built for vehicles that " }, { text: "run every day", accent: true }] as TitlePart[],
    text: "The more kilometres a vehicle covers, the faster a lower fuel cost adds up. Choose the right fuel system for your specific duty cycle.",
    items: [
      { icon: "car" as IconName, title: "Cars", text: "Daily commuters and family cars with steady, high monthly running.", image: "/images/retrofit/automobile/car.jpg" },
      { icon: "taxi" as IconName, title: "Taxis & cabs", text: "Fuel is the biggest running expense, so every rupee saved per km counts.", image: "/images/retrofit/automobile/taxi.jpg" },
      { icon: "truck" as IconName, title: "Heavy Trucks", text: "Long-haul logistics and haulage up to 60 tons requiring LNG or Dual Fuel.", image: "/images/retrofit/automobile/lcv.jpg" },
      { icon: "package" as IconName, title: "LCVs & 3-wheelers", text: "Last-mile delivery, passenger autos, and light goods carriers.", image: "/images/retrofit/automobile/three-wheeler.jpg" },
    ],
  },

  explainer: {
    eyebrow: "Mono vs Dual-fuel",
    title: [{ text: "How the " }, { text: "system", accent: true }, { text: " works" }] as TitlePart[],
    text: "Gas flows from the cylinder, through a regulator, to the injectors — while the ECU decides how much to deliver, and when.",
    image: "/images/retrofit/automobile/diagram.jpg",
    imageAlt: "Diagram of a CNG gas path from cylinder to engine",
    flow: [
      { icon: "cylinder" as IconName, title: "Gas cylinder", text: "Stores fuel at high pressure" },
      { icon: "gauge" as IconName, title: "Regulator", text: "Reduces to a steady working pressure" },
      { icon: "fuel" as IconName, title: "Gas rail & injectors", text: "Meter gas into the engine" },
      { icon: "cog" as IconName, title: "Engine", text: "Runs on gas or dual-fuel mix" },
    ],
    ecu: { title: "Control ECU", text: "Controls injection and ignition timing for gas-only running, using engine signals in real time." },
    compare: {
      mono: {
        title: "Mono-fuel (CNG/LNG only)",
        points: ["Runs entirely on gas", "Highest fuel-cost saving potential", "Simplest operation — one fuel", "Needs reliable access to gas stations"],
      },
      dual: {
        title: "Dual-fuel (diesel + CNG/LNG)",
        points: ["Gas replaces a large share of the diesel", "Can run on 100% diesel when gas isn't available", "Fewer changes to the original engine", "Better for long or mixed routes"],
      },
    },
  },

  savings: {
    eyebrow: "Savings calculator",
    title: [{ text: "Estimate what you could " }, { text: "save", accent: true }] as TitlePart[],
    text: "Enter your own fuel price and mileage to see the monthly and yearly difference.",
  },

  safety: {
    eyebrow: "Safety & RTO approval",
    title: [{ text: "Safe, certified and " }, { text: "road-legal", accent: true }] as TitlePart[],
    text: "A conversion must be done with approved components and recorded with the transport authority. We handle both.",
    image: "/images/retrofit/automobile/safety.jpg",
    imageAlt: "Leak test and safety inspection of a gas cylinder and lines",
    items: [
      { icon: "clipboardCheck" as IconName, title: "Approved kits", text: "Certified kits and components (ICAT / ARAI approved) fitted by trained technicians." },
      { icon: "alert" as IconName, title: "Leak protection", text: "Solenoid valves and a gas leak sensor are part of the kit, so gas flow stops when it should and a leak is flagged early." },
      { icon: "cylinder" as IconName, title: "Tested cylinder & lines", text: "The cylinder, high-pressure lines and joints are checked and leak-tested before the vehicle is handed over." },
      { icon: "shield" as IconName, title: "RTO approval", text: "We support the inspection, certification and RTO registration steps so your vehicle stays compliant." },
    ],
    badges: ["ICAT / ARAI approved kits", "RTO compliant", "Leak-tested on handover"],
  },

  process: {
    eyebrow: "Process",
    title: [{ text: "From check-up to " }, { text: "after-sales", accent: true }] as TitlePart[],
    text: "A simple, five-step conversion.",
    steps: [
      { icon: "search" as IconName, title: "1. Vehicle check", text: "We confirm your make, model and engine are compatible.", image: "/images/retrofit/automobile/step-check.jpg" },
      { icon: "wrench" as IconName, title: "2. Kit fitment", text: "Cylinder, lines, regulator, rail and ECU are installed.", image: "/images/retrofit/automobile/step-fitment.jpg" },
      { icon: "clipboardList" as IconName, title: "3. Tuning & testing", text: "Calibration, leak test and road test.", image: "/images/retrofit/automobile/step-testing.jpg" },
      { icon: "shield" as IconName, title: "4. RTO approval", text: "Inspection, certification and registration update.", image: "/images/retrofit/automobile/step-rto.jpg" },
      { icon: "headset" as IconName, title: "5. After-sales", text: "Periodic check-ups and support.", image: "/images/retrofit/automobile/step-support.jpg" },
    ],
  },

  vehicles: {
    eyebrow: "Supported vehicles",
    title: [{ text: "Is your vehicle " }, { text: "supported?", accent: true }] as TitlePart[],
    text: "Our conversion programme covers 200+ models. Tell us yours and we'll check it against the approved list.",
    chip: "200+ models",
    image: "/images/retrofit/automobile/vehicles.jpg",
    imageAlt: "Range of supported cars, taxis, LCVs and heavy trucks",
    groups: [
      { icon: "car" as IconName, title: "Cars", text: "Hatchbacks, sedans, SUVs and MUVs" },
      { icon: "taxi" as IconName, title: "Taxis & cabs", text: "Commercial passenger vehicles" },
      { icon: "truck" as IconName, title: "Heavy Duty", text: "Trucks and haulage up to 60 tons" },
      { icon: "package" as IconName, title: "3-wheelers", text: "Passenger autos and cargo carriers" },
    ],
    steps: ["Share your vehicle's make, model, year and engine type", "We check it against the approved list", "If mono-fuel isn't covered, we suggest the closest option"],
    cta: { label: "Check my vehicle", href: "/contact" },
  },

  faq: {
    eyebrow: "FAQs",
    title: ["Frequently", "Asked Questions"],
    text: "Quick answers on CNG/LNG conversions.",
    items: [
      { q: "What does 'mono-fuel' mean?", a: "The vehicle runs only on CNG or LNG. Unlike a dual-fuel setup, it doesn't switch back to diesel, which keeps operation simple and gives the largest saving — but it relies on gas stations along your routes." },
      { q: "How much can I save?", a: "It depends on how far you drive, your mileage and the price gap between your current fuel and gas. Use the savings calculator above with your own numbers for an estimate." },
      { q: "Is the conversion legal and approved?", a: "Yes — kits used are approved (ICAT / ARAI), and we support the inspection, certification and RTO registration steps so the vehicle remains compliant." },
      { q: "Will the cylinder take up boot space?", a: "A cylinder needs room, so its size and mounting position are planned for your vehicle during the check-up. We'll explain the options before any work begins." },
      { q: "Is it safe?", a: "The kit includes solenoid valves and a gas leak sensor, and the cylinder, lines and joints are leak-tested at handover. Regular check-ups keep the system in good order." },
      { q: "How long does the conversion take, and what servicing is needed?", a: "Timing depends on the vehicle and is confirmed at the check-up. Afterwards, periodic checks of the gas system sit alongside your normal engine servicing." },
    ],
  },

  kit: {
    eyebrow: "Kit components used",
    title: [{ text: "Everything in the " }, { text: "kit", accent: true }] as TitlePart[],
    text: "Eight components work together as one certified system.",
    image: "/images/retrofit/automobile/kit.jpg",
    imageAlt: "CNG conversion kit components laid out",
    groups: [
      {
        label: "Storage & filling",
        tone: "bg-brand-soft text-brand",
        items: [
          { icon: "cylinder" as IconName, name: "CNG cylinder", text: "Certified high-pressure cylinder that stores the gas.", image: "/images/retrofit/automobile/kit-cylinder.jpg" },
          { icon: "plug" as IconName, name: "Fill receptacle", text: "The filling point on the body where the CNG nozzle connects.", image: "/images/retrofit/automobile/kit-fill.jpg" },
        ],
      },
      {
        label: "Gas delivery",
        tone: "bg-[#eaf3ff] text-[#1f6fd0]",
        items: [
          { icon: "waypoints" as IconName, name: "High-pressure lines", text: "Tubing that carries gas from the cylinder to the engine bay.", image: "/images/retrofit/automobile/kit-lines.jpg" },
          { icon: "gauge" as IconName, name: "Pressure regulator", text: "Steps cylinder pressure down to a steady working level.", image: "/images/retrofit/automobile/kit-regulator.jpg" },
          { icon: "fuel" as IconName, name: "Gas injectors / rail", text: "Meter the gas into the engine in precise amounts.", image: "/images/retrofit/automobile/kit-injectors.jpg" },
        ],
      },
      {
        label: "Control & safety",
        tone: "bg-leaf-soft text-leaf",
        items: [
          { icon: "cpu" as IconName, name: "Gas ECU", text: "Controls injection and ignition timing for gas-only running.", image: "/images/retrofit/automobile/kit-ecu.jpg" },
          { icon: "toggle" as IconName, name: "Solenoid valves", text: "Open only when needed and shut off gas flow on stop or fault.", image: "/images/retrofit/automobile/kit-solenoid.jpg" },
          { icon: "alert" as IconName, name: "Gas leak sensor", text: "Detects gas leaks so they are flagged early.", image: "/images/retrofit/automobile/kit-sensor.jpg" },
        ],
      },
    ],
  },

  cta: {
    title: ["Ready to switch", "to gas?"],
    text: "Tell us about your vehicle and we'll confirm compatibility, savings and the next steps.",
    button: { label: "Talk to Our Experts", href: "/contact" },
    more: { label: "See all retrofit options", href: "/retrofit" },
  },
};

/* ───────────────────────── HELPERS ───────────────────────── */

function AccentTitle({ parts }: { parts: TitlePart[] }) {
  return (
    <>
      {parts.map((p, i) => (
        <span key={i} className={p.accent ? "text-brand" : undefined}>
          {p.text}
        </span>
      ))}
    </>
  );
}

function Tick() {
  return (
    <span className="mt-0.5 grid size-[18px] flex-none place-items-center rounded-full bg-brand text-[11px] text-white">
      <Icon name="check" />
    </span>
  );
}

function Connector() {
  return (
    <div className="flex flex-none items-center justify-center text-brand max-[900px]:py-1">
      <Icon name="arrow" className="text-[24px] max-[900px]:rotate-90" />
    </div>
  );
}

function SectionHead({ eyebrow, title, text, center }: { eyebrow: string; title: TitlePart[]; text?: string; center?: boolean }) {
  return (
    <div className={`mb-8 ${center ? "text-center" : ""}`}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="mt-3 mb-2 text-[clamp(28px,3.4vw,40px)] leading-[1.12] font-extrabold">
        <AccentTitle parts={title} />
      </h2>
      {text && <p className={`text-[14.5px] leading-[1.6] text-muted ${center ? "mx-auto max-w-[560px]" : "max-w-[620px]"}`}>{text}</p>}
    </div>
  );
}

/* ───────────────────────── PAGE ───────────────────────── */

export default function AutomobileRetrofitPage() {
  const { hero, toc, heavyDuty, suits, explainer, savings, safety, process, vehicles, faq, kit, cta } = content;

  return (
    <>
      <PageHero eyebrow={hero.eyebrow} title={hero.title} text={hero.text} />

      {/* on-this-page nav */}
      <nav aria-label="On this page" className="sticky top-[68px] z-40 border-b border-line bg-white/90 backdrop-blur-[10px]">
        <Container className="flex gap-2 overflow-x-auto py-3 [scrollbar-width:none]">
          {toc.map((t) => (
            <AppLink
              key={t.href}
              href={t.href}
              className="transition-quick flex-none rounded-full border border-line bg-white px-4 py-1.5 text-[13px] font-semibold text-navy hover:border-brand hover:text-brand"
            >
              {t.label}
            </AppLink>
          ))}
        </Container>
      </nav>

      {/* 1 ─ HEAVY DUTY */}
      <section id="heavy-duty" className="scroll-mt-32 py-14">
        <Container>
          <SectionHead eyebrow={heavyDuty.eyebrow} title={heavyDuty.title} text={heavyDuty.text} />
          <div className="grid grid-cols-3 gap-5 max-[1020px]:grid-cols-1">
            {heavyDuty.blocks.map((b) => (
              <div key={b.title} className="rounded-card border border-line bg-white p-6 shadow-card">
                <span className={`mb-4 grid size-14 place-items-center rounded-full text-[28px] ${b.tone}`}>
                  <Icon name={b.icon} />
                </span>
                <span className="mb-1 block text-[12px] font-bold tracking-wider text-muted uppercase">{b.title}</span>
                <b className="mb-2 block text-[26px] leading-[1.1] font-extrabold text-navy">{b.stat}</b>
                <p className="text-[13.5px] leading-[1.55] text-muted">{b.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 2 ─ WHO IT SUITS */}
      <section id="suits" className="scroll-mt-32 bg-[#f6f7fa] py-14">
        <Container>
          <SectionHead eyebrow={suits.eyebrow} title={suits.title} text={suits.text} center />
          <div className="grid grid-cols-4 gap-5 max-[1020px]:grid-cols-2 max-[520px]:grid-cols-1">
            {suits.items.map((s) => (
              <div key={s.title} className="overflow-hidden rounded-card border border-line bg-white text-center shadow-card transition-all duration-300 hover:-translate-y-1">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={s.image} alt={s.title} className="h-[150px] w-full object-cover" loading="lazy" />
                <div className="p-6">
                  <span className="mx-auto mb-3 grid size-16 place-items-center rounded-full bg-brand-soft text-[32px] text-brand">
                    <Icon name={s.icon} />
                  </span>
                  <h3 className="mb-1.5 text-[18px]">{s.title}</h3>
                  <p className="text-[13px] leading-[1.55] text-muted">{s.text}</p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 3 ─ EXPLAINER (diagram + comparison) */}
      <section id="explainer" className="scroll-mt-32 py-14">
        <Container>
          <SectionHead eyebrow={explainer.eyebrow} title={explainer.title} text={explainer.text} />

          <figure className="mb-6 overflow-hidden rounded-2xl border border-line bg-white shadow-card">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={explainer.image} alt={explainer.imageAlt} className="h-[260px] w-full object-cover max-[620px]:h-[180px]" loading="lazy" />
          </figure>

          <div className="rounded-2xl border border-line bg-white p-6 shadow-card">
            <div className="mb-4 flex items-center gap-4 rounded-xl bg-[#1e2a3a] p-4 text-white max-[620px]:flex-col max-[620px]:items-start">
              <span className="grid size-12 flex-none place-items-center rounded-full bg-white/10 text-[26px] text-brand">
                <Icon name="cpu" />
              </span>
              <div>
                <b className="block text-[16px] text-white">{explainer.ecu.title}</b>
                <span className="text-[13px] leading-[1.5] text-white/80">{explainer.ecu.text}</span>
              </div>
              <span className="ml-auto flex items-center gap-1.5 rounded-full border border-white/25 px-3 py-1 text-[11.5px] font-bold uppercase tracking-[.08em] max-[620px]:ml-0">
                controls the flow below <Icon name="arrow" className="rotate-90" />
              </span>
            </div>

            <div className="flex items-stretch gap-3 max-[900px]:flex-col">
              {explainer.flow.map((n, i) => (
                <div key={n.title} className="contents">
                  <div className="flex flex-1 flex-col items-center rounded-xl border border-line bg-[#fafbfd] px-4 py-5 text-center">
                    <span className="mb-2 grid size-14 place-items-center rounded-full bg-brand-soft text-[28px] text-brand">
                      <Icon name={n.icon} />
                    </span>
                    <b className="text-[15px] text-navy">{n.title}</b>
                    <span className="mt-1 text-[12.5px] leading-[1.45] text-muted">{n.text}</span>
                  </div>
                  {i < explainer.flow.length - 1 && <Connector />}
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-5 max-[900px]:grid-cols-1">
            {[
              { ...explainer.compare.mono, card: "border-[#d9edd3] bg-[linear-gradient(135deg,#e8f6e2,#f6fbf3)]", head: "text-[#0f5c2e]", icon: "leaf" as IconName },
              { ...explainer.compare.dual, card: "border-[#f6d3d0] bg-[linear-gradient(135deg,#fdeceb,#fff6f5)]", head: "text-brand", icon: "fuel" as IconName },
            ].map((c) => (
              <div key={c.title} className={`rounded-2xl border p-6 shadow-card ${c.card}`}>
                <div className="mb-3 flex items-center gap-3">
                  <Icon name={c.icon} className={`text-[34px] ${c.head}`} />
                  <h3 className={`text-[20px] ${c.head}`}>{c.title}</h3>
                </div>
                <ul className="grid gap-2.5">
                  {c.points.map((p) => (
                    <li key={p} className="flex gap-2.5 text-[13.5px] leading-[1.4] text-ink">
                      <Tick />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 4 ─ SAVINGS CALCULATOR */}
      <section id="savings" className="scroll-mt-32 bg-[#f6f7fa] py-14">
        <Container>
          <SectionHead eyebrow={savings.eyebrow} title={savings.title} text={savings.text} center />
          <div className="rounded-[20px] border border-line bg-white p-6 shadow-card max-[520px]:p-4">
            <SavingsCalculator />
          </div>
        </Container>
      </section>

      {/* 5 ─ SAFETY & RTO APPROVAL */}
      <section id="safety" className="scroll-mt-32 py-14">
        <Container>
          <SectionHead eyebrow={safety.eyebrow} title={safety.title} text={safety.text} />
          <figure className="mb-6 overflow-hidden rounded-2xl border border-line bg-white shadow-card">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={safety.image} alt={safety.imageAlt} className="h-[240px] w-full object-cover max-[620px]:h-[170px]" loading="lazy" />
          </figure>
          <div className="grid grid-cols-4 gap-5 max-[1020px]:grid-cols-2 max-[520px]:grid-cols-1">
            {safety.items.map((s) => (
              <div key={s.title} className="rounded-card border border-line bg-white p-5 shadow-card">
                <span className="mb-3 grid size-12 place-items-center rounded-full bg-brand-soft text-[24px] text-brand">
                  <Icon name={s.icon} />
                </span>
                <h3 className="mb-1.5 text-[16px]">{s.title}</h3>
                <p className="text-[13px] leading-[1.55] text-muted">{s.text}</p>
              </div>
            ))}
          </div>
          <div className="mt-5 flex flex-wrap items-center gap-x-8 gap-y-3 rounded-2xl bg-[#1e2a3a] px-7 py-5 text-white">
            <Icon name="clipboardCheck" className="text-[40px] text-brand" />
            {safety.badges.map((b) => (
              <span key={b} className="flex items-center gap-2.5 text-[13.5px] font-semibold">
                <span className="grid size-[26px] flex-none place-items-center rounded-full bg-[#2ecc71] text-[16px] text-white">
                  <Icon name="check" />
                </span>
                {b}
              </span>
            ))}
          </div>
        </Container>
      </section>

      {/* 6 ─ PROCESS */}
      <section id="process" className="scroll-mt-32 bg-[#f6f7fa] py-14">
        <Container>
          <SectionHead eyebrow={process.eyebrow} title={process.title} text={process.text} />
          <ol className="grid grid-cols-5 gap-5 max-[900px]:grid-cols-2 max-[520px]:grid-cols-1">
            {process.steps.map((s, i) => (
              <li key={s.title} className="relative pt-7">
                <span className="absolute top-0 left-1/2 z-[1] grid size-[60px] -translate-x-1/2 place-items-center rounded-full bg-brand-soft text-[28px] text-brand shadow-[0_6px_16px_rgba(225,6,28,.12)]">
                  <Icon name={s.icon} />
                </span>
                <div className="h-full overflow-hidden rounded-xl bg-white text-center shadow-card">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={s.image} alt={s.title} className="h-[110px] w-full object-cover" loading="lazy" />
                  <div className="px-4 pt-4 pb-5">
                    <h3 className="mb-2 text-[15px] leading-[1.25]">{s.title}</h3>
                    <p className="text-[13px] leading-[1.4] text-muted">{s.text}</p>
                  </div>
                </div>
                {i < process.steps.length - 1 && <Icon name="chevR" className="absolute top-1/2 -right-[19px] z-[2] text-[18px] text-brand max-[900px]:hidden" />}
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* 7 ─ SUPPORTED VEHICLES */}
      <section id="vehicles" className="scroll-mt-32 py-14">
        <Container>
          <SectionHead eyebrow={vehicles.eyebrow} title={vehicles.title} text={vehicles.text} />
          <figure className="mb-6 overflow-hidden rounded-2xl border border-line bg-white shadow-card">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={vehicles.image} alt={vehicles.imageAlt} className="h-[240px] w-full object-cover max-[620px]:h-[170px]" loading="lazy" />
          </figure>
          <div className="grid grid-cols-[1.4fr_1fr] items-stretch gap-5 max-[1020px]:grid-cols-1">
            <div className="grid grid-cols-2 gap-4 max-[520px]:grid-cols-1">
              {vehicles.groups.map((g) => (
                <div key={g.title} className="flex items-center gap-4 rounded-card border border-line bg-white p-5 shadow-card">
                  <span className="grid size-14 flex-none place-items-center rounded-full bg-brand-soft text-[28px] text-brand">
                    <Icon name={g.icon} />
                  </span>
                  <div>
                    <h3 className="text-[17px]">{g.title}</h3>
                    <p className="text-[13px] leading-[1.45] text-muted">{g.text}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="rounded-2xl bg-[#1e2a3a] p-6 text-white">
              <span className="mb-3 inline-block rounded-full bg-[#2ecc71] px-4 py-1 text-[14px] font-extrabold">{vehicles.chip}</span>
              <h3 className="mb-3 text-[20px] text-white">Check your model</h3>
              <ol className="mb-5 grid gap-3">
                {vehicles.steps.map((s, i) => (
                  <li key={s} className="flex items-start gap-3 text-[13.5px] leading-[1.45] text-white/90">
                    <span className="grid size-7 flex-none place-items-center rounded-full bg-white/10 text-[13px] font-extrabold text-[#ff8a95]">{i + 1}</span>
                    {s}
                  </li>
                ))}
              </ol>
              <Button href={vehicles.cta.href}>
                {vehicles.cta.label} <Icon name="arrow" />
              </Button>
            </div>
          </div>
        </Container>
      </section>

{/* 9 ─ KIT COMPONENTS USED */}
      <section id="kit" className="scroll-mt-32 py-14">
        <Container>
          <SectionHead eyebrow={kit.eyebrow} title={kit.title} text={kit.text} />
          <figure className="mb-6 overflow-hidden rounded-2xl border border-line bg-white shadow-card">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={kit.image} alt={kit.imageAlt} className="h-[240px] w-full object-cover max-[620px]:h-[170px]" loading="lazy" />
          </figure>
          <div className="grid grid-cols-3 gap-5 max-[1020px]:grid-cols-1">
            {kit.groups.map((g) => (
              <div key={g.label} className="rounded-2xl border border-line bg-white p-5 shadow-card">
                <span className={`mb-4 inline-block rounded-full px-3.5 py-1 text-[11.5px] font-extrabold tracking-[.08em] uppercase ${g.tone}`}>{g.label}</span>
                <ul className="grid gap-4">
                  {g.items.map((it) => (
                    <li key={it.name} className="flex gap-3.5">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={it.image} alt={it.name} className="size-12 flex-none rounded-xl object-cover" loading="lazy" />
                      <div>
                        <b className="block text-[15px] text-navy">{it.name}</b>
                        <span className="text-[13px] leading-[1.5] text-muted">{it.text}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 8 ─ FAQs */}
      <section id="faqs" className="scroll-mt-32 bg-[#f6f7fa] py-14">
        <Container className="grid grid-cols-[1fr_1.8fr] items-start gap-10 max-[1020px]:grid-cols-1">
          <div className="border-l-[3px] border-brand pl-4">
            <span className="text-[16px] font-extrabold text-brand">{faq.eyebrow}</span>
            <h2 className="mt-1 mb-2 text-[clamp(26px,3vw,36px)] leading-[1.15] font-extrabold">
              {faq.title[0]}
              <br />
              {faq.title[1]}
            </h2>
            <p className="text-[14px] text-muted">{faq.text}</p>
          </div>
          <div className="grid gap-2.5">
            {faq.items.map((f) => (
              <details key={f.q} className="group rounded-lg border border-line bg-white shadow-[0_2px_8px_rgba(15,23,42,.05)]">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-4 py-3 text-[13.5px] font-semibold text-navy [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <Icon name="plus" className="text-[16px] group-open:hidden" />
                  <Icon name="minus" className="hidden text-[16px] group-open:block" />
                </summary>
                <p className="px-4 pb-3.5 text-[13px] leading-[1.6] text-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </Container>
      </section>

      

      {/* CTA band */}
      <section className="pt-2 pb-14">
        <Container>
          <div className="flex flex-wrap items-center gap-6 rounded-[22px] bg-[linear-gradient(100deg,#b80416,#e1061c_60%,#c4051a)] px-8 py-7 text-white shadow-[0_18px_40px_rgba(225,6,28,.28)] max-[900px]:justify-center max-[900px]:text-center">
            <div className="flex items-center gap-6 border-r border-white/30 pr-6 max-[900px]:border-0 max-[900px]:pr-0">
              <Icon name="leaf" className="text-[58px] text-white/90" />
              <h2 className="text-[clamp(24px,2.6vw,32px)] leading-[1.15] font-extrabold text-white">
                {cta.title[0]}
                <br />
                {cta.title[1]}
              </h2>
            </div>
            <div className="max-w-[380px] flex-1">
              <p className="text-[14.5px] leading-[1.5] text-white/95">{cta.text}</p>
              <AppLink href={cta.more.href} className="mt-2 inline-flex items-center gap-1.5 text-[13.5px] font-bold text-white underline-offset-4 hover:underline">
                {cta.more.label} <Icon name="arrow" />
              </AppLink>
            </div>
            <Button href={cta.button.href} variant="white" size="xl" className="!px-8 !text-[16px] font-extrabold">
              {cta.button.label} <Icon name="arrow" />
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}