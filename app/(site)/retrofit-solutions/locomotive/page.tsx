import AppLink from "@/components/ui/AppLink";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import Icon, { type IconName } from "@/components/ui/Icon";
import PageHero from "@/components/ui/PageHero";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/retrofitting/locomotive");

/* ───────────────────────── CONTENT (PDF Wireframe) ───────────────────────── */

const content = {
  hero: {
    eyebrow: "SHIGAN TECHSOLUTIONS · LOCOMOTIVE",
    title: "Dual Fuel Conversion for Diesel Locomotives",
    text: "Diesel locomotives retro-fitted to run on CNG or LNG along with diesel.",
    image: "/images/retrofit/locomotive/hero.jpg",
    imageAlt: "Diesel locomotive fitted with a dual-fuel CNG/LNG conversion system",
  },

  /* ── How the Engine Takes Gas (4 steps) ── */
  howItWorks: {
    title: "How the Engine Takes Gas",
    sub: "Gas is added to the diesel engine; ignition is by diesel injection.",
    steps: [
      {
        n: "01",
        title: "Admit",
        text: "Gas enters the common intake manifold.",
      },
      {
        n: "02",
        title: "Proportion",
        text: "The gas share is controlled electronically.",
      },
      {
        n: "03",
        title: "Ignite",
        text: "Diesel fuel injection ignites the mixture.",
      },
      {
        n: "04",
        title: "Fall back",
        text: "Auto-switch to diesel on any malfunction.",
      },
    ],
  },

  /* ── The 3-stop journey ── */
  stops: [
    {
      n: "1",
      total: "3",
      title: "It Starts in the Tank",
      image: "/images/retrofit/locomotive/gallery-tank.jpg",
      imageAlt: "LNG tank installed on board a locomotive",
      intro: "LNG is stored cold on board, with safety devices on the tank.",
      facts: [
        { label: "Capacity", value: "More than 800 kg of LNG." },
        { label: "Protection", value: "Low and high LNG pressure." },
      ],
    },
    {
      n: "2",
      total: "3",
      title: "Then Into the Engine",
      image: "/images/retrofit/locomotive/engine.jpg",
      imageAlt: "Cummins KTA-50 V-8 engine converted to diesel + CNG/LNG",
      intro: "A Cummins KTA-50 V-8 (50 L, twin turbo) converted to Diesel + CNG/LNG.",
      facts: [
        { label: "Power", value: "1400 HP at 1800 RPM, same as base diesel." },
        { label: "Diesel substitution", value: "40% overall." },
        { label: "Protection", value: "Detonation, temperature and oil pressure." },
        { label: "Fall back", value: "Auto-switch to diesel on any malfunction." },
      ],
    },
    {
      n: "3",
      total: "3",
      title: "Watched From the Cabin",
      image: "/images/retrofit/locomotive/cabin.jpg",
      imageAlt: "Dual-fuel gas system display in the locomotive cabin",
      intro: "The dual fuel kit shows alarms and running engine parameters.",
      facts: [
        { label: "Live view", value: "Real-time monitoring, also remotely." },
        { label: "Alerts", value: "Alarm and alert system." },
        { label: "Records", value: "Data collection, storage and reports." },
      ],
    },
  ],

  /* ── Proven on Indian Rail ── */
  rail: {
    title: "Proven on Indian Rail",
    sub: "Dual fuel locomotive work by Shigan.",
    stats: [
      { value: "6", label: "Diesel locomotives retro-fitted to CNG dual fuel." },
      { value: "2", label: "Retro-fitted to LNG dual fuel." },
      { value: "8", label: "More in the pipeline." },
      {
        value: "2008 · 2022",
        label: "India's first CNG and LNG dual fuel locomotive engines for Indian Railways.",
        small: true,
      },
    ],
  },

  /* ── Engineering Behind It ── */
  engineering: {
    title: "Engineering Behind It",
    sub: "Calibration and development experience.",
    items: [
      {
        value: "Two decades",
        label: "Alternative fuel technologies for internal combustion engines.",
      },
      {
        value: "25+ projects",
        label: "Engine development projects completed.",
      },
      {
        value: "Locomotive fuel systems",
        label: "Development, calibration and component selection.",
      },
      {
        value: "Service support",
        label: "Over 30 trained service professionals across India.",
      },
    ],
  },

  cta: {
    title: ["Ready to convert", "your locomotives?"],
    text: "Tell us about your fleet, routes and gas supply — we'll outline a pilot-to-fleet plan.",
    button: { label: "Talk to Our Experts", href: "/contact" },
    more: { label: "See all retrofit options", href: "/retrofit-solutions" },
  },
};

