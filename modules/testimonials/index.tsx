import Container from "@/components/ui/Container";
import { getTestimonialsContent } from "./data";
import FeedbackSlider from "./FeedbackSlider"; // 👈 add this

export default async function Testimonials() {
  const c = await getTestimonialsContent();

  const COPIES = 4;
  const marqueeLogos = Array.from({ length: COPIES }, () => c.logos).flat();

  return (
    <section className="pt-[50px] pb-[30px]">
      <Container>
        <h2 className="mb-1 text-[28px] font-extrabold">{c.title}</h2>
        <p className="mb-[22px] text-[14px] text-muted">{c.sub}</p>

        <FeedbackSlider items={c.items} />

        <div className="mt-[34px] text-center">
          <small className="mb-4 block text-[12.5px] text-muted">
            {c.trustedLabel}
          </small>

          <div className="marquee group relative overflow-hidden">
            <div className="marquee-track flex w-max items-center gap-10 text-[22px] font-extrabold">
              {marqueeLogos.map((l, i) => (
                <span
                  key={`${l.name}-${i}`}
                  className={`shrink-0 ${l.className}`}
                  aria-hidden={i >= c.logos.length}
                >
                  {l.name}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}