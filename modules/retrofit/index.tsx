// import AppLink from "@/components/ui/AppLink";
// import Button from "@/components/ui/Button";
// import Container from "@/components/ui/Container";
// import Eyebrow from "@/components/ui/Eyebrow";
// import Icon from "@/components/ui/Icon";
// import Photo from "@/components/ui/Photo";
// import type { AssetKey } from "@/lib/assets";
// import { getRetrofitContent } from "./data";

// const tab = "transition-quick rounded-full border px-7 py-[11px] text-[14px] font-bold";
// const tabOff = "border-[#d5d9e3] bg-white text-navy hover:border-brand hover:text-brand";
// const tabOn = "border-brand bg-brand text-white shadow-[0_8px_18px_rgba(225,6,28,.25)]";

// /**
//  * Fully server-rendered: the selected asset comes from `?asset=` on whichever page renders it.
//  * `basePath` = page the tabs link to (default /retrofit; "/" on the home page),
//  * `calcHref` = where "Calculate Benefits" goes (default: the /calculator page).
//  */
// export default async function Retrofit({
//   asset,
//   basePath = "/retrofit",
//   calcHref,
// }: {
//   asset: AssetKey;
//   basePath?: string;
//   calcHref?: string;
// }) {
//   const c = await getRetrofitContent();
//   const cur = c.assets.find((a) => a.key === asset) ?? c.assets[0];
//   return (
//     <section id="retrofit" className="py-[60px]">
//       <Container>
//         <Eyebrow>{c.eyebrow}</Eyebrow>
//         <h2 className="mt-3 mb-2 max-w-[560px] text-[clamp(30px,4vw,44px)] font-extrabold">{c.title}</h2>
//         <p className="text-[14.5px] text-muted">{c.sub}</p>
//         <div className="my-[26px] flex flex-wrap gap-3">
//           {c.assets.map((a) => (
//             <AppLink key={a.key} href={`${basePath}?asset=${a.key}#retrofit`} scroll={false} className={`${tab} ${a.key === cur.key ? tabOn : tabOff}`}>
//               {a.key}
//             </AppLink>
//           ))}
//         </div>
//         <div className="grid grid-cols-[1fr_1.05fr] items-center gap-[26px] rounded-[18px] border border-line bg-white p-[26px] shadow-card max-[850px]:grid-cols-1">
//           <div>
//             <h3 className="mb-2 text-[28px] font-extrabold">{cur.key}</h3>
//             <p className="mb-3.5 max-w-[440px] text-[14px] text-muted">{cur.desc}</p>
//             <div className="mb-5 flex flex-wrap gap-2">
//               {cur.chips.map((x) => (
//                 <span key={x} className="rounded-full bg-[#eef0f5] px-3.5 py-[5px] text-[12px] font-bold text-navy">{x}</span>
//               ))}
//             </div>
//             <div className="flex flex-wrap gap-3">
//               <Button href="/contact">Get a quote for {cur.key.toLowerCase()}</Button>
//               <Button href={calcHref ?? `/calculator?asset=${cur.key}`} variant="lineRed">
//                 <Icon name="calc" className="text-[18px]" /> Calculate Benefits
//               </Button>
//             </div>
//           </div>
//           <div className="img img-truck min-h-[240px]">
//             <Icon name={cur.icon} className="absolute top-[40%] left-1/2 z-[2] -translate-x-1/2 -translate-y-1/2 text-[120px] text-white/80" />
//             {cur.image && <Photo key={cur.key} id={cur.image} sizes="(max-width: 850px) 100vw, 560px" />}
//           </div>
//         </div>
//       </Container>
//     </section>
//   );
// }
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Icon from "@/components/ui/Icon";
import ImageSlot from "@/components/ui/ImageSlot";
import type { AssetKey } from "@/lib/assets";
import CalculatorPopup from "@/modules/calculator/CalculatorPopup";
import { getRetrofitContent, type RetrofitContent } from "./data";

type SolutionCard = RetrofitContent["mono"];

/**
 * One solution card: header (icon, title, text, Learn More) + a single image card.
 * Same layout for Mono-Fuel and Dual-Fuel — only the colours differ.
 */
