import AppLink from "@/components/ui/AppLink";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import Icon, { type IconName } from "@/components/ui/Icon";
import PageHero from "@/components/ui/PageHero";
import { pageMetadata as seoMetadata } from "@/lib/seo";

export const metadata = seoMetadata("/technology");

/* ───────────────────────── CONTENT (edit text here) ───────────────────────── */

type TitlePart = { text: string; accent?: boolean };

const content = {
  hero: {
    eyebrow: "Technology",
    title: "Precision Fuel Control, Built In",
    text: "MPFI with closed-loop control, ECU-based engine protection and full OBD-II diagnostics — the control layer that makes every green-fuel retrofit precise, safe and verifiable.",
  },

  toc: [
    { label: "Overview", href: "#overview" },
    { label: "MPFI & Closed Loop", href: "#mpfi" },
    { label: "Air-Fuel Ratio", href: "#afr" },
    { label: "Engine Protection", href: "#protection" },
    { label: "OBD-II", href: "#obd" },
    { label: "System Diagram", href: "#diagram" },
    { label: "FAQs", href: "#faqs" },
  ],

  overview: {
    eyebrow: "Technology overview",
    title: [{ text: "Surgical combustion " }, { text: "precision", accent: true }] as TitlePart[],
    text: "Four control systems work as one: MPFI meters fuel precisely at each cylinder, closed-loop feedback keeps the air-fuel ratio at ideal, the ECU shields the engine from heat and over-speed, and OBD-II makes everything observable and compliant.",
    image: "/images/technology/overview.jpg",
    imageAlt: "ECU control module on a CNG/LNG retrofit engine",
    pillars: [
      { icon: "fuel" as IconName, title: "MPFI", text: "Multi-point injection — one injector per cylinder, timed to the millisecond.", href: "#mpfi" },
      { icon: "target" as IconName, title: "Closed Loop", text: "Live O₂ sensor feedback constantly trims the air-fuel ratio to ideal.", href: "#afr" },
      { icon: "shield" as IconName, title: "Protection", text: "Overheating, over-speed and road-speed limits enforced by the ECU.", href: "#protection" },
      { icon: "chart" as IconName, title: "OBD-II", text: "Real-time diagnostics, fault codes and compliance-ready reporting.", href: "#obd" },
    ],
  },

  mpfi: {
    eyebrow: "MPFI & Closed Loop Control",
    title: [{ text: "Precision at " }, { text: "every cylinder", accent: true }] as TitlePart[],
    text: "The implementation of MPFI and closed-loop fuel control allows for surgical combustion precision. By maintaining an ideal air-fuel ratio through continuous sensor feedback, the system maximises energy extraction from green fuels while minimising tailpipe emissions and preventing engine stress.",
    image: "/images/technology/mpfi.jpg",
    imageAlt: "Multi-point fuel injection rail with one injector per cylinder",
    points: [
      "One injector per cylinder — fuel is metered at the intake port, not mixed far upstream.",
      "Injection timing and duration are computed per cylinder, per cycle, by the ECU.",
      "Closed-loop trimming corrects for fuel-quality variation, altitude and engine wear.",
      "Result: maximum energy extraction from CNG/LNG, minimum emissions, less engine stress.",
    ],
    /* small visual: cylinders with injectors */
    cylinders: 6,
  },

  afr: {
    eyebrow: "Closed-loop air-fuel ratio",
    title: [{ text: "Always on the " }, { text: "ideal ratio", accent: true }] as TitlePart[],
    text: "An oxygen sensor in the exhaust reports the actual ratio; the ECU compares it with the target and trims injection pulse width — many times per second. The result is stable, self-correcting combustion.",
    /* graph: target line + trim band */
    targetLabel: "Target ratio",
    leanLabel: "Lean",
    richLabel: "Rich",
    bands: [
      { label: "Cold start / warm-up", value: "open loop", tone: "text-muted" },
      { label: "Steady cruise", value: "closed loop — ideal", tone: "text-brand" },
      { label: "High load", value: "closed loop — enriched", tone: "text-[#0f5c2e]" },
    ],
  },

  protection: {
    eyebrow: "Engine protection & speed governance",
    title: [{ text: "Operational safety " }, { text: "by design", accent: true }] as TitlePart[],
    text: "Operational safety is prioritised through ECU-integrated overheating and over-speed protection protocols. Additionally, the ECU-controlled road speed limiters safeguard the asset from mechanical abuse and ensure operator compliance with safety standards, reducing the risk of catastrophic failure.",
    image: "/images/technology/protection.jpg",
    imageAlt: "ECU monitoring engine temperature and speed",
    /* visual: protective guards as cards with limit values */
    guards: [
      { icon: "flame" as IconName, title: "Overheating protection", trigger: "Coolant / oil temperature threshold", action: "Derate → warn → safe shutdown" },
      { icon: "cog" as IconName, title: "Over-speed protection", trigger: "Engine RPM ceiling", action: "Cut fuel / limit torque" },
      { icon: "road" as IconName, title: "Road speed limiter", trigger: "Vehicle speed set-point", action: "ECU-enforced speed cap" },
      { icon: "shield" as IconName, title: "Compliance", trigger: "Continuous monitoring", action: "Operator-safe, asset-safe" },
    ],
    note: "Each guard is configurable per asset, with thresholds and actions set during commissioning and locked against tampering.",
  },

  obd: {
    eyebrow: "On-Board Diagnostics (OBD-II)",
    title: [{ text: "Everything " }, { text: "observable", accent: true }] as TitlePart[],
    text: "Full OBD-II functionality provides a sophisticated interface for maintenance and regulatory validation. This real-time diagnostic capability lets fleet managers monitor engine health proactively — ensuring continuous compliance with emission standards and reducing unscheduled downtime.",
    image: "/images/technology/obd.jpg",
    imageAlt: "OBD-II diagnostic dashboard on a fleet manager's screen",
    /* mock dashboard tiles */
    tiles: [
      { icon: "gauge" as IconName, label: "Live engine data", value: "RPM · load · AFR", tone: "bg-brand-soft text-brand" },
      { icon: "alert" as IconName, label: "Active fault codes", value: "0 active · 2 stored", tone: "bg-[#fff4e5] text-[#b26a00]" },
      { icon: "leaf" as IconName, label: "Emissions status", value: "within limits", tone: "bg-leaf-soft text-leaf" },
      { icon: "clock" as IconName, label: "Readiness monitors", value: "all complete", tone: "bg-[#eaf3ff] text-[#1f6fd0]" },
    ],
    benefits: [
      "Real-time engine health for proactive maintenance",
      "Fault codes with freeze-frame context for fast diagnosis",
      "Emission-readiness status for regulatory validation",
      "Fewer surprise breakdowns — lower unscheduled downtime",
    ],
  },

  diagram: {
    eyebrow: "System diagram",
    title: [{ text: "One ECU, " }, { text: "one control loop", accent: true }] as TitlePart[],
    text: "Sensors in, ECU decides, actuators act — and the loop closes every few milliseconds.",
    image: "/images/technology/diagram.jpg",
    imageAlt: "Diagram of the ECU control loop: sensors, ECU, actuators",
    flow: [
      { icon: "gauge" as IconName, title: "Sensors", text: "Air-fuel, O₂, temperature, speed, RPM" },
      { icon: "cpu" as IconName, title: "ECU", text: "MPFI timing, closed-loop trim, protection" },
      { icon: "fuel" as IconName, title: "Actuators", text: "Injectors, ignition, speed limiter" },
      { icon: "chart" as IconName, title: "OBD-II", text: "Diagnostics, faults, compliance data" },
    ],
  },

  faq: {
    eyebrow: "FAQs",
    title: ["Frequently", "Asked Questions"],
    text: "Quick answers on MPFI, closed-loop control, protection and OBD-II.",
    items: [
      { q: "What is MPFI and why does it matter for a retrofit?", a: "Multi-Point Fuel Injection places one injector per cylinder at the intake port, so fuel is metered precisely where and when it's needed. Compared with a central mixer, this gives tighter air-fuel control, better efficiency and lower emissions — especially important when running CNG/LNG." },
      { q: "What does 'closed loop' mean?", a: "The ECU reads an oxygen sensor in the exhaust, compares the actual air-fuel ratio with the target, and continuously trims injection to close the gap. It's a self-correcting loop, so the engine stays at the ideal ratio even as fuel quality, altitude or engine condition change." },
      { q: "How does the engine protection work?", a: "The ECU watches coolant/oil temperature and engine speed. If a threshold is crossed it derates the engine, warns the operator and — if necessary — performs a safe shutdown. A separate road-speed limiter caps vehicle speed to a configured set-point." },
      { q: "Is OBD-II useful for compliance?", a: "Yes. OBD-II reports emission-readiness monitors and fault codes, so you can show regulatory compliance and catch issues before they become failures. It also cuts diagnosis time when a fault does occur." },
      { q: "Can the protection thresholds be changed?", a: "They're configured per asset during commissioning and locked against unauthorised tampering. Any change goes through the calibration process." },
      { q: "Does this apply to all retrofit fuels?", a: "Yes — MPFI, closed-loop control, protection and OBD-II are part of the control layer used across CNG, LNG and dual-fuel retrofits. The specific injectors, sensors and calibration vary by engine." },
    ],
  },

  cta: {
    title: ["Want this control layer", "on your fleet?"],
    text: "Tell us about your engines and routes — we'll spec the right MPFI, protection and diagnostics package.",
    button: { label: "Talk to Our Experts", href: "/contact" },
    more: { label: "See retrofit solutions", href: "/retrofit-solutions" },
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

export default function TechnologyPage() {
  const { hero, toc, overview, mpfi, afr, protection, obd, diagram, faq, cta } = content;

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

      {/* 1 ─ OVERVIEW */}
      <section id="overview" className="scroll-mt-32 py-14">
        <Container className="grid grid-cols-[1.1fr_1fr] items-center gap-10 max-[1020px]:grid-cols-1">
          <div>
            <Eyebrow>{overview.eyebrow}</Eyebrow>
            <h2 className="mt-3 mb-3 text-[clamp(28px,3.4vw,40px)] leading-[1.12] font-extrabold">
              <AccentTitle parts={overview.title} />
            </h2>
            <p className="max-w-[560px] text-[14.5px] leading-[1.7] text-muted">{overview.text}</p>
          </div>
          <figure className="overflow-hidden rounded-card border border-line bg-white shadow-card">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={overview.image} alt={overview.imageAlt} className="h-[260px] w-full object-cover" loading="lazy" />
          </figure>
        </Container>
        <Container className="mt-8 grid grid-cols-4 gap-4 max-[1020px]:grid-cols-2 max-[520px]:grid-cols-1">
          {overview.pillars.map((p) => (
            <AppLink key={p.title} href={p.href} className="group rounded-card border border-line bg-white p-5 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-brand">
              <span className="mb-3 grid size-12 place-items-center rounded-full bg-brand-soft text-[24px] text-brand">
                <Icon name={p.icon} />
              </span>
              <h3 className="mb-1 text-[17px]">{p.title}</h3>
              <p className="text-[13px] leading-[1.5] text-muted">{p.text}</p>
              <span className="mt-3 inline-flex items-center gap-1.5 text-[12.5px] font-bold text-brand">
                Learn more <Icon name="arrow" />
              </span>
            </AppLink>
          ))}
        </Container>
      </section>

      {/* 2 ─ MPFI & CLOSED LOOP */}
      <section id="mpfi" className="scroll-mt-32 bg-[#f6f7fa] py-14">
        <Container>
          <SectionHead eyebrow={mpfi.eyebrow} title={mpfi.title} text={mpfi.text} />
          <figure className="mb-6 overflow-hidden rounded-2xl border border-line bg-white shadow-card">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={mpfi.image} alt={mpfi.imageAlt} className="h-[260px] w-full object-cover max-[620px]:h-[180px]" loading="lazy" />
          </figure>

          <div className="grid grid-cols-[1.2fr_1fr] items-start gap-6 max-[1020px]:grid-cols-1">
            {/* graphical: cylinder row with injectors */}
            <div className="rounded-2xl border border-line bg-white p-6 shadow-card">
              <div className="mb-4 flex items-center gap-3">
                <Icon name="fuel" className="text-[26px] text-brand" />
                <h3 className="text-[18px]">One injector per cylinder</h3>
              </div>
              <div className="grid gap-3" style={{ gridTemplateColumns: `repeat(${mpfi.cylinders}, minmax(0,1fr))` }}>
                {Array.from({ length: mpfi.cylinders }).map((_, i) => (
                  <div key={i} className="flex flex-col items-center gap-2">
                    <span className="grid size-8 place-items-center rounded-full bg-brand-soft text-[14px] font-extrabold text-brand">
                      <Icon name="fuel" />
                    </span>
                    <div className="h-20 w-full rounded-md border border-line bg-[linear-gradient(180deg,#fafbfd,#eef2f7)]" />
                    <span className="text-[11.5px] font-semibold text-muted">Cyl {i + 1}</span>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-[12.5px] leading-[1.5] text-muted">
                Fuel is injected at each intake port, individually timed by the ECU — not mixed far upstream.
              </p>
            </div>

            <ul className="grid gap-3 rounded-2xl border border-line bg-white p-6 shadow-card">
              {mpfi.points.map((p) => (
                <li key={p} className="flex gap-2.5 text-[13.5px] leading-[1.5] text-ink">
                  <Tick />
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* 3 ─ AIR-FUEL RATIO */}
      <section id="afr" className="scroll-mt-32 py-14">
        <Container>
          <SectionHead eyebrow={afr.eyebrow} title={afr.title} text={afr.text} />

          <div className="grid grid-cols-[1fr_1fr] items-stretch gap-6 max-[1020px]:grid-cols-1">
            {/* graphical: rich ← target → lean scale */}
            <div className="rounded-2xl border border-line bg-white p-6 shadow-card">
              <div className="mb-6 flex items-center justify-between text-[12.5px] font-semibold text-muted">
                <span className="text-brand">{afr.richLabel}</span>
                <span className="text-navy">{afr.targetLabel}</span>
                <span className="text-brand">{afr.leanLabel}</span>
              </div>

              {/* bar with target notch and green trim band */}
              <div className="relative h-10 w-full overflow-hidden rounded-full bg-[linear-gradient(90deg,#e1061c_0%,#f5a524_30%,#2ecc71_50%,#f5a524_70%,#1f6fd0_100%)]">
                <span className="absolute inset-y-0 left-1/2 w-1 -translate-x-1/2 bg-white/80" />
                <span className="absolute inset-y-1 left-[44%] w-[12%] rounded-full bg-white/40 ring-1 ring-white/70" />
              </div>

              <div className="mt-5 grid gap-2.5">
                {afr.bands.map((b) => (
                  <div key={b.label} className="flex items-center justify-between rounded-lg border border-line bg-[#fafbfd] px-3.5 py-2">
                    <span className="text-[13px] font-semibold text-navy">{b.label}</span>
                    <span className={`text-[12.5px] font-bold ${b.tone}`}>{b.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* textual loop explanation */}
            <div className="grid gap-3 rounded-2xl border border-line bg-white p-6 shadow-card">
              {[
                { icon: "gauge" as IconName, title: "Sense", text: "The O₂ sensor reads the actual exhaust ratio." },
                { icon: "cpu" as IconName, title: "Compare", text: "The ECU compares actual with the ideal target." },
                { icon: "fuel" as IconName, title: "Trim", text: "Injection pulse width is adjusted — many times per second." },
                { icon: "leaf" as IconName, title: "Result", text: "Stable ideal ratio, lower emissions, less engine stress." },
              ].map((s) => (
                <div key={s.title} className="flex items-start gap-3 rounded-lg bg-[#fafbfd] p-3.5">
                  <span className="grid size-10 flex-none place-items-center rounded-full bg-brand-soft text-[20px] text-brand">
                    <Icon name={s.icon} />
                  </span>
                  <div>
                    <b className="block text-[14px] text-navy">{s.title}</b>
                    <span className="text-[13px] leading-[1.45] text-muted">{s.text}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* 4 ─ ENGINE PROTECTION */}
      <section id="protection" className="scroll-mt-32 bg-[#f6f7fa] py-14">
        <Container>
          <SectionHead eyebrow={protection.eyebrow} title={protection.title} text={protection.text} />
          <figure className="mb-6 overflow-hidden rounded-2xl border border-line bg-white shadow-card">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={protection.image} alt={protection.imageAlt} className="h-[240px] w-full object-cover max-[620px]:h-[170px]" loading="lazy" />
          </figure>

          <div className="grid grid-cols-4 gap-5 max-[1020px]:grid-cols-2 max-[520px]:grid-cols-1">
            {protection.guards.map((g) => (
              <div key={g.title} className="rounded-card border border-line bg-white p-5 shadow-card">
                <span className="mb-3 grid size-12 place-items-center rounded-full bg-brand-soft text-[24px] text-brand">
                  <Icon name={g.icon} />
                </span>
                <h3 className="mb-2 text-[16px]">{g.title}</h3>
                <dl className="grid gap-1.5 text-[12.5px] leading-[1.45]">
                  <div>
                    <dt className="font-semibold text-muted">Trigger</dt>
                    <dd className="text-ink">{g.trigger}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-muted">ECU action</dt>
                    <dd className="text-ink">{g.action}</dd>
                  </div>
                </dl>
              </div>
            ))}
          </div>
          <p className="mt-5 max-w-[820px] text-[13.5px] leading-[1.6] text-muted">{protection.note}</p>
        </Container>
      </section>

      {/* 5 ─ OBD-II */}
      <section id="obd" className="scroll-mt-32 py-14">
        <Container>
          <SectionHead eyebrow={obd.eyebrow} title={obd.title} text={obd.text} />
          <figure className="mb-6 overflow-hidden rounded-2xl border border-line bg-white shadow-card">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={obd.image} alt={obd.imageAlt} className="h-[240px] w-full object-cover max-[620px]:h-[170px]" loading="lazy" />
          </figure>

          <div className="grid grid-cols-[1.1fr_1fr] items-stretch gap-6 max-[1020px]:grid-cols-1">
            {/* mock dashboard */}
            <div className="rounded-2xl border border-line bg-[#0f172a] p-6 text-white shadow-card">
              <div className="mb-4 flex items-center gap-2">
                <span className="size-2.5 rounded-full bg-[#2ecc71]" />
                <span className="size-2.5 rounded-full bg-[#f5a524]" />
                <span className="size-2.5 rounded-full bg-[#e1061c]" />
                <span className="ml-2 text-[12px] font-semibold uppercase tracking-[.08em] text-white/60">Live diagnostics</span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {obd.tiles.map((t) => (
                  <div key={t.label} className="rounded-xl bg-white/5 p-4 ring-1 ring-white/10">
                    <span className={`mb-2 grid size-9 place-items-center rounded-lg text-[18px] ${t.tone}`}>
                      <Icon name={t.icon} />
                    </span>
                    <b className="block text-[13px] text-white">{t.label}</b>
                    <span className="text-[12px] text-white/70">{t.value}</span>
                  </div>
                ))}
              </div>
            </div>

            <ul className="grid gap-3 rounded-2xl border border-line bg-white p-6 shadow-card">
              {obd.benefits.map((b) => (
                <li key={b} className="flex gap-2.5 text-[13.5px] leading-[1.5] text-ink">
                  <Tick />
                  {b}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* 6 ─ SYSTEM DIAGRAM */}
      <section id="diagram" className="scroll-mt-32 bg-[#f6f7fa] py-14">
        <Container>
          <SectionHead eyebrow={diagram.eyebrow} title={diagram.title} text={diagram.text} />
          <figure className="mb-6 overflow-hidden rounded-2xl border border-line bg-white shadow-card">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={diagram.image} alt={diagram.imageAlt} className="h-[240px] w-full object-cover max-[620px]:h-[170px]" loading="lazy" />
          </figure>

          <div className="rounded-2xl border border-line bg-white p-6 shadow-card">
            <div className="flex items-stretch gap-3 max-[900px]:flex-col">
              {diagram.flow.map((n, i) => (
                <div key={n.title} className="contents">
                  <div className="flex flex-1 flex-col items-center rounded-xl border border-line bg-[#fafbfd] px-4 py-5 text-center">
                    <span className="mb-2 grid size-14 place-items-center rounded-full bg-brand-soft text-[28px] text-brand">
                      <Icon name={n.icon} />
                    </span>
                    <b className="text-[15px] text-navy">{n.title}</b>
                    <span className="mt-1 text-[12.5px] leading-[1.45] text-muted">{n.text}</span>
                  </div>
                  {i < diagram.flow.length - 1 && <Connector />}
                </div>
              ))}
            </div>
            {/* return loop hint */}
            <div className="mt-4 flex items-center justify-center gap-2 text-[12px] font-semibold text-brand">
              <Icon name="reset" />
              Feedback loops every few milliseconds
            </div>
          </div>
        </Container>
      </section>

      {/* 7 ─ FAQs */}
      <section id="faqs" className="scroll-mt-32 py-14">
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
              <Icon name="cpu" className="text-[58px] text-white/90" />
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