// import type { Metadata } from "next";
// import Button from "@/components/ui/Button";
// import Container from "@/components/ui/Container";
// import Eyebrow from "@/components/ui/Eyebrow";
// import Icon, { type IconName } from "@/components/ui/Icon";
// import ImageSlot from "@/components/ui/ImageSlot";
// import type { ImageKey } from "@/lib/images";

// export const metadata: Metadata = {
//   title: "CNG/LNG Retrofit & Dual Fuel Solutions",
//   description: "Convert existing diesel assets to cleaner, more cost-efficient and compliant CNG, LNG or dual-fuel systems.",
// };

// /* ───────────────────────── CONTENT (edit text here) ───────────────────────── */

// type TitlePart = { text: string; accent?: boolean };

// const content: {
//   hero: { badge: string; title: string[]; text: string; image: ImageKey; benefits: { icon: IconName; tone: "red" | "green"; label: string[] }[] };
//   intro: { image: ImageKey; title: TitlePart[]; text: string; card: { title: TitlePart[]; points: string[] } };
//   assets: { eyebrow: string; title: TitlePart[]; items: { icon: IconName; image: ImageKey; title: string; text: string; href: string; }[] };
//   compliance: { title: string[]; text: string; badges: string[][] };
//   process: { eyebrow: string; title: TitlePart[]; text: string; steps: { icon: IconName; title: string; text: string }[] };
//   faq: { eyebrow: string; title: string[]; image: ImageKey; items: { q: string; a: string }[] };
//   cta: { title: string[]; text: string; button: { label: string; href: string } };
// } = {
//   hero: {
//     badge: "Retrofitting Solutions",
//     title: ["CNG/LNG Retrofit", "& Dual Fuel Solutions"],
//     text: "Convert your existing diesel assets to cleaner, more cost-efficient and compliant fuel systems.",
//     image: "rs.hero",
//     benefits: [
//       { icon: "coins", tone: "red", label: ["Lower", "Fuel Cost"] },
//       { icon: "leaf", tone: "green", label: ["Reduced", "Emissions"] },
//       { icon: "shield", tone: "green", label: ["Regulatory", "Compliant"] },
//     ],
//   },
//   intro: {
//     image: "rs.engine",
//     title: [{ text: "What is " }, { text: "CNG/LNG Retrofit", accent: true }, { text: " & Dual " }, { text: "Fuel?", accent: true }],
//     text: "A proven conversion solution that modifies existing diesel assets to run on Compressed Natural Gas (CNG), Liquefied Natural Gas (LNG) or a Dual Fuel (Diesel + CNG/LNG) system — delivering lower operating costs and cleaner emissions without replacing your assets.",
//     card: {
//       title: [{ text: "Fuel-Cost Savings & " }, { text: "Emission Benefits", accent: true }],
//       points: [
//         "Up to 30–50% lower fuel cost",
//         "Significant reduction in CO₂, NOx and PM",
//         "Supports cleaner & greener operations",
//         "Helps meet current and future emission norms",
//       ],
//     },
//   },
//   assets: {
//   eyebrow: "Assets we retrofit",
//   title: [{ text: "Versatile Retrofitting for " }, { text: "Multiple Assets", accent: true }],
//   items: [
//     { icon: "truck", image: "rs.trucks", title: "Trucks", text: "Lower running cost, cleaner & compliant fleet", href: "/retrofit/trucks" },
//     { icon: "bus", image: "rs.buses", title: "Buses", text: "Cost-efficient, low-emission public & private transport", href: "/retrofit/buses" },
//     { icon: "ship", image: "rs.vessels", title: "Vessels", text: "Cleaner combustion for marine operations", href: "/retrofit/vessels" },
//     { icon: "bolt", image: "rs.generators", title: "Generators", text: "Economical, reliable and lower emission power", href: "/retrofit/generators" },
//   ],
// },
//   compliance: {
//     title: ["Approval &", "Compliance"],
//     text: "Our retrofitting solutions are designed and delivered as per applicable government and regulatory standards, ensuring safe and legal operation.",
//     badges: [["ICAT / ARAI", "Approved"], ["RTO", "Compliant"], ["Emission Norms Compliant", "(BS-VI / Equivalent)"]],
//   },
//   process: {
//     eyebrow: "Our process",
//     title: [{ text: "How It " }, { text: "Works", accent: true }],
//     text: "A simple, end-to-end process for a safe, compliant and reliable retrofit.",
//     steps: [
//       { icon: "search", title: "1. Survey & Assessment", text: "Evaluate asset, usage profile and feasibility" },
//       { icon: "wrench", title: "2. Installation", text: "Retrofit approved CNG/LNG or dual fuel kit with certified components" },
//       { icon: "clipboardList", title: "3. Testing & Calibration", text: "Ensure performance, safety and emission compliance" },
//       { icon: "shield", title: "4. Approval & Registration", text: "Support for statutory inspection, certification and RTO approval" },
//       { icon: "headset", title: "5. After-Sales Service", text: "Periodic check-ups, maintenance and performance support" },
//     ],
//   },
//   faq: {
//     eyebrow: "FAQs",
//     title: ["Frequently", "Asked Questions"],
//     image: "rs.cng",
//     items: [
//       { q: "What is the difference between CNG, LNG and Dual Fuel?", a: "CNG and LNG are natural-gas fuels: CNG is stored as compressed gas, LNG as a liquid with higher energy density (suited to long-haul and marine use). Dual Fuel keeps your diesel system and replaces a share of the diesel with CNG or LNG, so the asset can still run on diesel alone." },
//       { q: "Can my existing vehicle/asset be retrofitted?", a: "Most diesel engines in sound condition can be evaluated for retrofit. Our survey looks at the engine type, age, condition and how the asset is used, and we confirm feasibility before any work begins." },
//       { q: "How much fuel cost can I save?", a: "Savings depend on your running distance, fuel efficiency and the price gap between diesel and gas. Many operators target up to 30–50% lower fuel cost — use our savings calculator to estimate it for your own fleet." },
//       { q: "Is the retrofit approved by regulatory authorities?", a: "Retrofits use certified kits and components and follow applicable regulations. We support the statutory inspection, certification and RTO approval steps so the asset can operate legally." },
//       { q: "What maintenance is required after retrofitting?", a: "Periodic check-ups cover the gas system, cylinders, hoses, filters and calibration, along with regular engine servicing. Our after-sales team provides scheduled maintenance and performance support." },
//     ],
//   },
//   cta: {
//     title: ["Ready to Retrofit", "Your Fleet or Assets?"],
//     text: "Reduce fuel costs, meet emission norms and extend the life of your assets with Shigan's retrofitting solutions.",
//     button: { label: "Talk to Our Experts", href: "/contact" },
//   },
// };

