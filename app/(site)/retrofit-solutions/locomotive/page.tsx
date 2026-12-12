import AppLink from "@/components/ui/AppLink";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import Icon, { type IconName } from "@/components/ui/Icon";
import PageHero from "@/components/ui/PageHero";
import { pageMetadata } from "@/lib/seo";


export const metadata = pageMetadata("/retrofitting/locomotive");

/* ───────────────────────── CONTENT (edit text here) ───────────────────────── */

type TitlePart = { text: string; accent?: boolean };

const content = {
  hero: {
    eyebrow: "Retrofitting · Locomotives",
    title: "Dual-Fuel Diesel + LNG/CNG for Locomotives",
    text: "Displace a large share of diesel with LNG or CNG on your locomotives — keeping full diesel fallback, validated safety systems and railway approval support.",
    image: "/images/retrofit/locomotive/hero.jpg",
    imageAlt: "Locomotive fitted with a dual-fuel diesel + LNG kit",
  },

  toc: [
    { label: "Why dual fuel", href: "#why" },
    { label: "How it works", href: "#explainer" },
    { label: "Fuel storage", href: "#storage" },
    { label: "Safety", href: "#safety" },
    { label: "Railway approvals", href: "#approvals" },
    { label: "Pilot to fleet", href: "#process" },
    { label: "Case study", href: "#case" },
    { label: "FAQs", href: "#faqs" },
    { label: "Kit components", href: "#kit" },
  ],

  why: {
    eyebrow: "Why dual fuel for rail",
    title: [{ text: "Cut diesel cost " }, { text: "without losing diesel", accent: true }] as TitlePart[],
    text: "A dual-fuel locomotive runs mainly on gas but can switch to 100% diesel at any moment — ideal for long routes, mixed terrain and wherever gas supply is uncertain.",
    facts: [
      { icon: "coins" as IconName, value: "40–60%", label: "diesel typically displaced by gas" },
      { icon: "leaf" as IconName, value: "Lower", label: "CO₂, NOₓ and particulate emissions" },
      { icon: "shield" as IconName, value: "Fallback", label: "instant switch back to 100% diesel" },
      { icon: "train" as IconName, value: "Fleet", label: "scalable from pilot to full fleet" },
    ],
    image: "/images/retrofit/locomotive/why.jpg",
    imageAlt: "Dual-fuel locomotive on a long-haul route",
  },

  explainer: {
    eyebrow: "How the system works",
    title: [{ text: "Diesel + gas, " }, { text: "working together", accent: true }] as TitlePart[],
    text: "Gas is stored on board, vaporised and regulated, then injected into the engine alongside diesel — with a dual-fuel controller continuously balancing the mix.",
    image: "/images/retrofit/locomotive/diagram.jpg",
    imageAlt: "Diagram of a locomotive dual-fuel gas path",
    flow: [
      { icon: "cylinder" as IconName, title: "LNG tank / CNG cascade", text: "Stores gas on board at high pressure or cryogenic temperature" },
      { icon: "flame" as IconName, title: "Vaporiser", text: "Turns LNG into gas (skipped for CNG)" },
      { icon: "gauge" as IconName, title: "Gas regulator", text: "Steps pressure down to a steady injection level" },
      { icon: "fuel" as IconName, title: "Gas injection rail", text: "Meters gas into the engine" },
      { icon: "cog" as IconName, title: "Engine on dual fuel", text: "Runs on gas + diesel mix" },
    ],
    controller: { title: "Dual-fuel controller", text: "Continuously reads engine load, speed and gas supply, then sets the gas/diesel ratio — and reverts to 100% diesel instantly when needed." },
    compare: {
      dual: {
        title: "Dual-fuel (diesel + LNG/CNG)",
        points: ["Gas replaces a large share of diesel", "Instant switch to 100% diesel", "Keeps original diesel system intact", "Ideal for long and mixed routes"],
      },
      mono: {
        title: "Mono-fuel (gas only)",
        points: ["Runs entirely on gas", "Highest fuel-cost saving potential", "Requires reliable gas supply along the route", "Larger engine and fuel-system changes"],
      },
    },
  },

  storage: {
    eyebrow: "Fuel storage & supply",
    title: [{ text: "LNG tank or " }, { text: "CNG cascade", accent: true }] as TitlePart[],
    text: "The right storage option depends on your route length, refuelling infrastructure and locomotive envelope.",
    image: "/images/retrofit/locomotive/storage.jpg",
    imageAlt: "LNG tank and CNG cascade mounted on a locomotive",
    options: [
      {
        icon: "cylinder" as IconName,
        title: "LNG tank",
        text: "Cryogenic tank storing liquefied gas — high energy density, best for long-haul routes.",
        bullets: ["Longer range per fill", "Needs a vaporiser to convert to gas", "Requires LNG refuelling points"],
        tone: "bg-[#eaf3ff] text-[#1f6fd0]",
      },
      {
        icon: "waypoints" as IconName,
        title: "CNG cascade",
        text: "High-pressure cylinders storing compressed gas — simpler supply, best where CNG stations exist.",
        bullets: ["Simpler refuelling infrastructure", "No vaporiser needed", "Lower energy density than LNG"],
        tone: "bg-brand-soft text-brand",
      },
    ],
    supply: "Whichever option is chosen, the supply chain is planned end-to-end: refuelling point, on-board storage, pressure regulation and injection — with gas quality and metering checked at every step.",
  },

  safety: {
    eyebrow: "Safety",
    title: [{ text: "Engineered for " }, { text: "rail-grade safety", accent: true }] as TitlePart[],
    text: "Gas on a locomotive demands layered protection — detection, isolation and suppression working together.",
    image: "/images/retrofit/locomotive/safety.jpg",
    imageAlt: "Gas detection and fire suppression system in a locomotive engine room",
    items: [
      { icon: "alert" as IconName, title: "Gas detectors", text: "Sensors in the engine room and fuel-storage area flag any gas leak early." },
      { icon: "toggle" as IconName, title: "Emergency shut-off valves", text: "Isolate gas flow automatically on detection or manually from the cab." },
      { icon: "flame" as IconName, title: "Fire detection & suppression", text: "Engine-room fire detection paired with an automatic suppression system." },
      { icon: "shield" as IconName, title: "Leak-tested on handover", text: "Tank, lines, joints and valves are leak-tested and certified before service." },
    ],
    badges: ["Gas detection", "Emergency shut-off", "Fire suppression", "Leak-tested on handover"],
  },

  approvals: {
    eyebrow: "Railway approvals",
    title: [{ text: "Compliant with " }, { text: "railway standards", accent: true }] as TitlePart[],
    text: "A dual-fuel retrofit must be validated against railway safety and operating standards. We support the full approval pathway.",
    image: "/images/retrofit/locomotive/approvals.jpg",
    imageAlt: "Railway inspection and certification of a dual-fuel locomotive",
    items: [
      { icon: "clipboardCheck" as IconName, title: "Design validation", text: "System design and components validated against applicable railway standards." },
      { icon: "shield" as IconName, title: "Safety case", text: "Documented safety case covering detection, isolation and fire suppression." },
      { icon: "doc" as IconName, title: "Inspection & certification", text: "Support through inspection, trials and certification with the railway authority." },
      { icon: "clipboardList" as IconName, title: "Operations manual", text: "Driver and maintenance procedures for dual-fuel operation and fallback." },
    ],
    badges: ["Design validated", "Safety case documented", "Certified for service"],
  },

  process: {
    eyebrow: "Pilot-to-fleet process",
    title: [{ text: "From one locomotive " }, { text: "to the fleet", accent: true }] as TitlePart[],
    text: "A staged rollout that proves savings and safety before scaling.",
    image: "/images/retrofit/locomotive/process.jpg",
    imageAlt: "Pilot locomotive being converted and tested",
    steps: [
      { icon: "search" as IconName, title: "1. Feasibility", text: "Route, duty cycle, gas supply and locomotive compatibility assessed.", image: "/images/retrofit/locomotive/step-feasibility.jpg" },
      { icon: "wrench" as IconName, title: "2. Pilot conversion", text: "One locomotive converted, instrumented and baseline-tested.", image: "/images/retrofit/locomotive/step-pilot.jpg" },
      { icon: "chart" as IconName, title: "3. Trials & measurement", text: "Real-route trials measuring diesel displacement and emissions.", image: "/images/retrofit/locomotive/step-trials.jpg" },
      { icon: "clipboardCheck" as IconName, title: "4. Approval", text: "Safety case and certification for revenue service.", image: "/images/retrofit/locomotive/step-approval.jpg" },
      { icon: "train" as IconName, title: "5. Fleet rollout", text: "Repeatable conversion package scaled across the fleet.", image: "/images/retrofit/locomotive/step-fleet.jpg" },
    ],
  },

  case: {
    eyebrow: "Case study",
    title: [{ text: "Pilot results " }, { text: "that scaled", accent: true }] as TitlePart[],
    text: "A representative pilot showing what a staged dual-fuel rollout can achieve.",
    image: "/images/retrofit/locomotive/case.jpg",
    imageAlt: "Dual-fuel locomotive during a pilot trial",
    metrics: [
      { value: "~50%", label: "diesel displaced by gas on pilot routes" },
      { value: "Lower", label: "CO₂ and particulate emissions measured" },
      { value: "100%", label: "diesel fallback retained throughout trials" },
      { value: "Fleet", label: "conversion package readied for rollout" },
    ],
    quote: {
      text: "The pilot proved the savings and the safety case — and gave us a repeatable package to scale across the fleet.",
      attribution: "Fleet Engineering Lead (illustrative)",
    },
  },

  faq: {
    eyebrow: "FAQs",
    title: ["Frequently", "Asked Questions"],
    text: "Quick answers on dual-fuel locomotive retrofits.",
    items: [
      { q: "What does 'dual-fuel' mean for a locomotive?", a: "The engine runs on a mix of diesel and gas (LNG or CNG). The dual-fuel controller sets the gas/diesel ratio, and the locomotive can revert to 100% diesel at any time — so there's no loss of operational flexibility." },
      { q: "How much diesel can be displaced?", a: "Typically 40–60% depending on duty cycle, route profile and engine type. The pilot phase measures the actual displacement on your routes." },
      { q: "LNG or CNG — which should I choose?", a: "LNG gives higher energy density and longer range per fill, but needs a vaporiser and LNG refuelling points. CNG is simpler to supply where CNG stations exist but has lower energy density. The choice depends on route length and infrastructure." },
      { q: "Is it safe to carry gas on a locomotive?", a: "Safety is layered: gas detectors, emergency shut-off valves and engine-room fire detection and suppression work together. The tank, lines and joints are leak-tested and certified before service." },
      { q: "What approvals are needed?", a: "The retrofit must be validated against railway safety and operating standards, with a documented safety case and certification. We support design validation, inspection, trials and certification." },
      { q: "Can we start with one locomotive?", a: "Yes — a staged pilot-to-fleet approach is recommended. One locomotive is converted and trialled first; once savings and safety are proven, the conversion package is scaled across the fleet." },
      { q: "Does the original diesel system stay intact?", a: "Yes. The dual-fuel system is added alongside the existing diesel system, which remains fully functional for fallback operation." },
    ],
  },

  kit: {
    eyebrow: "Kit components used",
    title: [{ text: "Everything in the " }, { text: "kit", accent: true }] as TitlePart[],
    text: "Seven component groups work together as one certified dual-fuel system.",
    image: "/images/retrofit/locomotive/kit.jpg",
    imageAlt: "Dual-fuel locomotive kit components laid out",
    groups: [
      {
        label: "Storage & supply",
        tone: "bg-brand-soft text-brand",
        items: [
          { icon: "cylinder" as IconName, name: "LNG tank / CNG cascade", text: "On-board gas storage — cryogenic LNG tank or high-pressure CNG cylinders.", image: "/images/retrofit/locomotive/kit-tank.jpg" },
          { icon: "flame" as IconName, name: "Vaporiser", text: "Converts LNG to gas before regulation (not needed for CNG).", image: "/images/retrofit/locomotive/kit-vaporiser.jpg" },
          { icon: "gauge" as IconName, name: "Gas regulator", text: "Steps storage pressure down to a steady injection level.", image: "/images/retrofit/locomotive/kit-regulator.jpg" },
        ],
      },
      {
        label: "Delivery & control",
        tone: "bg-[#eaf3ff] text-[#1f6fd0]",
        items: [
          { icon: "fuel" as IconName, name: "Gas injection rail", text: "Meters gas into the engine alongside diesel.", image: "/images/retrofit/locomotive/kit-injection.jpg" },
          { icon: "cpu" as IconName, name: "Dual-fuel controller", text: "Balances the gas/diesel mix and manages instant fallback to diesel.", image: "/images/retrofit/locomotive/kit-controller.jpg" },
        ],
      },
      {
        label: "Safety",
        tone: "bg-leaf-soft text-leaf",
        items: [
          { icon: "alert" as IconName, name: "Gas detectors", text: "Engine-room and storage-area sensors flag leaks early.", image: "/images/retrofit/locomotive/kit-detector.jpg" },
          { icon: "toggle" as IconName, name: "Emergency shut-off valves", text: "Isolate gas flow automatically or manually from the cab.", image: "/images/retrofit/locomotive/kit-shutoff.jpg" },
          { icon: "flame" as IconName, name: "Fire detection & suppression", text: "Engine-room fire detection paired with automatic suppression.", image: "/images/retrofit/locomotive/kit-fire.jpg" },
        ],
      },
    ],
  },

  cta: {
    title: ["Ready to move", "your fleet to dual fuel?"],
    text: "Tell us about your locomotives, routes and gas supply — we'll outline a pilot-to-fleet plan.",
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

/** Arrow between diagram nodes: points right on desktop, down on small screens. */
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

export default function LocomotiveRetrofitPage() {
  const { hero, toc, why, explainer, storage, safety, approvals, process, case: caseStudy, faq, kit, cta } = content;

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

      {/* 1 ─ WHY DUAL FUEL */}
      <section id="why" className="scroll-mt-32 py-14">
        <Container className="grid grid-cols-[1.1fr_1fr] items-center gap-10 max-[1020px]:grid-cols-1">
          <div>
            <Eyebrow>{why.eyebrow}</Eyebrow>
            <h2 className="mt-3 mb-3 text-[clamp(28px,3.4vw,40px)] leading-[1.12] font-extrabold">
              <AccentTitle parts={why.title} />
            </h2>
            <p className="max-w-[560px] text-[14.5px] leading-[1.7] text-muted">{why.text}</p>
          </div>
          <div className="grid grid-cols-2 gap-4 max-[520px]:grid-cols-1">
            <figure className="col-span-2 overflow-hidden rounded-card border border-line bg-white shadow-card max-[520px]:col-span-1">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={why.image} alt={why.imageAlt} className="h-[220px] w-full object-cover" loading="lazy" />
            </figure>
            {why.facts.map((f) => (
              <div key={f.value} className="rounded-card border border-line bg-white p-5 shadow-card">
                <span className="mb-3 grid size-12 place-items-center rounded-full bg-brand-soft text-[24px] text-brand">
                  <Icon name={f.icon} />
                </span>
                <b className="block text-[22px] leading-[1.15] font-extrabold text-brand">{f.value}</b>
                <span className="text-[13px] leading-[1.4] text-muted">{f.label}</span>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 2 ─ HOW THE SYSTEM WORKS */}
      <section id="explainer" className="scroll-mt-32 bg-[#f6f7fa] py-14">
        <Container>
          <SectionHead eyebrow={explainer.eyebrow} title={explainer.title} text={explainer.text} />

          <figure className="mb-6 overflow-hidden rounded-2xl border border-line bg-white shadow-card">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={explainer.image} alt={explainer.imageAlt} className="h-[260px] w-full object-cover max-[620px]:h-[180px]" loading="lazy" />
          </figure>

          <div className="rounded-2xl border border-line bg-white p-6 shadow-card">
            {/* control layer */}
            <div className="mb-4 flex items-center gap-4 rounded-xl bg-[#1e2a3a] p-4 text-white max-[620px]:flex-col max-[620px]:items-start">
              <span className="grid size-12 flex-none place-items-center rounded-full bg-white/10 text-[26px] text-brand">
                <Icon name="cpu" />
              </span>
              <div>
                <b className="block text-[16px] text-white">{explainer.controller.title}</b>
                <span className="text-[13px] leading-[1.5] text-white/80">{explainer.controller.text}</span>
              </div>
              <span className="ml-auto flex items-center gap-1.5 rounded-full border border-white/25 px-3 py-1 text-[11.5px] font-bold uppercase tracking-[.08em] max-[620px]:ml-0">
                controls the flow below <Icon name="arrow" className="rotate-90" />
              </span>
            </div>

            {/* gas path */}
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

          {/* dual vs mono */}
          <div className="mt-6 grid grid-cols-2 gap-5 max-[900px]:grid-cols-1">
            {[
              { ...explainer.compare.dual, card: "border-[#d9edd3] bg-[linear-gradient(135deg,#e8f6e2,#f6fbf3)]", head: "text-[#0f5c2e]", icon: "leaf" as IconName, you: true },
              { ...explainer.compare.mono, card: "border-[#f6d3d0] bg-[linear-gradient(135deg,#fdeceb,#fff6f5)]", head: "text-brand", icon: "fuel" as IconName, you: false },
            ].map((c) => (
              <div key={c.title} className={`rounded-2xl border p-6 shadow-card ${c.card}`}>
                <div className="mb-3 flex items-center gap-3">
                  <Icon name={c.icon} className={`text-[34px] ${c.head}`} />
                  <h3 className={`text-[20px] ${c.head}`}>{c.title}</h3>
                  {c.you && <span className="ml-auto rounded-full bg-[#2ecc71] px-3 py-0.5 text-[11.5px] font-bold text-white">This page</span>}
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

      {/* 3 ─ FUEL STORAGE & SUPPLY */}
      <section id="storage" className="scroll-mt-32 py-14">
        <Container>
          <SectionHead eyebrow={storage.eyebrow} title={storage.title} text={storage.text} />
          <figure className="mb-6 overflow-hidden rounded-2xl border border-line bg-white shadow-card">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={storage.image} alt={storage.imageAlt} className="h-[240px] w-full object-cover max-[620px]:h-[170px]" loading="lazy" />
          </figure>
          <div className="grid grid-cols-2 gap-5 max-[900px]:grid-cols-1">
            {storage.options.map((o) => (
              <div key={o.title} className="rounded-2xl border border-line bg-white p-6 shadow-card">
                <div className="mb-3 flex items-center gap-3">
                  <span className={`grid size-12 flex-none place-items-center rounded-full text-[24px] ${o.tone}`}>
                    <Icon name={o.icon} />
                  </span>
                  <h3 className="text-[20px]">{o.title}</h3>
                </div>
                <p className="mb-4 text-[13.5px] leading-[1.5] text-muted">{o.text}</p>
                <ul className="grid gap-2.5">
                  {o.bullets.map((b) => (
                    <li key={b} className="flex gap-2.5 text-[13.5px] leading-[1.4] text-ink">
                      <Tick />
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="mt-5 max-w-[820px] text-[14px] leading-[1.7] text-muted">{storage.supply}</p>
        </Container>
      </section>

      {/* 4 ─ SAFETY */}
      <section id="safety" className="scroll-mt-32 bg-[#f6f7fa] py-14">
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
            <Icon name="shield" className="text-[40px] text-brand" />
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

      {/* 5 ─ RAILWAY APPROVALS */}
      <section id="approvals" className="scroll-mt-32 py-14">
        <Container>
          <SectionHead eyebrow={approvals.eyebrow} title={approvals.title} text={approvals.text} />
          <figure className="mb-6 overflow-hidden rounded-2xl border border-line bg-white shadow-card">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={approvals.image} alt={approvals.imageAlt} className="h-[240px] w-full object-cover max-[620px]:h-[170px]" loading="lazy" />
          </figure>
          <div className="grid grid-cols-4 gap-5 max-[1020px]:grid-cols-2 max-[520px]:grid-cols-1">
            {approvals.items.map((s) => (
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
            {approvals.badges.map((b) => (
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

      {/* 6 ─ PILOT-TO-FLEET PROCESS */}
      <section id="process" className="scroll-mt-32 bg-[#f6f7fa] py-14">
        <Container>
          <SectionHead eyebrow={process.eyebrow} title={process.title} text={process.text} />
          <figure className="mb-6 overflow-hidden rounded-2xl border border-line bg-white shadow-card">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={process.image} alt={process.imageAlt} className="h-[240px] w-full object-cover max-[620px]:h-[170px]" loading="lazy" />
          </figure>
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

      {/* 7 ─ CASE STUDY */}
      <section id="case" className="scroll-mt-32 py-14">
        <Container>
          <SectionHead eyebrow={caseStudy.eyebrow} title={caseStudy.title} text={caseStudy.text} />
          <div className="grid grid-cols-[1.1fr_1fr] items-stretch gap-6 max-[1020px]:grid-cols-1">
            <figure className="overflow-hidden rounded-2xl border border-line bg-white shadow-card">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={caseStudy.image} alt={caseStudy.imageAlt} className="h-full min-h-[280px] w-full object-cover" loading="lazy" />
            </figure>
            <div className="grid grid-cols-2 gap-4 max-[520px]:grid-cols-1">
              {caseStudy.metrics.map((m) => (
                <div key={m.label} className="rounded-card border border-line bg-white p-5 shadow-card">
                  <b className="block text-[24px] leading-[1.15] font-extrabold text-brand">{m.value}</b>
                  <span className="text-[13px] leading-[1.4] text-muted">{m.label}</span>
                </div>
              ))}
              <blockquote className="col-span-2 rounded-2xl bg-[#1e2a3a] p-6 text-white max-[520px]:col-span-1">
                <p className="text-[15px] leading-[1.55] text-white/95">“{caseStudy.quote.text}”</p>
                <footer className="mt-3 text-[12.5px] font-semibold text-white/70">— {caseStudy.quote.attribution}</footer>
              </blockquote>
            </div>
          </div>
        </Container>
      </section>


  {/* 9 ─ KIT COMPONENTS USED (grouped) */}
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
              <Icon name="train" className="text-[58px] text-white/90" />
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