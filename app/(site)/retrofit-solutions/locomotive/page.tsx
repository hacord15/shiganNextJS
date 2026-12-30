import AppLink from "@/components/ui/AppLink";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import Icon, { type IconName } from "@/components/ui/Icon";
import PageHero from "@/components/ui/PageHero";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/retrofitting/locomotive");

/* ───────────────────────── CONTENT (B&W Wireframe) ───────────────────────── */

type TitlePart = { text: string; accent?: boolean };

const content = {
  hero: {
    eyebrow: "Retrofitting · Locomotives",
    title: "Locomotive Dual Fuel System",
    text: "Diesel + CNG/LNG dual fuel technology for locomotives.",
  },

  /* Section 2: Who We Are */
  about: {
    eyebrow: "Who we are",
    title: "Alternative Fuel Expertise",
    text: "Shigan Techsolutions Private Limited specializes in the retro-fitment of in-use diesel vehicles and equipment to operate on alternative fuels such as CNG, LNG and Hydrogen.",
    image: "/images/retrofit/locomotive/hero.jpg",
    imageAlt: "Locomotive fitted with a dual-fuel diesel + LNG kit",
  },

  /* Section 3: Built for Railway Locomotives */
  capabilities: {
    eyebrow: "Locomotive Dual Fuel Capabilities",
    title: "Built for Railway Locomotives",
    items: [
      {
        icon: "cylinder" as IconName,
        title: "High-pressure fuel systems",
        text: "Store and supply CNG or LNG to the engine.",
      },
      {
        icon: "clipboardCheck" as IconName,
        title: "Railway compliance",
        text: "Conversion work aligned with railway requirements.",
      },
      {
        icon: "cog" as IconName,
        title: "Pilot injection logic",
        text: "A small diesel injection ignites the gas in the engine.",
      },
    ],
  },

  /* Section 4: Milestones */
  milestones: {
    eyebrow: "Locomotive Milestones",
    title: "Pioneering India's Dual Fuel Locomotives",
    items: [
      {
        year: "2008",
        title: "1st CNG Dual Fuel Locomotive Engine",
        subtitle: "for Indian Railways.",
        tag: "First",
      },
      {
        year: "2022",
        title: "1st LNG Dual Fuel Locomotive Engine",
        subtitle: "for Indian Railways.",
        tag: "First",
      },
    ],
  },

  /* Section 5: Photo Gallery */
  gallery: {
    eyebrow: "Locomotive Photo Gallery",
    title: "Locomotive Conversion on the Ground",
    images: [
      {
        src: "/images/retrofit/locomotive/gallery-lng.jpg",
        alt: "LNG dual-fuel locomotive engine decorated for launch",
      },
      {
        src: "/images/retrofit/locomotive/gallery-tank.jpg",
        alt: "LNG tank and gas regulation system on a locomotive",
      },
    ],
  },

  cta: {
    title: ["Ready to move", "your fleet to dual fuel?"],
    text: "Tell us about your locomotives, routes and gas supply — we'll outline a pilot-to-fleet plan.",
    button: { label: "Talk to Our Experts", href: "/contact" },
    more: { label: "See all retrofit options", href: "/retrofit-solutions" },
  },
};

/* ───────────────────────── PAGE ───────────────────────── */