// /* ───────────────────────── HELPERS ───────────────────────── */

// /** Heading with some words in brand red. */
// function AccentTitle({ parts }: { parts: TitlePart[] }) {
//   return (
//     <>
//       {parts.map((p, i) => (
//         <span key={i} className={p.accent ? "text-brand" : undefined}>
//           {p.text}
//         </span>
//       ))}
//     </>
//   );
// }

// /* ───────────────────────── PAGE ───────────────────────── */

// export default function RetrofitSolutionsPage() {
//   const { hero, intro, assets, compliance, process, faq, cta } = content;

//   return (
//     <>
//       {/* 1 ─ HERO */}
//       <section className="relative overflow-hidden bg-[linear-gradient(100deg,#0a111d_0%,#141f2e_55%,#26303d_100%)] text-white">
//         <div className="absolute top-0 right-0 h-full w-[20%] bg-brand/85 [clip-path:polygon(60%_0,100%_0,100%_100%,10%_100%)] max-[900px]:hidden" aria-hidden="true" />
//         <div className="hero-media absolute inset-y-0 right-0 w-[55%] max-[900px]:w-full max-[900px]:opacity-40" aria-hidden="true">
//           <ImageSlot
//             id={hero.image}
//             sizes="(max-width: 900px) 100vw, 660px"
//             icon="truck"
//             priority
//             className="absolute inset-0 !rounded-none bg-[linear-gradient(135deg,#243247,#3a4a63)]"
//             iconClassName="text-[140px] text-white/15"
//           />
//         </div>
//         <Container className="relative z-[2] py-14 max-[900px]:py-10">
//           <div className="max-w-[560px]">
//             <span className="inline-block bg-brand px-2.5 py-1 text-[12px] font-extrabold tracking-[.06em] text-white uppercase">{hero.badge}</span>
//             <h1 className="mt-4 mb-3 text-[clamp(34px,4.6vw,58px)] leading-[1.05] font-extrabold tracking-[-.03em] text-white">
//               {hero.title[0]}
//               <br />
//               {hero.title[1]}
//             </h1>
//             <p className="max-w-[460px] text-[17px] leading-[1.4] text-white/90">{hero.text}</p>
//             <div className="mt-7 flex flex-wrap items-center gap-y-4">
//               {hero.benefits.map((b) => (
//                 <div key={b.label.join(" ")} className="flex items-center gap-3 border-l border-white/25 px-5 first:border-0 first:pl-0">
//                   <Icon name={b.icon} className={`text-[34px] ${b.tone === "red" ? "text-brand" : "text-[#4cd27a]"}`} />
//                   <span className="text-[15px] leading-[1.2] font-semibold">
//                     {b.label[0]}
//                     <br />
//                     {b.label[1]}
//                   </span>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </Container>
//       </section>

//       {/* 2 ─ INTRO + BENEFITS CARD */}
//       <section className="py-12">
//         <Container className="grid grid-cols-[.9fr_1.1fr_1.1fr] items-center gap-8 max-[1020px]:grid-cols-1">
//           <div className="relative min-h-[220px]">
//             <div className="absolute inset-y-0 left-0 w-[78%] bg-brand [clip-path:polygon(25%_0,100%_0,62%_100%,0_100%)]" aria-hidden="true" />
//             <ImageSlot
//               id={intro.image}
//               sizes="(max-width: 1020px) 100vw, 320px"
//               icon="wrench"
//               fit="contain"
//               className="absolute inset-0 !rounded-none !bg-transparent"
//               iconClassName="text-white/40"
//             />
//           </div>
//           <div className="border-r border-line pr-8 max-[1020px]:border-0 max-[1020px]:pr-0">
//             <h2 className="mb-3 text-[clamp(26px,3vw,34px)] leading-[1.15] font-extrabold">
//               <AccentTitle parts={intro.title} />
//             </h2>
//             <p className="text-[14px] leading-[1.6] text-ink">{intro.text}</p>
//           </div>
//           <div className="rounded-2xl border border-[#f9dcdc] bg-[linear-gradient(135deg,#fdeeee,#fdf3f3)] p-6 shadow-card">
//             <div className="mb-4 flex items-center gap-3">
//               <Icon name="leaf" className="text-[40px] text-leaf" />
//               <h3 className="text-[22px] leading-[1.15] font-extrabold">
//                 <AccentTitle parts={intro.card.title} />
//               </h3>
//             </div>
//             <ul className="grid gap-2.5">
//               {intro.card.points.map((p) => (
//                 <li key={p} className="flex items-center gap-2.5 text-[13.5px]">
//                   <span className="grid size-[18px] flex-none place-items-center rounded-full bg-brand text-[11px] text-white">
//                     <Icon name="check" />
//                   </span>
//                   {p}
//                 </li>
//               ))}
//             </ul>
//           </div>
//         </Container>
//       </section>

