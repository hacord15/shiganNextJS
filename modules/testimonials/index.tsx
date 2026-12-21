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
    <section className={logosOnly ? "py-10" : "pt-[50px] pb-[30px]"}>
      <Container>
        {/* Only show the title/sub when NOT logosOnly */}
        {!logosOnly && (
          <>
            <h2 className="mb-1 text-[28px] font-extrabold">{c.title}</h2>
            <p className="mb-[22px] text-[14px] text-muted">{c.sub}</p>
            <FeedbackSlider items={c.items} />
          </>
        )}

        <div className={logosOnly ? "text-center" : "mt-[34px] text-center"}>
          <small className="mb-8 block text-[13px] font-semibold uppercase tracking-[.08em] text-muted">
            {c.trustedLabel}
          </small>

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
                    className="max-h-full max-w-full object-contain opacity-70 grayscale transition-all duration-300 hover:opacity-100 hover:grayscale-0"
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