export default function LocomotiveRetrofitPage() {
  const { hero, about, capabilities, milestones, gallery, cta } = content;

  return (
    <>
      <PageHero eyebrow={hero.eyebrow} title={hero.title} text={hero.text} />

      {/* 1 ─ SECTION 2: ABOUT OUR LOCOMOTIVE WORK */}
      <section id="about" className="scroll-mt-32 py-14">
        <Container className="grid grid-cols-[1.1fr_1fr] items-center gap-10 max-[1020px]:grid-cols-1">
          <div>
            <Eyebrow>{about.eyebrow}</Eyebrow>
            <h2 className="mt-3 mb-3 text-[clamp(28px,3.4vw,40px)] leading-[1.12] font-extrabold text-navy">
              {about.title}
            </h2>
            <p className="max-w-[560px] text-[15px] leading-[1.7] text-muted">
              {about.text}
            </p>
          </div>
          <figure className="overflow-hidden rounded-2xl border border-line bg-white shadow-card">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={about.image}
              alt={about.imageAlt}
              className="h-[260px] w-full object-cover max-[620px]:h-[180px]"
              loading="lazy"
            />
          </figure>
        </Container>
      </section>

      {/* 2 ─ SECTION 3: BUILT FOR RAILWAY LOCOMOTIVES */}
      <section id="capabilities" className="scroll-mt-32 bg-[#f6f7fa] py-14">
        <Container>
          <div className="mb-8 text-center">
            <Eyebrow>{capabilities.eyebrow}</Eyebrow>
            <h2 className="mt-2 text-[clamp(28px,3.4vw,40px)] font-extrabold text-navy">
              {capabilities.title}
            </h2>
          </div>
          <div className="grid grid-cols-3 gap-5 max-[900px]:grid-cols-1">
            {capabilities.items.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-line bg-white p-6 text-center shadow-card"
              >
                <span className="mx-auto mb-4 grid size-14 place-items-center rounded-full bg-brand-soft text-[28px] text-brand">
                  <Icon name={item.icon} />
                </span>
                <h3 className="mb-2 text-[18px] font-extrabold text-navy">{item.title}</h3>
                <p className="text-[13.5px] leading-[1.55] text-muted">{item.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 3 ─ SECTION 4: MILESTONES */}
      <section id="milestones" className="scroll-mt-32 py-14">
        <Container>
          <div className="mb-10 text-center">
            <Eyebrow>{milestones.eyebrow}</Eyebrow>
            <h2 className="mt-2 text-[clamp(28px,3.4vw,40px)] font-extrabold text-navy">
              {milestones.title}
            </h2>
          </div>

          <div className="relative">
            <div
              className="absolute top-[11px] right-0 left-0 h-[3px] bg-[#d7dce6] max-[900px]:hidden"
              aria-hidden="true"
            />
            <ol className="grid grid-cols-2 gap-8 max-[900px]:grid-cols-1">
              {milestones.items.map((m) => (
                <li key={m.year} className="relative pt-10 max-[900px]:pt-0">
                  <span
                    className="absolute top-0 left-1/2 z-[2] size-[24px] -translate-x-1/2 rounded-full border-[5px] border-white bg-[#0b1432] shadow-[0_0_0_2px_#d7dce6] max-[900px]:hidden"
                    aria-hidden="true"
                  />
                  <div className="rounded-2xl border border-line bg-white p-6 text-center shadow-card">
                    <span className="inline-block rounded-full bg-brand-soft px-3 py-0.5 text-[11px] font-extrabold uppercase tracking-[.08em] text-brand">
                      {m.tag}
                    </span>
                    <b className="mt-2 block text-[32px] leading-none font-extrabold text-navy">
                      {m.year}
                    </b>
                    <p className="mt-3 text-[15px] leading-[1.4] font-bold text-ink">
                      {m.title}
                    </p>
                    <span className="mt-1 block text-[13px] font-semibold text-muted">
                      {m.subtitle}
                    </span>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </section>

      {/* 4 ─ SECTION 5: PHOTO GALLERY */}
      <section id="gallery" className="scroll-mt-32 bg-[#f6f7fa] py-14">
        <Container>
          <div className="mb-8 text-center">
            <Eyebrow>{gallery.eyebrow}</Eyebrow>
            <h2 className="mt-2 text-[clamp(28px,3.4vw,40px)] font-extrabold text-navy">
              {gallery.title}
            </h2>
          </div>
          <div className="grid grid-cols-2 gap-6 max-[900px]:grid-cols-1">
            {gallery.images.map((img) => (
              <figure
                key={img.src}
                className="overflow-hidden rounded-2xl border border-line bg-white shadow-card"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={img.src}
                  alt={img.alt}
                  className="h-[320px] w-full object-cover max-[620px]:h-[220px]"
                  loading="lazy"
                />
              </figure>
            ))}
          </div>
        </Container>
      </section>

      {/* CTA band */}
      <section className="py-14">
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