//       {/* 3 ─ ASSETS WE RETROFIT */}
//     {/* 3 ─ ASSETS WE RETROFIT */}
// <section className="py-10">
//   <Container>
//     <Eyebrow>{assets.eyebrow}</Eyebrow>
//     <h2 className="mt-2 text-[clamp(28px,3.4vw,40px)] font-extrabold">
//       <AccentTitle parts={assets.title} />
//     </h2>
//     <span className="mt-3 mb-7 block h-[3px] w-[60px] bg-brand" />

//     <div className="grid grid-cols-4 gap-5 max-[900px]:grid-cols-2 max-[520px]:grid-cols-1">
//       {assets.items.map((a) => (
//         <a
//           key={a.title}
//           href={a.href}
//           className="group relative block overflow-hidden rounded-xl bg-white shadow-card transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-xl hover:ring-2 hover:ring-brand/30 focus-visible:ring-2 focus-visible:ring-brand/50 focus-visible:outline-none"
//         >
//           <ImageSlot
//             id={a.image}
//             sizes="(max-width: 900px) 50vw, 280px"
//             icon={a.icon}
//             className="h-[130px] !rounded-none bg-[linear-gradient(135deg,#cfd8e4,#eef1f6)] transition-transform duration-500 ease-out group-hover:scale-[1.05]"
//           />

//           <div className="flex gap-3 p-4">
//             <Icon
//               name={a.icon}
//               className="mt-0.5 text-[34px] text-brand transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3"
//             />
//             <div>
//               <h3 className="text-[17px] transition-colors duration-300 group-hover:text-brand">
//                 {a.title}
//               </h3>
//               <p className="text-[13px] leading-[1.4] text-muted">{a.text}</p>
//             </div>
//           </div>

//           {/* Hover-revealed link hint */}
//           <span className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-brand px-3 py-1 text-[11px] font-bold text-white opacity-0 translate-y-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
//             View
//             <Icon name="arrow" className="text-[12px] transition-transform duration-300 group-hover:translate-x-0.5" />
//           </span>
//         </a>
//       ))}
//     </div>
//   </Container>
// </section>

//       {/* 4 ─ APPROVAL & COMPLIANCE BAR */}
//       <section className="py-6">
//         <Container>
//           <div className="flex flex-wrap items-center gap-6 rounded-2xl bg-[#1e2a3a] px-7 py-5 text-white max-[1020px]:gap-4">
//             <Icon name="clipboardCheck" className="text-[54px] text-brand" />
//             <h2 className="border-r border-white/20 pr-6 text-[24px] leading-[1.15] font-extrabold text-white max-[1020px]:border-0">
//               {compliance.title[0]}
//               <br />
//               {compliance.title[1]}
//             </h2>
//             <p className="max-w-[330px] flex-1 text-[13px] leading-[1.5] text-white/90">{compliance.text}</p>
//             <div className="flex flex-wrap gap-6 border-l border-white/20 pl-6 max-[1020px]:border-0 max-[1020px]:pl-0">
//               {compliance.badges.map((b) => (
//                 <div key={b[0]} className="flex items-center gap-2.5">
//                   <span className="grid size-[30px] flex-none place-items-center rounded-full bg-[#2ecc71] text-[18px] text-white">
//                     <Icon name="check" />
//                   </span>
//                   <span className="text-[13px] leading-[1.25] font-semibold">
//                     {b[0]}
//                     <br />
//                     <span className="text-[12px] font-medium">{b[1]}</span>
//                   </span>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </Container>
//       </section>

//       {/* 5 ─ HOW IT WORKS */}
//       <section className="py-10">
//         <Container>
//           <div className="mb-8 flex flex-wrap items-center gap-x-8 gap-y-3">
//             <div>
//               <Eyebrow>{process.eyebrow}</Eyebrow>
//               <h2 className="mt-1 text-[clamp(28px,3.4vw,40px)] font-extrabold">
//                 <AccentTitle parts={process.title} />
//               </h2>
//             </div>
//             <p className="max-w-[300px] border-l-2 border-brand pl-4 text-[14px] text-ink">{process.text}</p>
//           </div>
//           <ol className="grid grid-cols-5 gap-5 max-[900px]:grid-cols-2 max-[520px]:grid-cols-1">
//             {process.steps.map((s, i) => (
//               <li key={s.title} className="relative pt-7">
//                 <span className="absolute top-0 left-1/2 z-[1] grid size-[60px] -translate-x-1/2 place-items-center rounded-full bg-brand-soft text-[28px] text-brand shadow-[0_6px_16px_rgba(225,6,28,.12)]">
//                   <Icon name={s.icon} />
//                 </span>
//                 <div className="h-full rounded-xl bg-white px-4 pt-10 pb-5 text-center shadow-card">
//                   <h3 className="mb-2 text-[15px] leading-[1.25]">{s.title}</h3>
//                   <p className="text-[13px] leading-[1.4] text-muted">{s.text}</p>
//                 </div>
//                 {i < process.steps.length - 1 && (
//                   <Icon name="chevR" className="absolute top-1/2 -right-[19px] z-[2] text-[18px] text-brand max-[900px]:hidden" />
//                 )}
//               </li>
//             ))}
//           </ol>
//         </Container>
//       </section>