/* ───────────────────────── PAGE ───────────────────────── */

export default function LocomotiveRetrofitPage() {
  const { hero, howItWorks, stops, rail, engineering, cta } = content;

  return (
    <>
      {/* 1 ─ PAGE HERO */}
      <PageHero eyebrow={hero.eyebrow} title={hero.title} text={hero.text} />

      {/* HERO IMAGE */}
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

      {/* 2 ─ HOW THE ENGINE TAKES GAS */}
      <section className="py-14">
        <Container>
          <h2 className="text-[clamp(24px,2.8vw,32px)] font-extrabold text-navy">
            {howItWorks.title}
          </h2>
          <p className="mt-1 mb-6 text-[13.5px] text-muted">{howItWorks.sub}</p>

          <div className="grid grid-cols-4 gap-4 max-[900px]:grid-cols-2 max-[520px]:grid-cols-1">
            {howItWorks.steps.map((step) => (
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

      {/* 3 ─ STOP 1 OF 3 / STOP 2 OF 3 / STOP 3 OF 3 */}
      <section className="bg-[#f6f7fa] py-14">
        <Container>
          <div className="grid gap-8">
            {stops.map((stop, i) => (
              <div
                key={stop.n}
                className={`grid items-center gap-8 rounded-2xl border border-line bg-white p-6 shadow-sm lg:grid-cols-2 ${
                  i % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
                }`}
              >
                {/* Image */}
                <figure className="overflow-hidden rounded-xl bg-[#eef1f6]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={stop.image}
                    alt={stop.imageAlt}
                    className="h-[280px] w-full object-cover max-[620px]:h-[200px]"
                    loading="lazy"
                  />
                </figure>

                {/* Text */}
                <div>
                  <span className="inline-block rounded-full bg-brand-soft px-3 py-0.5 text-[11px] font-extrabold uppercase tracking-[.08em] text-brand">
                    Stop {stop.n} of {stop.total}
                  </span>
                  <h3 className="mt-3 text-[clamp(20px,2.4vw,26px)] font-extrabold text-navy">
                    {stop.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-[1.6] text-muted">
                    {stop.intro}
                  </p>
                  <ul className="mt-4 grid gap-2">
                    {stop.facts.map((f) => (
                      <li key={f.label} className="text-[13.5px] leading-[1.55]">
                        <b className="font-extrabold text-navy">{f.label} · </b>
                        <span className="text-muted">{f.value}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 4 ─ PROVEN ON INDIAN RAIL */}
      <section className="py-14">
        <Container>
          <h2 className="text-[clamp(24px,2.8vw,32px)] font-extrabold text-navy">
            {rail.title}
          </h2>
          <p className="mt-1 mb-6 text-[13.5px] text-muted">{rail.sub}</p>

          <div className="grid grid-cols-4 gap-4 max-[900px]:grid-cols-2 max-[520px]:grid-cols-1">
            {rail.stats.map((s) => (
              <div
                key={s.label}
                className="rounded-xl border border-line bg-white p-5 shadow-sm"
              >
                <b
                  className={`block leading-[1.1] font-extrabold text-brand ${
                    s.small ? "text-[22px]" : "text-[34px]"
                  }`}
                >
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

      {/* 5 ─ ENGINEERING BEHIND IT */}
      {/* <section className="bg-[#f6f7fa] py-14">
        <Container>
          <h2 className="text-[clamp(24px,2.8vw,32px)] font-extrabold text-navy">
            {engineering.title}
          </h2>
          <p className="mt-1 mb-6 text-[13.5px] text-muted">{engineering.sub}</p>

          <div className="grid grid-cols-4 gap-4 max-[900px]:grid-cols-2 max-[520px]:grid-cols-1">
            {engineering.items.map((item) => (
              <div
                key={item.value}
                className="rounded-xl border border-line bg-white p-5 shadow-sm"
              >
                <b className="block text-[17px] leading-[1.2] font-extrabold text-navy">
                  {item.value}
                </b>
                <span className="mt-2 block text-[12.5px] leading-[1.5] text-muted">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </Container>
      </section> */}

      {/* CTA band */}
      <section className="py-14">
        <Container>
          <div className="flex flex-wrap items-center gap-6 rounded-[22px] bg-[linear-gradient(100deg,#b80416,#e1061c_60%,#c4051a)] px-8 py-7 text-white shadow-[0_18px_40px_rgba(225,6,28,.28)] max-[900px]:justify-center max-[900px]:text-center">
            <div className="flex items-center gap-6 border-r border-white/30 pr-6 max-[900px]:border-0 max-[900px]:pr-0">
              <Icon name="train" className="text-[54px] text-white/90" />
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