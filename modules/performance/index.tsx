import Container from "@/components/ui/Container";
import Icon from "@/components/ui/Icon";
import ImageSlot from "@/components/ui/ImageSlot";
import { getPerformanceContent } from "./data";

/** Slanted (parallelogram) shape used for the engine image and the red band behind it. */
const slant = "[clip-path:polygon(22%_0,100%_0,78%_100%,0_100%)]";

/**
 * Home-page module: "Load Capacity and Power" — headline, slanted engine image,
 * two stat cards and a 4-point feature strip. Server-rendered.
 */
export default async function Performance() {
  const c = await getPerformanceContent();
  return (
    <section id="performance" className="relative overflow-hidden bg-[linear-gradient(180deg,#fff,#f7f8fb)] py-[60px]">
      {/* soft red corner glow */}
      <div className="pointer-events-none absolute -top-24 -left-24 size-[320px] rounded-full bg-brand/[.07] blur-[2px]" aria-hidden="true" />

      <Container>
        <div className="grid grid-cols-[1fr_1.05fr_.95fr] items-center gap-6 max-[1100px]:grid-cols-1">
          {/* ───── headline ───── */}
          <div>
            <div className="mb-5 flex items-center gap-3">
              <span className="h-[14px] w-[46px] skew-x-[-24deg] bg-brand" aria-hidden="true" />
              <span className="text-[13px] font-bold tracking-[.14em] text-navy uppercase">{c.eyebrow}</span>
              <span className="h-px flex-1 bg-brand max-[1100px]:max-w-[160px]" aria-hidden="true" />
            </div>
            <h2 className="text-[clamp(34px,4.4vw,56px)] leading-[1.02] font-extrabold tracking-[-.03em]">
              {c.titleLead}
              <br />
              <span className="text-brand">{c.titleAccent}</span>
            </h2>
            <p className="mt-5 max-w-[400px] text-[15.5px] leading-[1.6] text-muted">{c.text}</p>
          </div>

          {/* ───── slanted engine image ───── */}
          <div className="relative min-h-[320px] max-[1100px]:min-h-[300px]">
            <div className={`absolute inset-y-0 -left-[6%] w-[96%] bg-brand ${slant}`} aria-hidden="true" />
            <ImageSlot
              id={c.image}
              sizes="(max-width: 1100px) 100vw, 480px"
              icon="gauge"
              className={`absolute inset-0 !rounded-none bg-[linear-gradient(135deg,#dfe4ee,#f4f6fa)] ${slant}`}
              iconClassName="text-[110px] text-navy/15"
            />
          </div>

          {/* ───── stat cards ───── */}
          <div className="grid gap-5">
            {c.stats.map((s) => (
              <div
                key={s.label}
                className="relative flex items-center gap-5 overflow-hidden rounded-[22px] bg-white px-6 py-6 shadow-card before:absolute before:right-0 before:bottom-0 before:h-5 before:w-16 before:rounded-tl-full before:bg-brand before:content-['']"
              >
                <Icon name={s.icon} className="text-[52px] text-brand" />
                <span className="h-14 w-px flex-none bg-line" aria-hidden="true" />
                <div>
                  <span className="block text-[18px] font-semibold text-navy">{s.label}</span>
                  <b className="block text-[clamp(28px,3vw,40px)] leading-[1.1] font-extrabold text-brand">{s.value}</b>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ───── feature strip ───── */}
        <div className="mt-8 grid grid-cols-4 rounded-[22px] bg-white p-4 shadow-card max-[1100px]:grid-cols-2 max-[520px]:grid-cols-1">
          {c.features.map((f) => (
            <div key={f.label.join(" ")} className="flex items-center gap-4 border-l border-line px-5 py-3 first:border-0 max-[1100px]:border-0">
              <Icon name={f.icon} className="text-[44px] text-brand" />
              <span className="text-[16px] leading-[1.25] font-bold text-navy">
                {f.label[0]}
                <br />
                {f.label[1]}
              </span>
            </div>
          ))}
        </div>

        <p className="mt-3 text-[12px] text-muted">{c.note}</p>
      </Container>
    </section>
  );
}