//       {/* 6 ─ FAQ (native <details>: no client JS) */}
//       <section className="py-10">
//         <Container className="grid grid-cols-[1fr_1.5fr] items-center gap-8 max-[1020px]:grid-cols-1">
//           <div className="flex items-center gap-6">
//             <ImageSlot
//               id={faq.image}
//               sizes="220px"
//               icon="fuel"
//               className="h-[200px] w-[44%] flex-none !rounded-none bg-[linear-gradient(135deg,#b9c7b9,#e3ebe3)] [clip-path:polygon(0_0,100%_0,82%_100%,0_100%)]"
//             />
//             <div className="border-l-[3px] border-brand pl-4">
//               <span className="text-[16px] font-extrabold text-brand">{faq.eyebrow}</span>
//               <h2 className="mt-1 text-[clamp(24px,2.6vw,32px)] leading-[1.15] font-extrabold">
//                 {faq.title[0]}
//                 <br />
//                 {faq.title[1]}
//               </h2>
//             </div>
//           </div>
//           <div className="grid gap-2.5">
//             {faq.items.map((f) => (
//               <details key={f.q} className="group rounded-lg border border-line bg-white shadow-[0_2px_8px_rgba(15,23,42,.05)]">
//                 <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-4 py-2.5 text-[13.5px] font-semibold text-navy [&::-webkit-details-marker]:hidden">
//                   {f.q}
//                   <Icon name="plus" className="text-[16px] group-open:hidden" />
//                   <Icon name="minus" className="hidden text-[16px] group-open:block" />
//                 </summary>
//                 <p className="px-4 pb-3.5 text-[13px] leading-[1.6] text-muted">{f.a}</p>
//               </details>
//             ))}
//           </div>
//         </Container>
//       </section>

//       {/* 7 ─ CTA BAND */}
//       <section className="pt-6 pb-14">
//         <Container>
//           <div className="flex flex-wrap items-center gap-6 rounded-[22px] bg-[linear-gradient(100deg,#b80416,#e1061c_60%,#c4051a)] px-8 py-7 text-white shadow-[0_18px_40px_rgba(225,6,28,.28)] max-[900px]:justify-center max-[900px]:text-center">
//             <div className="flex items-center gap-6 border-r border-white/30 pr-6 max-[900px]:border-0 max-[900px]:pr-0">
//               <Icon name="leaf" className="text-[58px] text-white/90" />
//               <h2 className="text-[clamp(24px,2.6vw,32px)] leading-[1.15] font-extrabold text-white">
//                 {cta.title[0]}
//                 <br />
//                 {cta.title[1]}
//               </h2>
//             </div>
//             <p className="max-w-[360px] flex-1 text-[14.5px] leading-[1.5] text-white/95">{cta.text}</p>
//             <Button href={cta.button.href} variant="white" size="xl" className="!px-8 !text-[16px] font-extrabold">
//               {cta.button.label} <Icon name="arrow" />
//             </Button>
//           </div>
//         </Container>
//       </section>
//     </>
//   );
// }
import AppLink from "@/components/ui/AppLink";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import Icon, { type IconName } from "@/components/ui/Icon";
import ImageSlot from "@/components/ui/ImageSlot";
import PageHero from "@/components/ui/PageHero";
import type { ImageKey } from "@/lib/images";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/retrofit-solutions");

/* ───────────────────────── CONTENT (edit text here) ───────────────────────── */

type TitlePart = { text: string; accent?: boolean };

