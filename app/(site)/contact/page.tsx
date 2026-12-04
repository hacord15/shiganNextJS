import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import Icon, { type IconName } from "@/components/ui/Icon";
import PageHero from "@/components/ui/PageHero";
import { site } from "@/config/site";
import { pageMetadata } from "@/lib/seo";
import Newsletter from "@/modules/newsletter";
import ContactForm from "./ContactForm";

export const metadata = pageMetadata("/contact");

const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&output=embed`;
const directionsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.mapQuery)}`;
const whatsappHref = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(site.whatsappMessage)}`;

const details: { icon: IconName; label: string; value: string; href: string; external?: boolean }[] = [
  { icon: "phone", label: "Call us", value: site.phone, href: site.phoneHref },
  { icon: "mail", label: "Email us", value: site.email, href: `mailto:${site.email}` },
  { icon: "pin", label: "Visit us", value: site.address, href: directionsHref, external: true },
];

export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Get in touch" title="Contact Us" text="Tell us about your fleet or facility and we'll recommend the right solution." />

      {/* details + form */}
      <section className="py-14">
        <Container className="grid grid-cols-[.85fr_1.3fr] items-start gap-10 max-[1020px]:grid-cols-1">
          <div>
            <Eyebrow>Contact details</Eyebrow>
            <h2 className="mt-3 mb-3 text-[clamp(26px,3vw,36px)] leading-[1.15] font-extrabold">
              Let&apos;s talk about <span className="text-brand">your project</span>
            </h2>
            <p className="mb-6 text-[14.5px] leading-[1.65] text-muted">Reach us directly, or send a message and our team will respond shortly.</p>

            <div className="grid gap-3">
              {details.map((d) => (
                <a
                  key={d.label}
                  href={d.href}
                  {...(d.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="transition-quick flex items-start gap-4 rounded-card border border-line bg-white p-4 shadow-card hover:-translate-y-0.5 hover:border-brand/40"
                >
                  <span className="grid size-12 flex-none place-items-center rounded-full bg-brand-soft text-[22px] text-brand">
                    <Icon name={d.icon} />
                  </span>
                  <span>
                    <b className="block text-[13px] text-navy">{d.label}</b>
                    <span className="text-[14px] leading-[1.5] break-words text-muted">{d.value}</span>
                  </span>
                </a>
              ))}
            </div>

            <Button href={whatsappHref} target="_blank" rel="noopener noreferrer" className="mt-5 !bg-[#25d366] hover:!bg-[#1ebe5a]">
              <Icon name="whatsapp" className="text-[20px]" /> Chat on WhatsApp
            </Button>
          </div>

          <div className="rounded-2xl border border-line bg-white p-7 shadow-card max-[520px]:p-5">
            <h3 className="mb-1 text-[24px] font-extrabold">Send us a message</h3>
            <p className="mb-6 text-[13.5px] text-muted">Fields marked * are required.</p>
            <ContactForm />
          </div>
        </Container>
      </section>

      {/* map */}
      <section id="map" className="scroll-mt-32 bg-[#f6f7fa] py-14">
        <Container>
          <Eyebrow>Find us</Eyebrow>
          <h2 className="mt-3 mb-6 text-[clamp(26px,3vw,36px)] leading-[1.15] font-extrabold">
            Our <span className="text-brand">location</span>
          </h2>
          <div className="relative h-[420px] overflow-hidden rounded-2xl border border-line bg-[#e9edf3] shadow-card max-[700px]:h-[340px]">
            <iframe
              title={`Map: ${site.name}`}
              src={mapSrc}
              className="absolute inset-0 size-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
            <div className="absolute top-5 left-5 max-w-[300px] rounded-xl bg-white p-4 shadow-card max-[700px]:hidden">
              <b className="mb-1 block text-[14px] text-navy">{site.name}</b>
              <p className="mb-3 text-[12.5px] leading-[1.5] text-muted">{site.address}</p>
              <Button href={directionsHref} target="_blank" rel="noopener noreferrer" size="sm">
                Get directions <Icon name="arrow" />
              </Button>
            </div>
          </div>
          <div className="mt-4 hidden max-[700px]:block">
            <Button href={directionsHref} target="_blank" rel="noopener noreferrer" size="sm">
              Get directions <Icon name="arrow" />
            </Button>
          </div>
        </Container>
      </section>

      <Newsletter />
    </>
  );
}
