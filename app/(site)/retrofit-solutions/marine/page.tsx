import AppLink from "@/components/ui/AppLink";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import Icon, { type IconName } from "@/components/ui/Icon";
import PageHero from "@/components/ui/PageHero";
import { pageMetadata as seoMetadata } from "@/lib/seo";
import { getImage } from "@/lib/images";

export const metadata = seoMetadata("/retrofit-solutions/marine");

/* ───────────────────────── CONTENT ───────────────────────── */

type TitlePart = { text: string; accent?: boolean };

const content = {
  hero: {
    eyebrow: "Retrofitting · Marine",
    title: "Dual-Fuel & Mono-Fuel for Vessels",
    text: "Retrofit commercial and inland vessels to run on LNG or CNG — with full diesel fallback, class-approved safety systems and sea-trial validation.",
  },

  toc: [
    { label: "Overview", href: "#overview" },
    { label: "Dual vs Mono", href: "#compare" },
    { label: "Vessel types", href: "#vessels" },
    { label: "LNG storage", href: "#storage" },
    { label: "Safety & Class", href: "#safety" },
    { label: "Process", href: "#process" },
    { label: "Projects", href: "#projects" },
    { label: "Kit components", href: "#kit" },
  ],

  overview: {
    eyebrow: "Marine retrofit overview",
    title: [{ text: "Cleaner fuel for " }, { text: "working vessels", accent: true }] as TitlePart[],
    text: "Marine retrofit converts existing diesel engines to run on LNG or CNG — cutting fuel cost and emissions while preserving operational flexibility. The system is engineered to class rules, with gas storage on deck, engine-room safety systems and sea-trial validation before handover.",
    image: getImage("marine.overview"),
    facts: [
      { icon: "coins" as IconName, value: "Lower", label: "fuel cost vs marine diesel" },
      { icon: "leaf" as IconName, value: "Cleaner", label: "SOx, NOx and CO₂ emissions" },
      { icon: "shield" as IconName, value: "Class", label: "approved safety architecture" },
      { icon: "ship" as IconName, value: "Flexible", label: "dual-fuel diesel fallback" },
    ],
  },

  compare: {
    eyebrow: "Dual vs mono fuel",
    title: [{ text: "Two options, " }, { text: "one engine", accent: true }] as TitlePart[],
    text: "Choose dual-fuel where gas supply or route certainty varies; choose mono-fuel where the vessel operates on fixed routes with reliable LNG/CNG bunkering.",
    dual: {
      title: "Dual-fuel (diesel + LNG/CNG)",
      points: [
        "Gas displaces a large share of diesel",
        "Instant switch to 100% diesel",
        "Minimal changes to the original engine",
        "Best for mixed routes and uncertain bunkering",
      ],
    },
    mono: {
      title: "Mono-fuel (LNG/CNG only)",
      points: [
        "Runs entirely on gas",
        "Highest fuel-cost saving potential",
        "Simpler operation — one fuel",
        "Needs reliable gas bunkering along the route",
      ],
    },
  },

  vessels: {
    eyebrow: "Vessel types",
    title: [{ text: "Built for " }, { text: "commercial fleets", accent: true }] as TitlePart[],
    text: "Our marine retrofit programme covers a wide range of working vessels and engine configurations.",
    image: getImage("marine.vessels"),
    items: [
      { icon: "ship" as IconName, title: "Inland cargo", text: "Barges and inland cargo vessels on fixed river routes." },
      { icon: "ship" as IconName, title: "Coastal vessels", text: "Coastal cargo and supply vessels with regular bunkering." },
      { icon: "ship" as IconName, title: "Harbour craft", text: "Tugs, pilot boats and harbour support craft." },
      { icon: "ship" as IconName, title: "Passenger ferries", text: "Ferries and passenger vessels on scheduled routes." },
    ],
  },

  storage: {
    eyebrow: "LNG storage & bunkering",
    title: [{ text: "On-board storage, " }, { text: "safe bunkering", accent: true }] as TitlePart[],
    text: "LNG is stored in a vacuum-insulated tank on deck, vaporised and regulated before reaching the engine. Bunkering is planned around your route and port infrastructure.",
    image: getImage("marine.storage"),
    points: [
      "Vacuum-insulated LNG tank mounted on deck, with approved supports and connections.",
      "Vaporiser converts LNG to gas before regulation and injection.",
      "Bunkering plan matched to route, port infrastructure and tank capacity.",
      "Gas detection and ventilation engineered around the tank and engine room.",
    ],
  },

  safety: {
    eyebrow: "Safety & class approvals",
    title: [{ text: "Engineered to " }, { text: "class rules", accent: true }] as TitlePart[],
    text: "Gas on a vessel demands layered safety. Our systems are designed to class society requirements and validated through inspection and sea trials.",
    image: getImage("marine.safety"),
    items: [
      { icon: "alert" as IconName, title: "Gas detection", text: "Sensors in the engine room and tank area flag leaks early." },
      { icon: "toggle" as IconName, title: "Emergency shut-down", text: "Gas supply isolates automatically on detection or manual command." },
      { icon: "cloud" as IconName, title: "Ventilation", text: "Engineered ventilation keeps gas concentrations within safe limits." },
      { icon: "shield" as IconName, title: "Class approval", text: "Design, inspection and sea trials aligned to class society requirements." },
    ],
    badges: ["Class-aligned design", "Gas detection & ventilation", "Leak-tested on handover"],
  },

  process: {
    eyebrow: "Process",
    title: [{ text: "From feasibility to " }, { text: "sea trial", accent: true }] as TitlePart[],
    text: "A structured conversion process with validation at every step.",
    steps: [
      { icon: "search" as IconName, title: "1. Feasibility", text: "Vessel, route, bunkering and engine compatibility assessed.", image: getImage("marine.step.feasibility").src },
      { icon: "wrench" as IconName, title: "2. Engineering", text: "Gas system, tank layout and safety architecture designed to class rules.", image: getImage("marine.step.engineering").src },
      { icon: "cog" as IconName, title: "3. Installation", text: "Tank, vaporiser, gas valve unit, injectors and controls installed.", image: getImage("marine.step.installation").src },
      { icon: "shield" as IconName, title: "4. Inspection", text: "Class inspection, leak tests and safety system validation.", image: getImage("marine.step.inspection").src },
      { icon: "ship" as IconName, title: "5. Sea trial", text: "On-water trials confirming performance and fallback operation.", image: getImage("marine.step.seatrial").src },
    ],
  },

  projects: {
    eyebrow: "Project examples",
    title: [{ text: "Proven in " }, { text: "real operations", accent: true }] as TitlePart[],
    text: "Representative marine retrofit projects — replace with your own references as they complete.",
    image: getImage("marine.projects"),
    items: [
      {
        icon: "ship" as IconName,
        title: "Inland cargo barge",
        text: "Dual-fuel LNG conversion on a fixed-route barge, with bunkering at the home terminal.",
      },
      {
        icon: "ship" as IconName,
        title: "Harbour tug",
        text: "Dual-fuel conversion retaining full diesel fallback for high-load tug operations.",
      },
      {
        icon: "ship" as IconName,
        title: "Passenger ferry",
        text: "LNG retrofit on a scheduled ferry route with dedicated bunkering.",
      },
    ],
  },

  kit: {
    eyebrow: "Kit components used",
    title: [{ text: "Everything in the " }, { text: "kit", accent: true }] as TitlePart[],
    text: "Eight component groups work together as one class-aligned system.",
    image: getImage("marine.kit"),
    groups: [
      {
        label: "Storage & supply",
        tone: "bg-brand-soft text-brand",
        items: [
          { icon: "cylinder" as IconName, name: "LNG tank", text: "Vacuum-insulated tank mounted on deck.", image: getImage("marine.kit.tank").src },
          { icon: "flame" as IconName, name: "Vaporiser", text: "Converts LNG to gas before regulation.", image: getImage("marine.kit.vaporiser").src },
          { icon: "gauge" as IconName, name: "Gas valve unit", text: "Regulates and isolates gas supply to the engine.", image: getImage("marine.kit.gvu").src },
        ],
      },
      {
        label: "Engine & control",
        tone: "bg-[#eaf3ff] text-[#1f6fd0]",
        items: [
          { icon: "fuel" as IconName, name: "Gas injectors", text: "Meter gas into the engine for dual-fuel operation.", image: getImage("marine.kit.injectors").src },
          { icon: "cpu" as IconName, name: "Dual-fuel controller", text: "Balances gas/diesel ratio and manages fallback.", image: getImage("marine.kit.controller").src },
        ],
      },
      {
        label: "Safety",
        tone: "bg-leaf-soft text-leaf",
        items: [
          { icon: "alert" as IconName, name: "Gas detectors", text: "Engine-room and tank-area leak detection.", image: getImage("marine.kit.detectors").src },
          { icon: "cloud" as IconName, name: "Ventilation system", text: "Keeps gas concentrations within safe limits.", image: getImage("marine.kit.ventilation").src },
          { icon: "toggle" as IconName, name: "Emergency shut-down valves", text: "Isolate gas flow automatically or manually.", image: getImage("marine.kit.shutdown").src },
        ],
      },
    ],
  },

  cta: {
    title: ["Ready to retrofit", "your vessel?"],
    text: "Tell us about your vessel, route and bunkering — we'll outline the right dual-fuel or mono-fuel path.",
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

export default function MarineRetrofitPage() {
  const { hero, toc, overview, compare, vessels, storage, safety, process, projects, kit, cta } = content;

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
          <div className="grid grid-cols-2 gap-4 max-[520px]:grid-cols-1">
            <figure className="col-span-2 overflow-hidden rounded-card border border-line bg-white shadow-card max-[520px]:col-span-1">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={overview.image.src} alt={overview.image.alt} className="h-[220px] w-full object-cover" loading="lazy" />
            </figure>
            {overview.facts.map((f) => (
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

      {/* 2 ─ DUAL VS MONO COMPARISON */}
      <section id="compare" className="scroll-mt-32 bg-[#f6f7fa] py-14">
        <Container>
          <SectionHead eyebrow={compare.eyebrow} title={compare.title} text={compare.text} />
          <div className="grid grid-cols-2 gap-5 max-[900px]:grid-cols-1">
            <div className="rounded-2xl border border-[#d9edd3] bg-[linear-gradient(135deg,#e8f6e2,#f6fbf3)] p-6 shadow-card">
              <div className="mb-3 flex items-center gap-3">
                <Icon name="leaf" className="text-[34px] text-[#0f5c2e]" />
                <h3 className="text-[20px] text-[#0f5c2e]">{compare.dual.title}</h3>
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
            <div className="rounded-2xl border border-[#f6d3d0] bg-[linear-gradient(135deg,#fdeceb,#fff6f5)] p-6 shadow-card">
              <div className="mb-3 flex items-center gap-3">
                <Icon name="fuel" className="text-[34px] text-brand" />
                <h3 className="text-[20px] text-brand">{compare.mono.title}</h3>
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
          </div>
        </Container>
      </section>

      {/* 3 ─ VESSEL TYPES */}
      <section id="vessels" className="scroll-mt-32 py-14">
        <Container>
          <SectionHead eyebrow={vessels.eyebrow} title={vessels.title} text={vessels.text} />
          <figure className="mb-6 overflow-hidden rounded-2xl border border-line bg-white shadow-card">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={vessels.image.src} alt={vessels.image.alt} className="h-[240px] w-full object-cover max-[620px]:h-[170px]" loading="lazy" />
          </figure>
          <div className="grid grid-cols-4 gap-5 max-[1020px]:grid-cols-2 max-[520px]:grid-cols-1">
            {vessels.items.map((v) => (
              <div key={v.title} className="rounded-card border border-line bg-white p-5 shadow-card">
                <span className="mb-3 grid size-12 place-items-center rounded-full bg-brand-soft text-[24px] text-brand">
                  <Icon name={v.icon} />
                </span>
                <h3 className="mb-1.5 text-[16px]">{v.title}</h3>
                <p className="text-[13px] leading-[1.55] text-muted">{v.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 4 ─ LNG STORAGE & BUNKERING */}
      <section id="storage" className="scroll-mt-32 bg-[#f6f7fa] py-14">
        <Container>
          <SectionHead eyebrow={storage.eyebrow} title={storage.title} text={storage.text} />
          <figure className="mb-6 overflow-hidden rounded-2xl border border-line bg-white shadow-card">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={storage.image.src} alt={storage.image.alt} className="h-[240px] w-full object-cover max-[620px]:h-[170px]" loading="lazy" />
          </figure>
          <ul className="grid gap-3 rounded-2xl border border-line bg-white p-6 shadow-card">
            {storage.points.map((p) => (
              <li key={p} className="flex gap-2.5 text-[14px] leading-[1.55] text-ink">
                <Tick />
                {p}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* 5 ─ SAFETY & CLASS APPROVALS */}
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

      {/* 6 ─ PROCESS WITH SEA TRIAL */}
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

      {/* 7 ─ PROJECT EXAMPLES */}
      <section id="projects" className="scroll-mt-32 py-14">
        <Container>
          <SectionHead eyebrow={projects.eyebrow} title={projects.title} text={projects.text} />
          <figure className="mb-6 overflow-hidden rounded-2xl border border-line bg-white shadow-card">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={projects.image.src} alt={projects.image.alt} className="h-[240px] w-full object-cover max-[620px]:h-[170px]" loading="lazy" />
          </figure>
          <div className="grid grid-cols-3 gap-5 max-[900px]:grid-cols-1">
            {projects.items.map((p) => (
              <div key={p.title} className="rounded-card border border-line bg-white p-6 shadow-card">
                <span className="mb-3 grid size-12 place-items-center rounded-full bg-brand-soft text-[24px] text-brand">
                  <Icon name={p.icon} />
                </span>
                <h3 className="mb-2 text-[17px]">{p.title}</h3>
                <p className="text-[13.5px] leading-[1.55] text-muted">{p.text}</p>
              </div>
            ))}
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
              <Icon name="ship" className="text-[58px] text-white/90" />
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