function Solution({
  data,
  learnMore,
  card,
  iconColor,
  titleColor,
}: {
  data: SolutionCard;
  learnMore: string;
  card: string;
  iconColor: string;
  titleColor: string;
}) {
  return (
    <article className={`flex flex-col rounded-[26px] border p-5 shadow-card ${card}`}>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex max-w-[460px] items-start gap-4">
          <Icon name={data.icon} className={`mt-1 text-[48px] ${iconColor}`} />
          <div>
            <h3 className={`text-[clamp(26px,2.8vw,34px)] leading-[1.1] font-extrabold ${titleColor}`}>{data.title}</h3>
            <p className="mt-1.5 text-[14.5px] leading-[1.5] text-ink">{data.text}</p>
          </div>
        </div>
        <Button href={data.href} size="sm">
          {learnMore} <Icon name="arrow" />
        </Button>
      </div>

      {/* single image card */}
      <div className="mt-5 flex-1 rounded-[20px] bg-white p-5 shadow-[0_8px_24px_rgba(15,23,42,.06)]">
        <ImageSlot
          id={data.image}
          sizes="(max-width: 1020px) 100vw, 560px"
          icon="truck"
          fit="contain"
          className="h-full min-h-[260px] w-full !rounded-none !bg-transparent"
          iconClassName="text-[96px] text-navy/10"
        />
      </div>
    </article>
  );
}

/**
 * "Our Retrofitting Solutions": Mono-Fuel + Dual-Fuel cards (one image card each),
 * feature strip, calculator popup. Server-rendered; only CalculatorPopup is a client island.
 * Images: lib/images keys retrofit.mono / retrofit.dual.
 */
export default async function Retrofit({
  asset = "Trucks",
}: {
  /** pre-selects the Asset Type in the calculator popup (from `?asset=`) */
  asset?: AssetKey;
  /** @deprecated no longer used */
  basePath?: string;
  /** @deprecated no longer used (the button opens the calculator popup) */
  calcHref?: string;
}) {
  const c = await getRetrofitContent();

  return (
    <section id="retrofit" className="scroll-mt-24 py-[60px]">
      {/* 
        Removed <Container> from wrapping the whole section. 
        The section now spans full width. 
      */}
      
      {/* title with red rules - wrapped in Container */}
      <Container>
        <div className="mb-8 flex items-center justify-center gap-5">
          <span className="h-0.5 w-[clamp(32px,10vw,140px)] bg-brand" aria-hidden="true" />
          <h2 className="text-center text-[clamp(26px,3.4vw,40px)] font-extrabold">{c.title}</h2>
          <span className="h-0.5 w-[clamp(32px,10vw,140px)] bg-brand" aria-hidden="true" />
        </div>
      </Container>

      {/* Grid is now edge-to-edge on large screens. 
          We add horizontal padding so it doesn't touch the very edge of the screen. */}
      <div className="grid w-full grid-cols-2 items-stretch gap-5 px-4 max-[1020px]:grid-cols-1 md:px-8">
        <Solution
          data={c.mono}
          learnMore={c.learnMore}
          card="border-[#d9edd3] bg-[linear-gradient(135deg,#e8f6e2,#f6fbf3)]"
          iconColor="text-[#3a9c2f]"
          titleColor="!text-[#0f5c2e]"
        />
        <Solution
          data={c.dual}
          learnMore={c.learnMore}
          card="border-[#f6d3d0] bg-[linear-gradient(135deg,#fdeceb,#fff6f5)]"
          iconColor="text-brand"
          titleColor="!text-brand"
        />
      </div>

      {/* Wrap the remaining elements back in Container to align with the rest of the site */}
      <Container>
        {/* feature strip */}
        <div className="mt-5 grid grid-cols-5 rounded-[22px] bg-white p-3 shadow-card max-[1020px]:grid-cols-2 max-[520px]:grid-cols-1">
          {c.features.map((f) => (
            <div key={f.title} className="flex items-center gap-3 border-l border-line px-4 py-3 first:border-0 max-[1020px]:border-0">
              <Icon name={f.icon} className={`text-[36px] ${f.color}`} />
              <div>
                <b className="block text-[14px] leading-[1.25] text-navy">{f.title}</b>
                {f.text && <span className="text-[12.5px] text-muted">{f.text}</span>}
              </div>
            </div>
          ))}
        </div>

        {/* calculator */}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-center">
          <p className="max-w-[520px] text-[14.5px] font-semibold text-navy">{c.calc.text}</p>
          <div className="flex flex-wrap justify-center gap-3">
            <CalculatorPopup asset={asset}>
              <Icon name="calc" className="text-[18px]" /> Calculate Benefits
            </CalculatorPopup>
            <Button href="/contact">Get a Free Quote</Button>
          </div>
        </div>
      </Container>
    </section>
  );
}