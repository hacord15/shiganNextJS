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
import AppLink from "@/components/ui/AppLink";
import type { AssetKey } from "@/lib/assets";
import CalculatorPopup from "@/modules/calculator/CalculatorPopup";
import { getRetrofitContent, type RetrofitContent } from "./data";
import { getImage } from "@/lib/images";

type CategoryCard = RetrofitContent["categories"][number];

function SolutionCard({ data, learnMore }: { data: CategoryCard; learnMore: string }) {
  return (
    <AppLink
      href={data.href}
      className="group relative block scroll-mt-24 overflow-hidden rounded-card border border-line bg-white shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:border-brand/40 hover:shadow-[0_18px_40px_rgba(15,23,42,.16)] focus-visible:ring-2 focus-visible:ring-brand focus-visible:outline-none"
    >
      {/* Image Section */}
      <div className="overflow-hidden">
        <div className="relative h-[220px] w-full bg-slate-100 transition-transform duration-500 group-hover:scale-105">
          <ImageSlot
            id={data.image}
            sizes="(max-width: 1020px) 100vw, 33vw"
            icon={data.icon}
            fit="cover"
            className="h-full w-full object-cover"
            iconClassName="text-[64px] text-slate-300"
          />
        </div>
      </div>

      {/* Floating Icon */}
      <div className="absolute top-[190px] left-5 z-[3] grid size-[42px] place-items-center rounded-[10px] bg-brand text-[22px] text-white transition-colors duration-300 group-hover:bg-brand-d">
        <Icon name={data.icon} />
      </div>

      {/* Content Section */}
      <div className="px-5 pt-[30px] pb-5">
        <h3 className="mb-1 text-[18px] font-extrabold text-navy transition-colors duration-300 group-hover:text-brand">
          {data.title}
        </h3>
        <p className="mb-4 text-[13px] text-muted">{data.subtitle}</p>

        <ul className="space-y-2.5">
          {data.bullets.map((bullet, idx) => (
            <li key={idx} className="flex items-start gap-2 text-[13.5px] font-medium text-navy">
              <Icon name="checkCircle" className="mt-0.5 shrink-0 text-[16px] text-brand" />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>

        <span className="mt-5 inline-flex items-center gap-1.5 text-[13px] font-bold text-brand transition-all duration-300 group-hover:gap-3">
          {learnMore} <Icon name="arrow" />
        </span>
      </div>
    </AppLink>
  );
}

export default async function Retrofit({
  asset = "Trucks",
}: {
  asset?: AssetKey;
  basePath?: string;
  calcHref?: string;
}) {
  const c = await getRetrofitContent();

  // Split the categories: 3 for the first row, 2 for the second row
  const topRow = c.categories.slice(0, 3);
  const bottomRow = c.categories.slice(3, 5);

  const heroImg = getImage("retrofit.automotive");

  return (
    <section id="retrofit" className="scroll-mt-24 py-[60px]">
      <Container>
        {/* Hero Banner */}
        <div className="mb-10 grid grid-cols-[1fr_1.1fr] items-center gap-5 rounded-[20px] bg-[linear-gradient(110deg,#fff_40%,#f4f7fb)] p-9 max-[850px]:grid-cols-1 max-[850px]:p-6 border border-slate-100 shadow-sm">
          <div>
            <div className="mb-2 text-[13px] font-extrabold uppercase tracking-[.08em] text-brand">
              Engineering Excellence
            </div>
            <h2 className="mb-4 text-[clamp(32px,4.4vw,46px)] font-extrabold text-navy leading-[1.1]">
              {c.title}
            </h2>
            <p className="max-w-[420px] text-[15px] leading-[1.6] text-muted mb-6">
              Our comprehensive suite of retrofit solutions transforms your existing fleet across multiple sectors — from road and rail to marine and power generation.
            </p>
            
            {/* 👈 ADDED LEARN MORE BUTTON HERE */}
            <Button href="/retrofit-solutions">
              Learn More <Icon name="arrow" />
            </Button>
          </div>
          <div className="relative overflow-hidden rounded-xl h-[280px] w-full shadow-lg">
            <img 
              src={heroImg.src} 
              alt={heroImg.alt}
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        {/* Categories - Row 1 (3 cards) */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3 mb-6">
          {topRow.map((cat) => (
            <SolutionCard key={cat.title} data={cat} learnMore={c.learnMore} />
          ))}
        </div>

        {/* Categories - Row 2 (2 cards) */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 mb-10">
          {bottomRow.map((cat) => (
            <SolutionCard key={cat.title} data={cat} learnMore={c.learnMore} />
          ))}
        </div>

        {/* Features & Calculator */}
        <div className="rounded-[22px] bg-white p-4 shadow-card border border-line">
          <div className="grid grid-cols-5 gap-4 max-[1020px]:grid-cols-2 max-[520px]:grid-cols-1">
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
          
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6 px-4">
            <p className="max-w-[520px] text-[14.5px] font-semibold text-navy">{c.calc.text}</p>
            <div className="flex flex-wrap gap-3">
              <CalculatorPopup asset={asset}>
                <Icon name="calc" className="text-[18px]" /> Calculate Benefits
              </CalculatorPopup>
              <Button href="/contact">Get a Free Quote</Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}