import AppLink from "@/components/ui/AppLink";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import Icon, { type IconName } from "@/components/ui/Icon";
import PageHero from "@/components/ui/PageHero";
import { pageMetadata as seoMetadata } from "@/lib/seo";
import { getImage } from "@/lib/images";

export const metadata = seoMetadata("/benefits");

type TitlePart = { text: string; accent?: boolean };

const content = {
  hero: {
    eyebrow: "Strategic Benefits",
    title: "The Business Case for Green Fuel",
    text: "The transition to Shigan’s green fuel kits is an exercise in OpEx optimization, offering a compelling business case for large-scale fleet modernization.",
  },

  metrics: [
    { value: "25–35%", label: "Lower operating costs", icon: "coins" as IconName },
    { value: "10%", label: "Fuel efficiency gain", icon: "chart" as IconName },
    { value: "Rapid", label: "CapEx payback period", icon: "clock" as IconName },
    { value: "Extended", label: "Asset lifecycle", icon: "shield" as IconName },
  ],

  sections: [
    {
      id: "opex",
      eyebrow: "Operational Cost Reduction",
      title: [{ text: "Lower OpEx, " }, { text: "faster payback", accent: true }] as TitlePart[],
      text: "Shigan’s kits deliver a 25–35% reduction in operating costs compared to diesel. This significant improvement in the Total Cost of Ownership (TCO) profile directly offsets the initial capital expenditure (CapEx) of the kit, typically resulting in a rapid payback period for high-utilization fleets.",
      image: getImage("benefit.opex"),
      reverse: false,
    },
    {
      id: "esg",
      eyebrow: "Fuel Efficiency & Carbon Footprint",
      title: [{ text: "Meet ESG targets, " }, { text: "future-proof operations", accent: true }] as TitlePart[],
      text: "Beyond cost, the technology offers a 10% improvement in fuel efficiency and a substantial reduction in carbon emissions. This enables corporations to meet and exceed ESG targets, future-proofing their operations against carbon taxes and environmental audits.",
      image: getImage("benefit.esg"),
      reverse: true,
    },
    {
      id: "reliability",
      eyebrow: "Reliability & Asset Longevity",
      title: [{ text: "Genuine parts, " }, { text: "longer lifecycle", accent: true }] as TitlePart[],
      text: "By utilizing genuine parts and adhering to OEM quality standards, Shigan facilitates significant lifecycle extension for existing assets. This focus on reliability reduces the frequency of major overhauls, further lowering the TCO and ensuring the long-term viability of the fleet.",
      image: getImage("benefit.reliability"),
      reverse: false,
    }
  ],

  cta: {
    title: ["Ready to optimize", "your fleet's OpEx?"],
    text: "Talk to us to run the numbers on your specific routes, fuel usage, and TCO.",
    button: { label: "Talk to Our Experts", href: "/contact" },
    more: { label: "Calculate your savings", href: "/calculator" },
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

export default function BenefitsPage() {
  const { hero, metrics, sections, cta } = content;

  return (
    <>
      <PageHero eyebrow={hero.eyebrow} title={hero.title} text={hero.text} />

      {/* 1 ─ KEY METRICS */}
      <section className="border-b border-line bg-white py-10">
        <Container>
          <div className="grid grid-cols-4 gap-4 max-[900px]:grid-cols-2 max-[520px]:grid-cols-1">
            {metrics.map((m) => (
              <div key={m.label} className="flex items-center gap-4 rounded-2xl bg-[#f6f7fa] p-5">
                <span className="grid size-12 flex-none place-items-center rounded-full bg-brand-soft text-[24px] text-brand">
                  <Icon name={m.icon} />
                </span>
                <div>
                  <b className="block text-[22px] leading-[1.1] font-extrabold text-brand">{m.value}</b>
                  <span className="text-[13px] font-semibold text-muted">{m.label}</span>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 2 ─ VALUE SECTIONS */}
      <section className="py-12">
        <Container className="grid gap-16">
          {sections.map((s) => (
            <div key={s.id} id={s.id} className={`grid grid-cols-2 items-center gap-12 max-[900px]:grid-cols-1 ${s.reverse ? "max-[900px]:flex max-[900px]:flex-col-reverse" : ""}`}>
              {/* Text Side */}
              <div className={`flex flex-col justify-center ${s.reverse ? "max-[900px]:order-2" : ""}`}>
                <Eyebrow>{s.eyebrow}</Eyebrow>
                <h2 className="mt-3 mb-4 text-[clamp(26px,3.2vw,38px)] leading-[1.15] font-extrabold">
                  <AccentTitle parts={s.title} />
                </h2>
                <p className="text-[15px] leading-[1.7] text-muted">{s.text}</p>
              </div>

              {/* Image Side */}
              <figure className={`overflow-hidden rounded-2xl border border-line bg-white shadow-card ${s.reverse ? "max-[900px]:order-1" : ""}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={s.image.src} alt={s.image.alt} className="h-[320px] w-full object-cover max-[900px]:h-[240px]" loading="lazy" />
              </figure>
            </div>
          ))}
        </Container>
      </section>

      {/* 3 ─ CLOSING STATEMENT */}
      <section className="bg-[#f6f7fa] py-12 border-t border-line">
        <Container>
          <p className="mx-auto max-w-[820px] text-center text-[15.5px] leading-[1.7] text-navy font-medium italic">
            “These benefits are validated by Shigan’s rigorous adherence to international standards and its status as a trusted partner to the world’s leading industrial entities.”
          </p>
        </Container>
      </section>

      {/* CTA band */}
      <section className="py-12">
        <Container>
          <div className="flex flex-wrap items-center gap-6 rounded-[22px] bg-[linear-gradient(100deg,#b80416,#e1061c_60%,#c4051a)] px-8 py-7 text-white shadow-[0_18px_40px_rgba(225,6,28,.28)] max-[900px]:justify-center max-[900px]:text-center">
            <div className="flex items-center gap-6 border-r border-white/30 pr-6 max-[900px]:border-0 max-[900px]:pr-0">
              <Icon name="piggy" className="text-[58px] text-white/90" />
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