const content: {
  hero: { eyebrow: string; title: string; text: string; benefits: { icon: IconName; tone: "red" | "green"; label: string[] }[] };
  toc: { label: string; href: string }[];
  intro: { image: ImageKey; title: TitlePart[]; text: string; card: { title: TitlePart[]; points: string[] } };
  assets: { eyebrow: string; title: TitlePart[]; items: { icon: IconName; image: ImageKey; title: string; text: string; href: string }[] };
  considerations: {
    eyebrow: string;
    title: TitlePart[];
    text: string;
    items: {
      id: string;
      icon: IconName;
      topic: string;
      summary: string;
      points: string[];
      chip?: string;
      link?: { label: string; href: string };
      cta?: { label: string; href: string };
      dark?: boolean;
    }[];
  };
  kits: { eyebrow: string; title: TitlePart[]; text: string; points: string[]; button: { label: string; href: string } };
  compliance: { title: string[]; text: string; badges: string[][] };
  process: { eyebrow: string; title: TitlePart[]; text: string; steps: { icon: IconName; title: string; text: string }[] };
  faq: { eyebrow: string; title: string[]; image: ImageKey; items: { q: string; a: string }[] };
  cta: { title: string[]; text: string; button: { label: string; href: string } };
} = {
  hero: {
    eyebrow: "Retrofitting Solutions",
    title: "CNG/LNG Retrofit & Dual Fuel Solutions",
    text: "Convert your existing diesel assets to cleaner, more cost-efficient and compliant fuel systems.",
    benefits: [
      { icon: "coins", tone: "red", label: ["Lower", "Fuel Cost"] },
      { icon: "leaf", tone: "green", label: ["Reduced", "Emissions"] },
      { icon: "shield", tone: "green", label: ["Regulatory", "Compliant"] },
    ],
  },

  toc: [
    { label: "Overview", href: "#overview" },
    { label: "Assets", href: "#assets" },
    { label: "Key factors", href: "#considerations" },
    { label: "Kit components", href: "#kit-components" },
    { label: "Compliance", href: "#compliance" },
    { label: "Process", href: "#process" },
    { label: "FAQs", href: "#faqs" },
  ],

  intro: {
    image: "rs.engine",
    title: [{ text: "What is " }, { text: "CNG/LNG Retrofit", accent: true }, { text: " & Dual " }, { text: "Fuel?", accent: true }],
    text: "A proven conversion solution that modifies existing diesel assets to run on Compressed Natural Gas (CNG), Liquefied Natural Gas (LNG) or a Dual Fuel (Diesel + CNG/LNG) system — delivering lower operating costs and cleaner emissions without replacing your assets.",
    card: {
      title: [{ text: "Fuel-Cost Savings & " }, { text: "Emission Benefits", accent: true }],
      points: [
        "Up to 30–50% lower fuel cost",
        "Significant reduction in CO₂, NOx and PM",
        "Supports cleaner & greener operations",
        "Helps meet current and future emission norms",
      ],
    },
  },

  assets: {
    eyebrow: "Assets we retrofit",
    title: [{ text: "Versatile Retrofitting for " }, { text: "Multiple Assets", accent: true }],
    // ✅ UPDATED TO 5 SOLUTIONS MATCHING THE NAVBAR
    items: [
      { 
        icon: "truck", 
        image: "retrofit.automotive", 
        title: "Automobile", 
        text: "Cars, buses, trucks & prime movers",
        href: "/retrofit-solutions/automobile" 
      },
      { 
        icon: "train", 
        image: "retrofit.locomotive", 
        title: "Locomotive", 
        text: "CNG/LNG dual fuel for rail",
        href: "/retrofit-solutions/locomotive" 
      },
      { 
        icon: "ship", 
        image: "retrofit.marine", 
        title: "Marine", 
        text: "Commercial & inland vessels",
        href: "/retrofit-solutions/marine" 
      },
      { 
        icon: "excavator", 
        image: "retrofit.offHighway", 
        title: "Off-Highway", 
        text: "Mining & construction equipment",
        href: "/retrofit-solutions/off-highway" 
      },
      { 
        icon: "generator", 
        image: "retrofit.gensets", 
        title: "Gensets", 
        text: "Power generation & backup systems",
        href: "/retrofit-solutions/gensets" 
      },
    ],
  },

  considerations: {
    eyebrow: "Before you convert",
    title: [{ text: "What to know before you " }, { text: "convert", accent: true }],
    text: "Seven practical factors that decide whether retrofitting makes sense for your fleet — each explained briefly.",
    items: [
      {
        id: "fuel-stations",
        icon: "fuel",
        topic: "Fuel station availability",
        summary: "Gas only helps if you can refuel when you need to. Before recommending a fuel, we check how well CNG or LNG stations cover the routes your fleet actually runs.",
        points: ["Route-by-route check of station coverage", "Dual-fuel as a fallback where stations are sparse", "Refuelling stops planned together with tank range"],
      },
      {
        id: "conversion-cost",
        icon: "coins",
        topic: "Conversion cost",
        summary: "The upfront cost isn't a fixed number — it depends on the vehicle and the system you choose. We quote after a survey so the price matches your asset.",
        points: ["Vehicle type and engine", "Mono-fuel or dual-fuel system", "Cylinder capacity (CNG) or tank size (LNG)", "Certified kit and installation scope"],
      },
      {
        id: "load-and-power",
        icon: "gauge",
        topic: "Load capacity and power",
        summary: "Gas storage adds weight and takes space, so conversion is planned around the work the vehicle does — especially when it runs loaded.",
        points: ["Cylinder size and placement planned to protect payload", "Engine calibrated for loaded running", "Performance tested before handover"],
      },
      {
        id: "maintenance",
        icon: "wrench",
        topic: "Maintenance cost",
        summary: "A converted vehicle needs a few extra checks on the gas system, on top of normal engine servicing. We set out the schedule up front so there are no surprises.",
        points: ["Periodic checks: gas system, cylinders, hoses and filters", "Regular engine servicing continues as before", "Net running cost = fuel savings minus these service items"],
      },
      {
        id: "payback",
        icon: "clock",
        topic: "Payback period",
        summary: "Payback depends on how hard the asset works. Fleets with heavy daily running and a wide diesel-to-gas price gap can recover the conversion cost in roughly a year; lighter use takes longer.",
        points: ["Long daily running distance", "Wide price gap between diesel and gas", "Gas stations close to the route, with few detours"],
        link: { label: "Estimate it for your fleet", href: "/calculator" },
      },
      {
        id: "icat",
        icon: "clipboardCheck",
        topic: "ICAT certification",
        summary: "ICAT approval is what makes a conversion legal to run and register. It is granted for specific kits and vehicle models, so coverage depends on your vehicle.",
        points: ["Supports RTO approval and registration", "Keeps the vehicle compliant with regulations", "We confirm what is covered for your vehicle before you commit"],
      },
      {
        id: "model-compatibility",
        icon: "search",
        topic: "CNG model compatibility",
        summary: "Our CNG conversion programme covers a wide range of vehicles — 200+ models. Tell us yours and we will check whether it is on the approved list.",
        points: ["Share your vehicle's make, model, year and engine type", "We check it against the approved list", "If CNG isn't covered, we look at dual-fuel options"],
        chip: "200+ models",
        cta: { label: "Check my vehicle", href: "/contact" },
        dark: true,
      },
    ],
  },

  kits: {
    eyebrow: "Kit components",
    title: [{ text: "The " }, { text: "Kit Components", accent: true }, { text: " Behind Every Retrofit" }],
    text: "Every conversion is built around a certified kit — the cylinders, regulators, injectors, ECU and wiring that let your engine run safely on CNG, LNG or dual fuel. Explore the full range of components, specifications and compatible models.",
    points: ["Certified, application-matched kits", "Cylinders, regulators, injectors & ECU", "Genuine spares and service support"],
    button: { label: "Explore Kit Components", href: "/kit-component" },
  },

  compliance: {
    title: ["Approval &", "Compliance"],
    text: "Our retrofitting solutions are designed and delivered as per applicable government and regulatory standards, ensuring safe and legal operation.",
    badges: [["ICAT / ARAI", "Approved"], ["RTO", "Compliant"], ["Emission Norms Compliant", "(BS-VI / Equivalent)"]],
  },

  process: {
    eyebrow: "Our process",
    title: [{ text: "How It " }, { text: "Works", accent: true }],
    text: "A simple, end-to-end process for a safe, compliant and reliable retrofit.",
    steps: [
      { icon: "search", title: "1. Survey & Assessment", text: "Evaluate asset, usage profile and feasibility" },
      { icon: "wrench", title: "2. Installation", text: "Retrofit approved CNG/LNG or dual fuel kit with certified components" },
      { icon: "clipboardList", title: "3. Testing & Calibration", text: "Ensure performance, safety and emission compliance" },
      { icon: "shield", title: "4. Approval & Registration", text: "Support for statutory inspection, certification and RTO approval" },
      { icon: "headset", title: "5. After-Sales Service", text: "Periodic check-ups, maintenance and performance support" },
    ],
  },

  faq: {
    eyebrow: "FAQs",
    title: ["Frequently", "Asked Questions"],
    image: "rs.cng",
    items: [
      { q: "What is the difference between CNG, LNG and Dual Fuel?", a: "CNG and LNG are natural-gas fuels: CNG is stored as compressed gas, LNG as a liquid with higher energy density (suited to long-haul and marine use). Dual Fuel keeps your diesel system and replaces a share of the diesel with CNG or LNG, so the asset can still run on diesel alone." },
      { q: "Can my existing vehicle/asset be retrofitted?", a: "Most diesel engines in sound condition can be evaluated for retrofit. Our survey looks at the engine type, age, condition and how the asset is used, and we confirm feasibility before any work begins." },
      { q: "How much fuel cost can I save?", a: "Savings depend on your running distance, fuel efficiency and the price gap between diesel and gas. Many operators target up to 30–50% lower fuel cost — use our savings calculator to estimate it for your own fleet." },
      { q: "Is the retrofit approved by regulatory authorities?", a: "Retrofits use certified kits and components and follow applicable regulations. We support the statutory inspection, certification and RTO approval steps so the asset can operate legally." },
      { q: "What maintenance is required after retrofitting?", a: "Periodic check-ups cover the gas system, cylinders, hoses, filters and calibration, along with regular engine servicing. Our after-sales team provides scheduled maintenance and performance support." },
    ],
  },

  cta: {
    title: ["Ready to Retrofit", "Your Fleet or Assets?"],
    text: "Reduce fuel costs, meet emission norms and extend the life of your assets with Shigan's retrofitting solutions.",
    button: { label: "Talk to Our Experts", href: "/contact" },
  },
};

