import AppLink from "@/components/ui/AppLink";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import Icon, { type IconName } from "@/components/ui/Icon";
import PageHero from "@/components/ui/PageHero";
import { pageMetadata as seoMetadata } from "@/lib/seo";
import { getImage } from "@/lib/images";

export const metadata = seoMetadata("/compliance");

type TitlePart = { text: string; accent?: boolean };

const content = {
  hero: {
    eyebrow: "Compliance & Partnerships",
    title: "Certified, Validated, Trusted",
    text: "In the heavy industrial market, trust is established through third-party validation and strategic collaboration with OEMs.",
  },

  icat: {
    eyebrow: "ICAT Certification & Regulatory Compliance",
    title: [{ text: "ICAT certified, " }, { text: "road-ready", accent: true }] as TitlePart[],
    text: "Shigan’s systems are ICAT certified across more than 200 vehicle models and maintain full BS-IV OBD-II compliance. This comprehensive certification suite removes the regulatory hurdles associated with fleet-wide adoption, ensuring a clear path for legal and compliant operation.",
    image: getImage("compliance.icat"),
    stats: [
      { value: "200+", label: "vehicle models ICAT certified" },
      { value: "BS-IV", label: "OBD-II compliance" },
      { value: "Full", label: "regulatory suite covered" },
    ],
  },

  locomotive: {
    eyebrow: "Strategic Locomotive Conversions",
    title: [{ text: "A partnership with " }, { text: "Indian Railways", accent: true }] as TitlePart[],
    text: "A landmark partnership with Indian Railways for locomotive conversion serves as the ultimate technological endorsement. Converting high-horsepower locomotives proves the scalability and durability of Shigan’s technology under extreme duty cycles.",
    image: getImage("compliance.locomotive"),
    quote: {
      text: "Converting high-horsepower locomotives — the most demanding application in the transport sector — proves the scalability and durability of Shigan’s technology under extreme duty cycles.",
      attribution: "Indian Railways partnership",
    },
  },

  cta: {
    title: ["Need the ", "compliance file?"],
    text: "Talk to us about certification, documentation and compliance for your fleet.",
    button: { label: "Talk to Our Experts", href: "/contact" },
    more: { label: "See retrofit solutions", href: "/retrofit-solutions" },
  },
};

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

function SectionHead({ eyebrow, title, text }: { eyebrow: string; title: TitlePart[]; text?: string }) {
  return (
    <div className="mb-6">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="mt-2 mb-2 text-[clamp(24px,3vw,32px)] leading-[1.12] font-extrabold">
        <AccentTitle parts={title} />
      </h2>
      {text && <p className="max-w-[680px] text-[14px] leading-[1.6] text-muted">{text}</p>}
    </div>
  );
}

export default function CompliancePage() {
  const { hero, icat, locomotive, cta } = content;

  return (
    <>
      <PageHero eyebrow={hero.eyebrow} title={hero.title} text={hero.text} />

      {/* 1 ─ ICAT CERTIFICATION */}
      <section id="icat" className="py-10">
        <Container>
          <SectionHead eyebrow={icat.eyebrow} title={icat.title} text={icat.text} />

          <div className="grid grid-cols-[1.2fr_1fr] gap-8 items-center max-[900px]:grid-cols-1">
            <figure className="overflow-hidden rounded-2xl border border-line bg-white shadow-card">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={icat.image.src} alt={icat.image.alt} className="h-[240px] w-full object-cover max-[620px]:h-[180px]" loading="lazy" />
            </figure>
            
            <div className="grid gap-3">
              {icat.stats.map((s) => (
                <div key={s.label} className="flex items-center gap-4 rounded-card border border-line bg-white p-4 shadow-card">
                  <b className="text-[28px] leading-[1] font-extrabold text-brand w-[80px] shrink-0">{s.value}</b>
                  <span className="text-[13.5px] font-semibold text-navy">{s.label}</span>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* 2 ─ LOCOMOTIVE CONVERSIONS */}
      <section id="locomotive" className="bg-[#f6f7fa] py-10">
        <Container>
          <SectionHead eyebrow={locomotive.eyebrow} title={locomotive.title} text={locomotive.text} />

          <div className="grid grid-cols-[1fr_1.2fr] gap-6 items-stretch max-[900px]:grid-cols-1">
            <blockquote className="flex flex-col justify-center rounded-2xl bg-[#1e2a3a] p-8 text-white shadow-card">
              <Icon name="doc" className="mb-4 text-[32px] text-brand" />
              <p className="text-[15.5px] leading-[1.6] text-white/95 font-medium">“{locomotive.quote.text}”</p>
              <footer className="mt-4 text-[11.5px] font-bold text-white/60 uppercase tracking-wider">— {locomotive.quote.attribution}</footer>
            </blockquote>

            <figure className="overflow-hidden rounded-2xl border border-line bg-white shadow-card">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={locomotive.image.src} alt={locomotive.image.alt} className="h-full min-h-[260px] w-full object-cover" loading="lazy" />
            </figure>
          </div>
        </Container>
      </section>

      {/* CTA band */}
      <section className="py-10">
        <Container>
          <div className="flex flex-wrap items-center gap-6 rounded-2xl bg-[linear-gradient(100deg,#b80416,#e1061c_60%,#c4051a)] px-8 py-6 text-white shadow-[0_18px_40px_rgba(225,6,28,.28)] max-[900px]:justify-center max-[900px]:text-center">
            <div className="flex items-center gap-4 border-r border-white/30 pr-6 max-[900px]:border-0 max-[900px]:pr-0">
              <Icon name="clipboardCheck" className="text-[48px] text-white/90" />
              <h2 className="text-[clamp(22px,2.4vw,28px)] leading-[1.15] font-extrabold text-white">
                {cta.title[0]}<br />{cta.title[1]}
              </h2>
            </div>
            <div className="max-w-[380px] flex-1">
              <p className="text-[14px] leading-[1.4] text-white/95">{cta.text}</p>
              <AppLink href={cta.more.href} className="mt-1 inline-flex items-center gap-1.5 text-[13px] font-bold text-white hover:underline">
                {cta.more.label} <Icon name="arrow" />
              </AppLink>
            </div>
            <Button href={cta.button.href} variant="white" size="xl" className="!px-6 !text-[15px] font-extrabold">
              {cta.button.label} <Icon name="arrow" />
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}