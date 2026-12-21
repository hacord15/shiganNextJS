import AppLink from "@/components/ui/AppLink";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import Icon, { type IconName } from "@/components/ui/Icon";
import PageHero from "@/components/ui/PageHero";
import { pageMetadata as seoMetadata } from "@/lib/seo";
import { getImage } from "@/lib/images";

export const metadata = seoMetadata("/retrofit-solutions/gensets");

/* ───────────────────────── CONTENT ───────────────────────── */

type TitlePart = { text: string; accent?: boolean };

const content = {
  hero: {
    eyebrow: "Retrofitting · Gensets",
    title: "Mono-Fuel & Dual-Fuel Gensets",
    text: "Cut fuel cost and emissions on your backup or prime-power generators — with full diesel fallback and compliance-ready operation.",
  },

  toc: [
    { label: "Compare", href: "#compare" },
    { label: "Selector", href: "#selector" },
    { label: "Capacity", href: "#capacity" },
    { label: "Savings", href: "#savings" },
    { label: "Compliance", href: "#compliance" },
    { label: "Process", href: "#process" },
    { label: "Fire safety", href: "#fire-pair" },
    { label: "Kit components", href: "#kit" },
  ],

  compare: {
    eyebrow: "Mono vs dual fuel",
    title: [{ text: "Two systems, " }, { text: "two duty cycles", accent: true }] as TitlePart[],
    text: "Dual-fuel keeps diesel as a fallback — ideal for backup power and sites with uncertain gas supply. Mono-fuel runs purely on gas — ideal for prime-power sites with reliable gas supply.",
    mono: {
      title: "Mono-fuel (gas only)",
      points: [
        "Runs entirely on CNG / LNG",
        "Highest fuel-cost saving potential",
        "Simpler operation — one fuel",
        "Needs reliable gas supply on site",
      ],
    },
    dual: {
      title: "Dual-fuel (diesel + gas)",
      points: [
        "Gas displaces a large share of diesel",
        "Instant switch to 100% diesel",
        "Minimal changes to the original engine",
        "Best for backup power and mixed sites",
      ],
    },
  },

  selector: {
    eyebrow: "Which system fits you?",
    title: [{ text: "Pick your " }, { text: "duty cycle", accent: true }] as TitlePart[],
    text: "Select the option that best describes how your generator runs. The recommendation updates based on your answer.",
    /* pure-CSS selector using native radio inputs — no client JS */
    options: [
      {
        id: "backup",
        icon: "clock" as IconName,
        label: "Standby / backup power",
        hint: "Runs only during outages or peak shaving",
        recommended: "Dual-fuel",
        reason: "Keeps 100% diesel fallback for reliability, and displaces diesel with gas whenever the site has gas supply.",
      },
      {
        id: "prime",
        icon: "bolt" as IconName,
        label: "Prime power (continuous)",
        hint: "Runs as the main power source",
        recommended: "Mono-fuel",
        reason: "Maximises fuel savings on continuous run-hours — best when the site has reliable CNG or LNG supply.",
      },
      {
        id: "mixed",
        icon: "reset" as IconName,
        label: "Mixed duty (standby + prime)",
        hint: "Runs often, but must stay diesel-ready",
        recommended: "Dual-fuel",
        reason: "Dual-fuel gives the highest flexibility — gas savings during normal runs, diesel fallback when gas is unavailable.",
      },
    ],
  },

  capacity: {
    eyebrow: "kVA capacity range",
    title: [{ text: "Built for " }, { text: "industrial gensets", accent: true }] as TitlePart[],
    text: "Retrofit kits are engineered across a broad range of industrial gensets — from standby units for facilities to prime-power sets on remote sites.",
    ranges: [
      { range: "50 – 250 kVA", use: "Facilities, retail, telecom backup", tone: "border-[#d9edd3] bg-[#f3fbf0]" },
      { range: "250 – 750 kVA", use: "Industrial plants, data centres, hospitals", tone: "border-[#e2e9f6] bg-[#f4f7fd]" },
      { range: "750 – 2,000+ kVA", use: "Large industrial and prime-power sites", tone: "border-[#f6d3d0] bg-[#fdf1ef]" },
    ],
    note: "Exact capacity depends on engine make/model and gas supply. Share your genset nameplate and we'll confirm the retrofit kit.",
  },

  savings: {
    eyebrow: "Savings estimate",
    title: [{ text: "What you could " }, { text: "save", accent: true }] as TitlePart[],
    text: "Typical savings depend on run-hours, load profile and the price gap between diesel and gas.",
    items: [
      { value: "25–35%", label: "lower fuel cost on gas share", icon: "coins" as IconName },
      { value: "10%", label: "fuel efficiency improvement", icon: "chart" as IconName },
      { value: "Rapid", label: "payback for high-run-hour sites", icon: "clock" as IconName },
      { value: "Lower", label: "carbon and particulate emissions", icon: "leaf" as IconName },
    ],
    placeholderTitle: "Genset Savings Calculator",
    placeholderText: "Connect this block to your SavingsCalculator with genset run-hours and fuel data — or link to the full calculator.",
    cta: { label: "Open full calculator", href: "/calculator" },
  },

  compliance: {
    eyebrow: "Emission & noise compliance",
    title: [{ text: "Cleaner " }, { text: "and quieter", accent: true }] as TitlePart[],
    text: "Gas operation reduces NOₓ, particulate matter and CO₂ — and can also lower perceived engine noise. Retrofits are engineered to meet applicable emission and noise norms for your site.",
    items: [
      { icon: "leaf" as IconName, title: "Lower emissions", text: "Gas operation cuts NOₓ, PM and CO₂ compared with diesel." },
      { icon: "cloud" as IconName, title: "Noise reduction", text: "Gas combustion can lower perceived noise — helps near residential or urban sites." },
      { icon: "shield" as IconName, title: "Standards alignment", text: "System engineered to applicable emission norms for gensets on your site." },
      { icon: "clipboardCheck" as IconName, title: "Documentation", text: "Compliance and certification support through commissioning." },
    ],
    badges: ["Lower NOₓ & PM", "Lower CO₂", "Quieter operation", "Standards-aligned"],
  },

  process: {
    eyebrow: "Process",
    title: [{ text: "From assessment to " }, { text: "commissioning", accent: true }] as TitlePart[],
    text: "A four-step rollout designed around site continuity — without disrupting power availability.",
    steps: [
      { icon: "search" as IconName, title: "1. Assessment", text: "Genset model, run-hours, load profile, gas supply and site layout reviewed.", image: getImage("genset.step.assess").src },
      { icon: "wrench" as IconName, title: "2. Kit fitment", text: "Gas train, mixer/injectors, controller and safety systems installed.", image: getImage("genset.step.fitment").src },
      { icon: "clipboardList" as IconName, title: "3. Commissioning", text: "Calibration, leak test, load test and diesel-fallback verification.", image: getImage("genset.step.commissioning").src },
      { icon: "headset" as IconName, title: "4. Support", text: "Operator training, periodic check-ups and service support.", image: getImage("genset.step.support").src },
    ],
  },

  firePair: {
    eyebrow: "Pair with fire protection",
    title: [{ text: "Add " }, { text: "fire detection & suppression", accent: true }] as TitlePart[],
    text: "Genset rooms are high-risk spaces. Pair your retrofit with a certified fire detection and suppression system — engineered for the same site.",
    image: getImage("genset.fire"),
    items: [
      { icon: "alert" as IconName, title: "Early detection", text: "Smoke, heat and gas detection in the genset room." },
      { icon: "flame" as IconName, title: "Automatic suppression", text: "Clean-agent or water-mist suppression designed for genset rooms." },
      { icon: "shield" as IconName, title: "Compliance-ready", text: "Designed to applicable fire safety standards for your site." },
    ],
    cta: { label: "Explore fire protection", href: "/fire-safety" },
  },

  kit: {
    eyebrow: "Kit components used",
    title: [{ text: "Everything in the " }, { text: "kit", accent: true }] as TitlePart[],
    text: "Seven component groups work together as one genset retrofit system.",
    image: getImage("genset.kit"),
    groups: [
      {
        label: "Gas supply",
        tone: "bg-brand-soft text-brand",
        items: [
          { icon: "cylinder" as IconName, name: "Gas cylinder / skid connection", text: "CNG cascade / LNG tank or site gas skid connection.", image: getImage("genset.kit.storage").src },
        ],
      },
      {
        label: "Gas train",
        tone: "bg-[#eaf3ff] text-[#1f6fd0]",
        items: [
          { icon: "gauge" as IconName, name: "Gas train — filter, regulator, solenoid valves", text: "Filters particulates, steps pressure down and isolates gas safely.", image: getImage("genset.kit.gastrain").src },
        ],
      },
      {
        label: "Engine & control",
        tone: "bg-leaf-soft text-leaf",
        items: [
          { icon: "fuel" as IconName, name: "Gas mixer / injectors", text: "Meters gas into the engine alongside diesel.", image: getImage("genset.kit.mixer").src },
          { icon: "cpu" as IconName, name: "Dual-fuel controller", text: "Balances gas/diesel mix and manages instant fallback.", image: getImage("genset.kit.controller").src },
          { icon: "cog" as IconName, name: "Governor interface", text: "Interfaces with the engine governor to keep speed/frequency stable under gas operation.", image: getImage("genset.kit.governor").src },
        ],
      },
      {
        label: "Safety",
        tone: "bg-[#fff4e5] text-[#b26a00]",
        items: [
          { icon: "alert" as IconName, name: "Gas detector", text: "Detects gas leaks in the genset room and triggers isolation.", image: getImage("genset.kit.detector").src },
        ],
      },
    ],
  },

  cta: {
    title: ["Ready to cut genset", "fuel cost?"],
    text: "Tell us about your gensets, run-hours and gas supply — we'll outline the right mono or dual-fuel path.",
    button: { label: "Talk to Our Experts", href: "/contact" },
    more: { label: "See all retrofit options", href: "/retrofit-solutions" },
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

export default function GensetsRetrofitPage() {
  const { hero, toc, compare, selector, capacity, savings, compliance, process, firePair, kit, cta } = content;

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

      {/* 1 ─ MONO VS DUAL COMPARE */}
      <section id="compare" className="scroll-mt-32 py-14">
        <Container>
          <SectionHead eyebrow={compare.eyebrow} title={compare.title} text={compare.text} />
          <div className="grid grid-cols-2 gap-5 max-[900px]:grid-cols-1">
            <div className="rounded-2xl border border-[#d9edd3] bg-[linear-gradient(135deg,#e8f6e2,#f6fbf3)] p-6 shadow-card">
              <div className="mb-3 flex items-center gap-3">
                <Icon name="leaf" className="text-[34px] text-[#0f5c2e]" />
                <h3 className="text-[20px] text-[#0f5c2e]">{compare.mono.title}</h3>
              </div>
              <ul className="grid gap-2.5">
                {compare.mono.points.map((p) => (
                  <li key={p} className="flex gap-2.5 text-[13.5px] leading-[1.4] text-ink">
                    <Tick />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-[#f6d3d0] bg-[linear-gradient(135deg,#fdeceb,#fff6f5)] p-6 shadow-card">
              <div className="mb-3 flex items-center gap-3">
                <Icon name="fuel" className="text-[34px] text-brand" />
                <h3 className="text-[20px] text-brand">{compare.dual.title}</h3>
              </div>
              <ul className="grid gap-2.5">
                {compare.dual.points.map((p) => (
                  <li key={p} className="flex gap-2.5 text-[13.5px] leading-[1.4] text-ink">
                    <Tick />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {/* 2 ─ WHICH SYSTEM FITS YOU (SELECTOR) */}
      <section id="selector" className="scroll-mt-32 bg-[#f6f7fa] py-14">
        <Container>
          <SectionHead eyebrow={selector.eyebrow} title={selector.title} text={selector.text} />
          <div className="grid grid-cols-3 gap-5 max-[1020px]:grid-cols-1">
            {selector.options.map((o) => (
              <div
                key={o.id}
                className="flex flex-col rounded-2xl border border-line bg-white p-6 shadow-card"
              >
                <span className="mb-3 grid size-12 place-items-center rounded-full bg-brand-soft text-[24px] text-brand">
                  <Icon name={o.icon} />
                </span>
                <h3 className="mb-1 text-[18px] font-extrabold text-navy">{o.label}</h3>
                <p className="mb-4 text-[13px] leading-[1.55] text-muted">{o.hint}</p>
                <div className="mt-auto rounded-xl border border-line bg-[#f6f7fa] p-4">
                  <span className="mb-1 block text-[11.5px] font-bold uppercase tracking-[.08em] text-muted">
                    Recommended
                  </span>
                  <b className="block text-[17px] font-extrabold text-brand">{o.recommended}</b>
                  <p className="mt-2 text-[12.5px] leading-[1.5] text-muted">{o.reason}</p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 3 ─ kVA CAPACITY RANGE */}
      <section id="capacity" className="scroll-mt-32 py-14">
        <Container>
          <SectionHead eyebrow={capacity.eyebrow} title={capacity.title} text={capacity.text} />
          <div className="grid grid-cols-3 gap-5 max-[1020px]:grid-cols-1">
            {capacity.ranges.map((r) => (
              <div key={r.range} className={`rounded-2xl border p-6 shadow-card ${r.tone}`}>
                <b className="block text-[28px] leading-[1.1] font-extrabold text-navy">{r.range}</b>
                <span className="mt-2 block text-[13.5px] leading-[1.5] text-muted">{r.use}</span>
              </div>
            ))}
          </div>
          <p className="mt-5 text-[13px] leading-[1.55] text-muted">{capacity.note}</p>
        </Container>
      </section>

      {/* 4 ─ SAVINGS ESTIMATE */}
      <section id="savings" className="scroll-mt-32 bg-[#f6f7fa] py-14">
        <Container>
          <SectionHead eyebrow={savings.eyebrow} title={savings.title} text={savings.text} />
          <div className="grid grid-cols-4 gap-4 max-[1020px]:grid-cols-2 max-[520px]:grid-cols-1 mb-6">
            {savings.items.map((s) => (
              <div key={s.label} className="rounded-2xl border border-line bg-white p-5 shadow-card">
                <span className="mb-3 grid size-12 place-items-center rounded-full bg-brand-soft text-[24px] text-brand">
                  <Icon name={s.icon} />
                </span>
                <b className="block text-[22px] leading-[1.15] font-extrabold text-brand">{s.value}</b>
                <span className="text-[13px] leading-[1.4] text-muted">{s.label}</span>
              </div>
            ))}
          </div>
          <div className="rounded-[20px] border border-line bg-white p-6 shadow-card text-center">
            <Icon name="calc" className="mx-auto mb-3 text-[42px] text-brand" />
            <h3 className="mb-2 text-[20px] font-bold text-navy">{savings.placeholderTitle}</h3>
            <p className="mx-auto mb-4 max-w-[480px] text-[13.5px] text-muted">{savings.placeholderText}</p>
            <Button href={savings.cta.href} variant="line">
              {savings.cta.label} <Icon name="arrow" />
            </Button>
          </div>
        </Container>
      </section>

      {/* 5 ─ EMISSION & NOISE COMPLIANCE */}
      <section id="compliance" className="scroll-mt-32 py-14">
        <Container>
          <SectionHead eyebrow={compliance.eyebrow} title={compliance.title} text={compliance.text} />
          <div className="grid grid-cols-4 gap-5 max-[1020px]:grid-cols-2 max-[520px]:grid-cols-1">
            {compliance.items.map((c) => (
              <div key={c.title} className="rounded-card border border-line bg-white p-5 shadow-card">
                <span className="mb-3 grid size-12 place-items-center rounded-full bg-brand-soft text-[24px] text-brand">
                  <Icon name={c.icon} />
                </span>
                <h3 className="mb-1.5 text-[16px]">{c.title}</h3>
                <p className="text-[13px] leading-[1.55] text-muted">{c.text}</p>
              </div>
            ))}
          </div>
          <div className="mt-5 flex flex-wrap items-center gap-x-8 gap-y-3 rounded-2xl bg-[#1e2a3a] px-7 py-5 text-white">
            <Icon name="shield" className="text-[40px] text-brand" />
            {compliance.badges.map((b) => (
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
          <ol className="grid grid-cols-4 gap-5 max-[900px]:grid-cols-2 max-[520px]:grid-cols-1">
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

      {/* 7 ─ PAIR WITH FIRE PROTECTION */}
      <section id="fire-pair" className="scroll-mt-32 py-14">
        <Container>
          <SectionHead eyebrow={firePair.eyebrow} title={firePair.title} text={firePair.text} />
          <div className="grid grid-cols-[1.1fr_1fr] items-stretch gap-6 max-[1020px]:grid-cols-1">
            <figure className="overflow-hidden rounded-2xl border border-line bg-white shadow-card">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={firePair.image.src} alt={firePair.image.alt} className="h-full min-h-[280px] w-full object-cover" loading="lazy" />
            </figure>
            <div className="flex flex-col gap-4">
              <div className="grid gap-3">
                {firePair.items.map((f) => (
                  <div key={f.title} className="flex items-start gap-3 rounded-2xl border border-line bg-white p-4 shadow-card">
                    <span className="grid size-10 flex-none place-items-center rounded-full bg-brand-soft text-[20px] text-brand">
                      <Icon name={f.icon} />
                    </span>
                    <div>
                      <b className="block text-[15px] text-navy">{f.title}</b>
                      <span className="text-[13px] leading-[1.5] text-muted">{f.text}</span>
                    </div>
                  </div>
                ))}
              </div>
              <Button href={firePair.cta.href} className="self-start">
                {firePair.cta.label} <Icon name="arrow" />
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {/* 8 ─ KIT COMPONENTS USED */}
      <section id="kit" className="scroll-mt-32 bg-[#f6f7fa] py-14">
        <Container>
          <SectionHead eyebrow={kit.eyebrow} title={kit.title} text={kit.text} />
          <figure className="mb-6 overflow-hidden rounded-2xl border border-line bg-white shadow-card">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={kit.image.src} alt={kit.image.alt} className="h-[240px] w-full object-cover max-[620px]:h-[170px]" loading="lazy" />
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

      {/* CTA band */}
      <section className="pt-2 pb-14">
        <Container>
          <div className="flex flex-wrap items-center gap-6 rounded-[22px] bg-[linear-gradient(100deg,#b80416,#e1061c_60%,#c4051a)] px-8 py-7 text-white shadow-[0_18px_40px_rgba(225,6,28,.28)] max-[900px]:justify-center max-[900px]:text-center">
            <div className="flex items-center gap-6 border-r border-white/30 pr-6 max-[900px]:border-0 max-[900px]:pr-0">
              <Icon name="generator" className="text-[58px] text-white/90" />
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