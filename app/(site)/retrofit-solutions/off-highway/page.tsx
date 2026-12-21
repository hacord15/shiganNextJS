import AppLink from "@/components/ui/AppLink";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import Icon, { type IconName } from "@/components/ui/Icon";
import PageHero from "@/components/ui/PageHero";
import { pageMetadata as seoMetadata } from "@/lib/seo";
import { getImage } from "@/lib/images";

export const metadata = seoMetadata("/retrofit-solutions/off-highway");

/* ───────────────────────── CONTENT ───────────────────────── */

type TitlePart = { text: string; accent?: boolean };

const content = {
  hero: {
    eyebrow: "Retrofitting · Off-Highway",
    title: "Dual-Fuel for Mining & Construction",
    text: "Cut diesel cost on dumpers, excavators, loaders and cranes — without losing power, torque or uptime.",
  },

  toc: [
    { label: "Diesel pain", href: "#pain" },
    { label: "Why dual fuel", href: "#why" },
    { label: "Equipment", href: "#equipment" },
    { label: "On-site gas", href: "#gas-supply" },
    { label: "Safety", href: "#safety" },
    // { label: "Savings", href: "#savings" },
    { label: "Process", href: "#process" },
    { label: "Kit components", href: "#kit" },
  ],

  pain: {
    eyebrow: "Diesel-cost pain & promise",
    title: [{ text: "Diesel is the biggest " }, { text: "operating cost", accent: true }, { text: " on site" }] as TitlePart[],
    text: "Off-highway equipment runs long hours under heavy load, so diesel dominates OpEx. Dual-fuel replaces a large share of that diesel with CNG or LNG — while keeping the original diesel system intact as a fallback.",
    image: getImage("offhighway.pain"),
    stats: [
      { value: "40–60%", label: "diesel typically displaced by gas" },
      { value: "Lower", label: "fuel cost per operating hour" },
      { value: "100%", label: "diesel fallback retained" },
      { value: "Same", label: "power and torque delivered" },
    ],
  },

  why: {
    eyebrow: "Why dual fuel",
    title: [{ text: "Power retained, " }, { text: "diesel optional", accent: true }] as TitlePart[],
    text: "Mining and construction equipment cannot afford downtime or power loss. Dual-fuel is designed to keep the machine doing its job — gas is used when available, diesel when it isn't.",
    image: getImage("offhighway.why"),
    points: [
      "No loss of power or torque under peak load.",
      "Instant switch back to 100% diesel — no downtime.",
      "Original diesel system stays intact for reliability.",
      "Reduces fuel pilferage and diesel dependence on remote sites.",
    ],
    quote: {
      text: "Retrofitting existing off-highway equipment is the fastest way to cut diesel spend without replacing the machine.",
      attribution: "Off-highway fleet engineering",
    },
  },

  equipment: {
    eyebrow: "Equipment supported",
    title: [{ text: "Built for " }, { text: "heavy-duty machines", accent: true }] as TitlePart[],
    text: "Dual-fuel conversion is engineered for high-hour, high-load equipment working in harsh environments.",
    image: getImage("offhighway.equipment"),
    items: [
      { icon: "truck" as IconName, title: "Dumpers", text: "Mining and haulage dumpers under continuous heavy load." },
      { icon: "excavator" as IconName, title: "Excavators", text: "Hydraulic excavators and earthmoving machines." },
      { icon: "truck" as IconName, title: "Loaders", text: "Wheel loaders and material-handling equipment." },
      { icon: "cog" as IconName, title: "Cranes", text: "Mobile and site cranes needing reliable peak torque." },
    ],
  },

  gasSupply: {
    eyebrow: "On-site gas supply",
    title: [{ text: "Gas where the " }, { text: "machine works", accent: true }] as TitlePart[],
    text: "Off-highway sites rarely sit next to a gas station. We plan the gas supply around your site layout, shift pattern and equipment fleet.",
    image: getImage("offhighway.gas-supply"),
    options: [
      {
        icon: "waypoints" as IconName,
        title: "CNG cascade",
        text: "High-pressure cylinders delivered to site or mounted on a service tender for safe refuelling.",
        bullets: ["Simple refuelling setup", "No vaporiser required", "Best where site access is limited"],
        tone: "bg-brand-soft text-brand",
      },
      {
        icon: "cylinder" as IconName,
        title: "LNG tank + vaporiser",
        text: "Cryogenic tank and vaporiser for high-energy-density storage on high-consumption sites.",
        bullets: ["Longer range per fill", "Higher energy density", "Needs vaporiser and LNG delivery"],
        tone: "bg-[#eaf3ff] text-[#1f6fd0]",
      },
    ],
  },

  safety: {
    eyebrow: "Harsh-duty safety",
    title: [{ text: "Engineered for " }, { text: "dust, vibration & heat", accent: true }] as TitlePart[],
    text: "Off-highway sites are rough on equipment. The gas system is ruggedised for vibration, dust, heat and continuous duty.",
    image: getImage("offhighway.safety"),
    items: [
      { icon: "alert" as IconName, title: "Gas detection", text: "Sensors in the engine bay flag leaks early." },
      { icon: "flame" as IconName, title: "Fire suppression", text: "Engine-bay fire detection and automatic suppression." },
      { icon: "toggle" as IconName, title: "Emergency shut-off", text: "Gas supply isolates automatically on fault or from the cab." },
      { icon: "shield" as IconName, title: "Ruggedised design", text: "Wiring, mounting and components built for vibration and dust." },
    ],
    badges: ["Leak-tested on handover", "Emergency shut-off", "Engine-bay fire suppression"],
  },

  savings: {
    eyebrow: "Savings calculator",
    title: [{ text: "Estimate your " }, { text: "site savings", accent: true }] as TitlePart[],
    text: "Enter your equipment hours, fuel price and gas price to estimate monthly and annual savings.",
    placeholderTitle: "Off-Highway Savings Calculator",
    placeholderText: "Plug in your fleet's run-hours and fuel costs — connect this section to your SavingsCalculator component when ready.",
  },

  process: {
    eyebrow: "Process",
    title: [{ text: "From site survey to " }, { text: "commissioning", accent: true }] as TitlePart[],
    text: "A four-step rollout designed around site operations and minimal downtime.",
    steps: [
      { icon: "search" as IconName, title: "1. Site survey", text: "Machine, duty cycle, gas supply and safety plan assessed.", image: getImage("offhighway.step.survey").src },
      { icon: "wrench" as IconName, title: "2. Kit fitment", text: "Gas storage, regulator, injectors, ECU and harness installed.", image: getImage("offhighway.step.fitment").src },
      { icon: "clipboardList" as IconName, title: "3. Commissioning", text: "Calibration, leak test and load test under real site duty.", image: getImage("offhighway.step.commissioning").src },
      { icon: "headset" as IconName, title: "4. Support", text: "Training, periodic check-ups and on-site service support.", image: getImage("offhighway.step.support").src },
    ],
  },

  kit: {
    eyebrow: "Kit components used",
    title: [{ text: "Everything in the " }, { text: "kit", accent: true }] as TitlePart[],
    text: "Seven ruggedised component groups work together as one dual-fuel system.",
    image: getImage("offhighway.kit"),
    groups: [
      {
        label: "Storage & supply",
        tone: "bg-brand-soft text-brand",
        items: [
          { icon: "cylinder" as IconName, name: "CNG cascade / LNG tank", text: "On-site or on-machine gas storage — high-pressure cascade or LNG tank with vaporiser.", image: getImage("offhighway.kit.storage").src },
          { icon: "gauge" as IconName, name: "Gas regulator", text: "Steps storage pressure down to a steady injection level.", image: getImage("offhighway.kit.regulator").src },
        ],
      },
      {
        label: "Delivery & control",
        tone: "bg-[#eaf3ff] text-[#1f6fd0]",
        items: [
          { icon: "fuel" as IconName, name: "Gas injection rail", text: "Meters gas into the engine alongside diesel.", image: getImage("offhighway.kit.injectors").src },
          { icon: "cpu" as IconName, name: "Dual-fuel ECU", text: "Balances gas/diesel mix and manages instant fallback.", image: getImage("offhighway.kit.ecu").src },
          { icon: "waypoints" as IconName, name: "Ruggedised wiring harness", text: "Vibration- and dust-resistant harness for harsh sites.", image: getImage("offhighway.kit.harness").src },
        ],
      },
      {
        label: "Safety",
        tone: "bg-leaf-soft text-leaf",
        items: [
          { icon: "alert" as IconName, name: "Gas detectors", text: "Engine-bay and storage-area leak detection.", image: getImage("offhighway.kit.detectors").src },
          { icon: "flame" as IconName, name: "Engine-bay fire suppression", text: "Automatic detection and suppression in the engine bay.", image: getImage("offhighway.kit.fire").src },
        ],
      },
    ],
  },

  cta: {
    title: ["Ready to cut diesel", "on your site?"],
    text: "Tell us about your machines, shift pattern and site gas supply — we'll scope the dual-fuel conversion.",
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

export default function OffHighwayRetrofitPage() {
  const { hero, toc, pain, why, equipment, gasSupply, safety, savings, process, kit, cta } = content;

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

      {/* 1 ─ DIESEL PAIN & PROMISE */}
      <section id="pain" className="scroll-mt-32 py-14">
        <Container className="grid grid-cols-[1.1fr_1fr] items-center gap-10 max-[1020px]:grid-cols-1">
          <div>
            <Eyebrow>{pain.eyebrow}</Eyebrow>
            <h2 className="mt-3 mb-3 text-[clamp(28px,3.4vw,40px)] leading-[1.12] font-extrabold">
              <AccentTitle parts={pain.title} />
            </h2>
            <p className="max-w-[560px] text-[14.5px] leading-[1.7] text-muted">{pain.text}</p>
          </div>
          <div className="grid grid-cols-2 gap-4 max-[520px]:grid-cols-1">
            <figure className="col-span-2 overflow-hidden rounded-card border border-line bg-white shadow-card max-[520px]:col-span-1">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={pain.image.src} alt={pain.image.alt} className="h-[220px] w-full object-cover" loading="lazy" />
            </figure>
            {pain.stats.map((f) => (
              <div key={f.value} className="rounded-card border border-line bg-white p-5 shadow-card">
                <b className="block text-[22px] leading-[1.15] font-extrabold text-brand">{f.value}</b>
                <span className="text-[13px] leading-[1.4] text-muted">{f.label}</span>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 2 ─ WHY DUAL FUEL */}
      <section id="why" className="scroll-mt-32 bg-[#f6f7fa] py-14">
        <Container>
          <SectionHead eyebrow={why.eyebrow} title={why.title} text={why.text} />
          <div className="grid grid-cols-[1.1fr_1fr] items-stretch gap-6 max-[1020px]:grid-cols-1">
            <figure className="overflow-hidden rounded-2xl border border-line bg-white shadow-card">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={why.image.src} alt={why.image.alt} className="h-full min-h-[280px] w-full object-cover" loading="lazy" />
            </figure>
            <div className="grid gap-4">
              <ul className="grid gap-3 rounded-2xl border border-line bg-white p-6 shadow-card">
                {why.points.map((p) => (
                  <li key={p} className="flex gap-2.5 text-[13.5px] leading-[1.5] text-ink">
                    <Tick />
                    {p}
                  </li>
                ))}
              </ul>
              <blockquote className="rounded-2xl bg-[#1e2a3a] p-6 text-white shadow-card">
                <p className="text-[15px] leading-[1.55] text-white/95">“{why.quote.text}”</p>
                <footer className="mt-3 text-[12px] font-semibold text-white/60 uppercase tracking-wider">— {why.quote.attribution}</footer>
              </blockquote>
            </div>
          </div>
        </Container>
      </section>

      {/* 3 ─ EQUIPMENT SUPPORTED */}
      <section id="equipment" className="scroll-mt-32 py-14">
        <Container>
          <SectionHead eyebrow={equipment.eyebrow} title={equipment.title} text={equipment.text} />
          <figure className="mb-6 overflow-hidden rounded-2xl border border-line bg-white shadow-card">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={equipment.image.src} alt={equipment.image.alt} className="h-[240px] w-full object-cover max-[620px]:h-[170px]" loading="lazy" />
          </figure>
          <div className="grid grid-cols-4 gap-5 max-[1020px]:grid-cols-2 max-[520px]:grid-cols-1">
            {equipment.items.map((e) => (
              <div key={e.title} className="rounded-card border border-line bg-white p-5 shadow-card">
                <span className="mb-3 grid size-12 place-items-center rounded-full bg-brand-soft text-[24px] text-brand">
                  <Icon name={e.icon} />
                </span>
                <h3 className="mb-1.5 text-[16px]">{e.title}</h3>
                <p className="text-[13px] leading-[1.55] text-muted">{e.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 4 ─ ON-SITE GAS SUPPLY */}
      <section id="gas-supply" className="scroll-mt-32 bg-[#f6f7fa] py-14">
        <Container>
          <SectionHead eyebrow={gasSupply.eyebrow} title={gasSupply.title} text={gasSupply.text} />
          <figure className="mb-6 overflow-hidden rounded-2xl border border-line bg-white shadow-card">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={gasSupply.image.src} alt={gasSupply.image.alt} className="h-[240px] w-full object-cover max-[620px]:h-[170px]" loading="lazy" />
          </figure>
          <div className="grid grid-cols-2 gap-5 max-[900px]:grid-cols-1">
            {gasSupply.options.map((o) => (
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
        </Container>
      </section>

      {/* 5 ─ HARSH-DUTY SAFETY */}
      <section id="safety" className="scroll-mt-32 py-14">
        <Container>
          <SectionHead eyebrow={safety.eyebrow} title={safety.title} text={safety.text} />
          <figure className="mb-6 overflow-hidden rounded-2xl border border-line bg-white shadow-card">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={safety.image.src} alt={safety.image.alt} className="h-[240px] w-full object-cover max-[620px]:h-[170px]" loading="lazy" />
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

      {/* 6 ─ SAVINGS CALCULATOR */}
      {/* <section id="savings" className="scroll-mt-32 bg-[#f6f7fa] py-14">
        <Container>
          <SectionHead eyebrow={savings.eyebrow} title={savings.title} text={savings.text} center />
          <div className="rounded-[20px] border border-line bg-white p-6 shadow-card max-[520px]:p-4 text-center">
            <div className="py-8">
              <Icon name="calc" className="mx-auto mb-4 text-[42px] text-brand" />
              <h3 className="mb-2 text-[20px] font-bold text-navy">{savings.placeholderTitle}</h3>
              <p className="mx-auto max-w-[460px] text-[13.5px] text-muted">{savings.placeholderText}</p>
            </div>
          </div>
        </Container>
      </section> */}

      {/* 7 ─ PROCESS */}
      <section id="process" className="scroll-mt-32 py-14">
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
              <Icon name="excavator" className="text-[58px] text-white/90" />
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