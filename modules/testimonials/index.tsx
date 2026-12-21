import Container from "@/components/ui/Container";
import { getTestimonialsContent } from "./data";
import FeedbackSlider from "./FeedbackSlider";

export default async function Testimonials({
  logosOnly = false,
}: {
  logosOnly?: boolean;
}) {
  const c = await getTestimonialsContent();

  const COPIES = 4;
  const marqueeLogos = Array.from({ length: COPIES }, () => c.logos).flat();

  return (
    <section className={logosOnly ? "py-4" : "pt-[50px] pb-[30px]"}>
      <Container>
        {!logosOnly && (
          <>
            <h2 className="mb-1 text-[28px] font-extrabold">{c.title}</h2>
            <p className="mb-[22px] text-[14px] text-muted">{c.sub}</p>
            <FeedbackSlider items={c.items} />
          </>
        )}

        <div className={logosOnly ? "text-center" : "mt-[34px] text-center"}>
          <div className="mb-8 flex flex-col items-center">
            <h3 className="text-[clamp(20px,2.4vw,26px)] font-extrabold tracking-[-.01em] text-navy">
              {c.trustedLabel}
            </h3>
            <span className="mt-2 block h-[3px] w-[56px] rounded-full bg-brand" />
          </div>

          <div className="marquee group relative overflow-hidden">
            <div className="marquee-track flex w-max items-center gap-[62px]">
              {marqueeLogos.map((l, i) => (
                <div
                  key={`${l.name}-${i}`}
                  className="flex h-[84px] w-[176px] shrink-0 items-center justify-center"
                  aria-hidden={i >= c.logos.length}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={l.src}
                    alt={l.name}
                    className="max-h-full max-w-full object-contain"
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}