/* ───────────────────────── HELPERS ───────────────────────── */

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

function Tick() {
  return (
    <span className="mt-0.5 grid size-[18px] flex-none place-items-center rounded-full bg-brand text-[11px] text-white">
      <Icon name="check" />
    </span>
  );
}

/* ───────────────────────── PAGE ───────────────────────── */

export default function RetrofitSolutionsPage() {
  const { hero, toc, intro, assets, considerations, kits, compliance, process, faq, cta } = content;

  return (
    <>
      <PageHero eyebrow={hero.eyebrow} title={hero.title} text={hero.text} />

      {/* 2 ─ BENEFITS STRIP */}
      <section className="border-b border-line bg-white">
        <Container className="flex flex-wrap items-center gap-y-3 py-5">
          {hero.benefits.map((b) => (
            <div key={b.label.join(" ")} className="flex items-center gap-3 border-l border-line px-6 first:border-0 first:pl-0 max-[520px]:border-0 max-[520px]:pl-0">
              <Icon name={b.icon} className={`text-[32px] ${b.tone === "red" ? "text-brand" : "text-leaf"}`} />
              <span className="text-[14.5px] leading-[1.2] font-semibold text-navy">
                {b.label[0]}
                <br />
                {b.label[1]}
              </span>
            </div>
          ))}
        </Container>
      </section>

      {/* 3 ─ ON-THIS-PAGE NAV */}
      <nav aria-label="On this page" className="sticky top-[68px] z-40 border-b border-line bg-white/90 backdrop-blur-[10px]">
        <Container className="flex gap-2 overflow-x-auto py-3 [scrollbar-width:none]">
          {toc.map((t) => (
            <AppLink
              key={t.href}
              href={t.href}
              className="transition-quick flex-none rounded-full border border-line bg-white px-4 py-1.5 text-[13px] font-semibold text-navy hover:border-brand hover:text-brand"
            >
              {t.label}
            </AppLink>
          ))}
        </Container>
      </nav>

      {/* 4 ─ WHAT IS IT */}
      <section id="overview" className="scroll-mt-32 py-12">
        <Container className="grid grid-cols-[.9fr_1.1fr_1.1fr] items-center gap-8 max-[1020px]:grid-cols-1">
          <div className="relative min-h-[220px]">
            <div className="absolute inset-y-0 left-0 w-[78%] bg-brand [clip-path:polygon(25%_0,100%_0,62%_100%,0_100%)]" aria-hidden="true" />
            <ImageSlot
              id={intro.image}
              sizes="(max-width: 1020px) 100vw, 320px"
              icon="wrench"
              fit="contain"
              className="absolute inset-0 !rounded-none !bg-transparent"
              iconClassName="text-white/40"
            />
          </div>
          <div className="border-r border-line pr-8 max-[1020px]:border-0 max-[1020px]:pr-0">
            <h2 className="mb-3 text-[clamp(26px,3vw,34px)] leading-[1.15] font-extrabold">
              <AccentTitle parts={intro.title} />
            </h2>
            <p className="text-[14px] leading-[1.6] text-ink">{intro.text}</p>
          </div>
          <div className="rounded-2xl border border-[#f9dcdc] bg-[linear-gradient(135deg,#fdeeee,#fdf3f3)] p-6 shadow-card">
            <div className="mb-4 flex items-center gap-3">
              <Icon name="leaf" className="text-[40px] text-leaf" />
              <h3 className="text-[22px] leading-[1.15] font-extrabold">
                <AccentTitle parts={intro.card.title} />
              </h3>
            </div>
            <ul className="grid gap-2.5">
              {intro.card.points.map((p) => (
                <li key={p} className="flex items-center gap-2.5 text-[13.5px]">
                  <span className="grid size-[18px] flex-none place-items-center rounded-full bg-brand text-[11px] text-white">
                    <Icon name="check" />
                  </span>
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* 5 ─ ASSETS WE RETROFIT (5 Columns) */}
      <section id="assets" className="scroll-mt-32 py-10">
        <Container>
          <Eyebrow>{assets.eyebrow}</Eyebrow>
          <h2 className="mt-2 text-[clamp(28px,3.4vw,40px)] font-extrabold">
            <AccentTitle parts={assets.title} />
          </h2>
          <span className="mt-3 mb-7 block h-[3px] w-[60px] bg-brand" />
          
          {/* Changed to 5 columns on desktop */}
          <div className="grid grid-cols-5 gap-4 max-[1100px]:grid-cols-3 max-[900px]:grid-cols-2 max-[520px]:grid-cols-1">
            {assets.items.map((a) => (
              <AppLink 
                key={a.title} 
                href={a.href}
                className="group block overflow-hidden rounded-xl bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="overflow-hidden">
                  <ImageSlot 
                    id={a.image} 
                    sizes="(max-width: 900px) 50vw, 240px" 
                    icon={a.icon} 
                    className="h-[130px] !rounded-none bg-[linear-gradient(135deg,#cfd8e4,#eef1f6)] transition-transform duration-500 group-hover:scale-105" 
                  />
                </div>
                <div className="flex gap-3 p-4">
                  <Icon name={a.icon} className="mt-0.5 shrink-0 text-[30px] text-brand" />
                  <div>
                    <h3 className="text-[16px] font-bold text-navy group-hover:text-brand">{a.title}</h3>
                    <p className="text-[12.5px] leading-[1.4] text-muted">{a.text}</p>
                  </div>
                </div>
              </AppLink>
            ))}
          </div>
        </Container>
      </section>

      {/* 6 ─ KEY FACTORS */}
      <section id="considerations" className="scroll-mt-32 bg-[#f6f7fa] py-14">
        <Container>
          <div className="mb-8 text-center">
            <Eyebrow>{considerations.eyebrow}</Eyebrow>
            <h2 className="mt-3 mb-2 text-[clamp(28px,3.4vw,40px)] font-extrabold">
              <AccentTitle parts={considerations.title} />
            </h2>
            <p className="mx-auto max-w-[520px] text-[14.5px] text-muted">{considerations.text}</p>
          </div>

          <div className="grid gap-4">
            {considerations.items.map((t, i) => (
              <article
                key={t.id}
                id={t.id}
                className={`grid scroll-mt-32 grid-cols-[270px_1fr] gap-x-10 gap-y-4 rounded-2xl p-6 max-[900px]:grid-cols-1 ${
                  t.dark ? "bg-[#1e2a3a] text-white" : "border border-line bg-white shadow-card"
                }`}
              >
                <div className="flex items-start gap-4">
                  <span className={`text-[46px] leading-none font-extrabold ${t.dark ? "text-[#ff8a95]" : "text-brand/25"}`}>0{i + 1}</span>
                  <div className="pt-1">
                    <span className={`mb-2 grid size-11 place-items-center rounded-full text-[22px] ${t.dark ? "bg-white/10 text-brand" : "bg-brand-soft text-brand"}`}>
                      <Icon name={t.icon} />
                    </span>
                    <h3 className={`text-[18px] leading-[1.2] ${t.dark ? "text-white" : ""}`}>{t.topic}</h3>
                    {t.chip && <span className="mt-2 inline-block rounded-full bg-[#2ecc71] px-3 py-0.5 text-[12px] font-bold text-white">{t.chip}</span>}
                  </div>
                </div>

                <div>
                  <p className={`mb-4 text-[14.5px] leading-[1.65] ${t.dark ? "text-white/85" : "text-ink"}`}>{t.summary}</p>
                  <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5 max-[620px]:grid-cols-1">
                    {t.points.map((p) => (
                      <li key={p} className={`flex gap-2.5 text-[13.5px] leading-[1.4] ${t.dark ? "text-white/90" : ""}`}>
                        <Tick />
                        {p}
                      </li>
                    ))}
                  </ul>
                  {t.link && (
                    <AppLink href={t.link.href} className="mt-4 inline-flex items-center gap-1.5 text-[13.5px] font-bold text-brand hover:gap-2.5">
                      {t.link.label} <Icon name="arrow" />
                    </AppLink>
                  )}
                  {t.cta && (
                    <div className="mt-5">
                      <Button href={t.cta.href}>
                        {t.cta.label} <Icon name="arrow" />
                      </Button>
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* 7 ─ KIT COMPONENTS INTRO */}
      <section id="kit-components" className="scroll-mt-32 py-10">
        <Container>
          <div className="grid grid-cols-[1.2fr_1fr] items-center gap-8 rounded-2xl border border-line bg-white p-7 shadow-card max-[900px]:grid-cols-1">
            <div>
              <Eyebrow>{kits.eyebrow}</Eyebrow>
              <h2 className="mt-2 mb-3 text-[clamp(26px,3vw,34px)] leading-[1.15] font-extrabold">
                <AccentTitle parts={kits.title} />
              </h2>
              <p className="text-[14.5px] leading-[1.65] text-ink">{kits.text}</p>
            </div>
            <div>
              <ul className="mb-5 grid gap-2.5">
                {kits.points.map((p) => (
                  <li key={p} className="flex gap-2.5 text-[13.5px] leading-[1.4]">
                    <Tick />
                    {p}
                  </li>
                ))}
              </ul>
              <Button href={kits.button.href}>
                {kits.button.label} <Icon name="arrow" />
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {/* 8 ─ APPROVAL & COMPLIANCE BAR */}
      <section id="compliance" className="scroll-mt-32 py-10">
        <Container>
          <div className="flex flex-wrap items-center gap-6 rounded-2xl bg-[#1e2a3a] px-7 py-5 text-white max-[1020px]:gap-4">
            <Icon name="clipboardCheck" className="text-[54px] text-brand" />
            <h2 className="border-r border-white/20 pr-6 text-[24px] leading-[1.15] font-extrabold text-white max-[1020px]:border-0">
              {compliance.title[0]}
              <br />
              {compliance.title[1]}
            </h2>
            <p className="max-w-[330px] flex-1 text-[13px] leading-[1.5] text-white/90">{compliance.text}</p>
            <div className="flex flex-wrap gap-6 border-l border-white/20 pl-6 max-[1020px]:border-0 max-[1020px]:pl-0">
              {compliance.badges.map((b) => (
                <div key={b[0]} className="flex items-center gap-2.5">
                  <span className="grid size-[30px] flex-none place-items-center rounded-full bg-[#2ecc71] text-[18px] text-white">
                    <Icon name="check" />
                  </span>
                  <span className="text-[13px] leading-[1.25] font-semibold">
                    {b[0]}
                    <br />
                    <span className="text-[12px] font-medium">{b[1]}</span>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* 9 ─ HOW IT WORKS */}
      <section id="process" className="scroll-mt-32 py-10">
        <Container>
          <div className="mb-8 flex flex-wrap items-center gap-x-8 gap-y-3">
            <div>
              <Eyebrow>{process.eyebrow}</Eyebrow>
              <h2 className="mt-1 text-[clamp(28px,3.4vw,40px)] font-extrabold">
                <AccentTitle parts={process.title} />
              </h2>
            </div>
            <p className="max-w-[300px] border-l-2 border-brand pl-4 text-[14px] text-ink">{process.text}</p>
          </div>
          <ol className="grid grid-cols-5 gap-5 max-[900px]:grid-cols-2 max-[520px]:grid-cols-1">
            {process.steps.map((s, i) => (
              <li key={s.title} className="relative pt-7">
                <span className="absolute top-0 left-1/2 z-[1] grid size-[60px] -translate-x-1/2 place-items-center rounded-full bg-brand-soft text-[28px] text-brand shadow-[0_6px_16px_rgba(225,6,28,.12)]">
                  <Icon name={s.icon} />
                </span>
                <div className="h-full rounded-xl bg-white px-4 pt-10 pb-5 text-center shadow-card">
                  <h3 className="mb-2 text-[15px] leading-[1.25]">{s.title}</h3>
                  <p className="text-[13px] leading-[1.4] text-muted">{s.text}</p>
                </div>
                {i < process.steps.length - 1 && (
                  <Icon name="chevR" className="absolute top-1/2 -right-[19px] z-[2] text-[18px] text-brand max-[900px]:hidden" />
                )}
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* 10 ─ FAQs */}
      <section id="faqs" className="scroll-mt-32 py-10">
        <Container className="grid grid-cols-[1fr_1.5fr] items-center gap-8 max-[1020px]:grid-cols-1">
          <div className="flex items-center gap-6">
            <ImageSlot
              id={faq.image}
              sizes="220px"
              icon="fuel"
              className="h-[200px] w-[44%] flex-none !rounded-none bg-[linear-gradient(135deg,#b9c7b9,#e3ebe3)] [clip-path:polygon(0_0,100%_0,82%_100%,0_100%)]"
            />
            <div className="border-l-[3px] border-brand pl-4">
              <span className="text-[16px] font-extrabold text-brand">{faq.eyebrow}</span>
              <h2 className="mt-1 text-[clamp(24px,2.6vw,32px)] leading-[1.15] font-extrabold">
                {faq.title[0]}
                <br />
                {faq.title[1]}
              </h2>
            </div>
          </div>
          <div className="grid gap-2.5">
            {faq.items.map((f) => (
              <details key={f.q} className="group rounded-lg border border-line bg-white shadow-[0_2px_8px_rgba(15,23,42,.05)]">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-4 py-2.5 text-[13.5px] font-semibold text-navy [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <Icon name="plus" className="text-[16px] group-open:hidden" />
                  <Icon name="minus" className="hidden text-[16px] group-open:block" />
                </summary>
                <p className="px-4 pb-3.5 text-[13px] leading-[1.6] text-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </Container>
      </section>

      {/* 11 ─ CTA BAND */}
      <section className="pt-6 pb-14">
        <Container>
          <div className="flex flex-wrap items-center gap-6 rounded-[22px] bg-[linear-gradient(100deg,#b80416,#e1061c_60%,#c4051a)] px-8 py-7 text-white shadow-[0_18px_40px_rgba(225,6,28,.28)] max-[900px]:justify-center max-[900px]:text-center">
            <div className="flex items-center gap-6 border-r border-white/30 pr-6 max-[900px]:border-0 max-[900px]:pr-0">
              <Icon name="leaf" className="text-[58px] text-white/90" />
              <h2 className="text-[clamp(24px,2.6vw,32px)] leading-[1.15] font-extrabold text-white">
                {cta.title[0]}
                <br />
                {cta.title[1]}
              </h2>
            </div>
            <p className="max-w-[360px] flex-1 text-[14.5px] leading-[1.5] text-white/95">{cta.text}</p>
            <Button href={cta.button.href} variant="white" size="xl" className="!px-8 !text-[16px] font-extrabold">
              {cta.button.label} <Icon name="arrow" />
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}