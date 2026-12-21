// import Button from "@/components/ui/Button";
// import Container from "@/components/ui/Container";
// import Eyebrow from "@/components/ui/Eyebrow";
// import Icon, { type IconName } from "@/components/ui/Icon";
// import ImageSlot from "@/components/ui/ImageSlot";
// import PageHero from "@/components/ui/PageHero";
// import { site } from "@/config/site";
// import type { ImageKey } from "@/lib/images";
// import { pageMetadata } from "@/lib/seo";
// import Testimonials from "@/modules/testimonials";

// export const metadata = pageMetadata("/about");

// /* ───────────────────────── CONTENT (edit text here) ───────────────────────── */

// type TitlePart = { text: string; accent?: boolean };

// const content: {
//   hero: { badge: string; title: string[]; text: string; chips: { icon: IconName; label: string[] }[] };
//   story: { eyebrow: string; title: TitlePart[]; paragraphs: string[]; image: ImageKey; points: { icon: IconName; title: string; text: string }[] };
//   stats: { icon: IconName; value: string; label: string }[];
//   whatWeDo: {
//     eyebrow: string;
//     title: TitlePart[];
//     items: { icon: IconName; title: string; text: string; points: string[]; href: string; cta: string }[];
//   };
//   values: { eyebrow: string; title: TitlePart[]; text: string; items: { icon: IconName; title: string; text: string }[] };
//   why: { eyebrow: string; title: TitlePart[]; text: string; points: string[]; certsTitle: string; certs: string[]; certsNote: string };
//   how: { eyebrow: string; title: TitlePart[]; steps: { n: string; title: string; text: string }[] };
//   cta: { title: string[]; text: string; button: { label: string; href: string } };
// } = {
//   hero: {
//     badge: "About Us",
//     title: ["Engineering cleaner mobility", "and safer facilities"],
//     text: "Shigan TechSolutions is a specialised engineering company delivering fuel retrofitting and advanced fire protection for commercial, industrial and critical infrastructure.",
//     chips: [
//       { icon: "wrench", label: ["Retrofitting", "Solutions"] },
//       { icon: "flame", label: ["Fire Detection", "& Suppression"] },
//       { icon: "shield", label: ["Compliance", "First"] },
//     ],
//   },

//   story: {
//     eyebrow: "Our story",
//     title: [{ text: "Engineering that makes fuel " }, { text: "cleaner", accent: true }, { text: " and facilities " }, { text: "safer", accent: true }],
//     paragraphs: [
//       "Shigan TechSolutions is a specialised engineering company focused on retrofitting, fuel transformation and advanced fire detection & suppression systems for commercial, industrial and critical infrastructure.",
//       "We help fleet operators move existing diesel assets to cleaner, more economical fuels, and help facility owners protect high-value, high-risk assets with fire systems designed around the hazard — not a generic template.",
//     ],
//     image: "about.facility",
//     points: [
//       { icon: "target", title: "Our mission", text: "Enable cleaner mobility and safer operations through innovative, reliable and scalable engineering solutions." },
//       { icon: "eye", title: "Our vision", text: "To be a trusted global partner in clean fuel transformation and advanced fire safety solutions." },
//     ],
//   },

//   stats: [
//     { icon: "truck", value: "1,000+", label: "Retrofits completed" },
//     { icon: "people", value: "100+", label: "Clients served" },
//     { icon: "shield", value: "ISO, PESO &", label: "Industry compliant" },
//     { icon: "cal", value: "10+ Years", label: "Engineering expertise" },
//   ],

//   whatWeDo: {
//     eyebrow: "What we do",
//     title: [{ text: "Two focus areas, " }, { text: "one engineering standard", accent: true }],
//     items: [
//       {
//         icon: "wrench",
//         title: "Retrofitting & fuel transformation",
//         text: "CNG, LNG and dual-fuel conversion for trucks, buses, vessels and generators — lower running cost and cleaner emissions without replacing the asset.",
//         points: ["Survey, installation and calibration", "Support for approvals and registration", "After-sales maintenance and performance support"],
//         href: "/retrofit-solutions",
//         cta: "Explore retrofitting",
//       },
//       {
//         icon: "flame",
//         title: "Fire detection & suppression",
//         text: "Specialised protection for BESS, generators and data centres, with detection and suppression engineered together.",
//         points: ["Risk assessment and system design", "Early detection and clean suppression", "Integrated alarms and monitoring"],
//         href: "/fire-detection",
//         cta: "Explore fire protection",
//       },
//     ],
//   },

//   values: {
//     eyebrow: "Our values",
//     title: [{ text: "What we " }, { text: "stand for", accent: true }],
//     text: "The principles behind every project we deliver.",
//     items: [
//       { icon: "shield", title: "Safety first", text: "Safety drives every design decision, for the people on site and the asset itself." },
//       { icon: "wrench", title: "Engineering integrity", text: "Solutions are specified for the real hazard and duty — never over- or under-sold." },
//       { icon: "clipboardCheck", title: "Compliance", text: "Work follows applicable regulations and recognised standards, with documentation to match." },
//       { icon: "clock", title: "Reliability", text: "Systems are built to be there when needed, backed by testing and ongoing support." },
//       { icon: "leaf", title: "Sustainability", text: "Cleaner fuel and safer infrastructure help operators cut emissions and risk together." },
//       { icon: "people", title: "Partnership", text: "We work as an extension of your team, from the first survey to long-term service." },
//     ],
//   },

//   why: {
//     eyebrow: "Why Shigan",
//     title: [{ text: "Why customers " }, { text: "choose us", accent: true }],
//     text: "A focused team that treats retrofitting and fire protection as engineering problems, not product sales.",
//     points: [
//       "Specialist focus on two high-stakes disciplines",
//       "Site survey and risk assessment before any design",
//       "Certified components and documented compliance",
//       "Single partner from installation to after-sales service",
//       "Experience across fleets, energy storage, generators and data centres",
//     ],
//     certsTitle: "Certifications & compliance",
//     certs: ["ISO 9001", "ISO 14001", "ISO 45001", "PESO"],
//     certsNote: "Certificates and approvals available on request.",
//   },

//   how: {
//     eyebrow: "How we work",
//     title: [{ text: "From first survey to " }, { text: "long-term support", accent: true }],
//     steps: [
//       { n: "01", title: "Assess", text: "Understand the asset, its duty and the risks or savings at stake." },
//       { n: "02", title: "Engineer", text: "Design the retrofit or protection system to the right standards." },
//       { n: "03", title: "Deliver", text: "Install, test and commission with certified components." },
//       { n: "04", title: "Support", text: "Maintain, monitor and improve performance over the asset's life." },
//     ],
//   },

//   cta: {
//     title: ["Let's build something", "cleaner and safer"],
//     text: "Tell us about your fleet or facility and our engineers will recommend the right solution.",
//     button: { label: "Talk to Our Team", href: "/contact" },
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

// /** Red circular check used in lists. */
// function Tick() {
//   return (
//     <span className="mt-0.5 grid size-[18px] flex-none place-items-center rounded-full bg-brand text-[11px] text-white">
//       <Icon name="check" />
//     </span>
//   );
// }

// /* ───────────────────────── PAGE ───────────────────────── */

// export default function AboutPage() {
//   const { hero, story, stats, whatWeDo, values, why, how, cta } = content;

//   return (
//     <>
//       {/* 1 ─ HERO */}
//       {/* <section className="relative overflow-hidden bg-[linear-gradient(100deg,#0a111d_0%,#141f2e_55%,#26303d_100%)] text-white">
//         <div className="absolute top-0 right-0 h-full w-[26%] bg-brand/85 [clip-path:polygon(60%_0,100%_0,100%_100%,10%_100%)] max-[900px]:hidden" aria-hidden="true" />
//         <div className="absolute top-0 right-[18%] h-full w-[6%] bg-brand/25 [clip-path:polygon(60%_0,100%_0,40%_100%,0_100%)] max-[900px]:hidden" aria-hidden="true" />
//         <Container className="relative z-[2] py-16 max-[900px]:py-11">
//           <div className="max-w-[640px]">
//             <span className="inline-block bg-brand px-2.5 py-1 text-[12px] font-extrabold tracking-[.06em] text-white uppercase">{hero.badge}</span>
//             <h1 className="mt-4 mb-3 text-[clamp(32px,4.6vw,56px)] leading-[1.06] font-extrabold tracking-[-.03em] text-white">
//               {hero.title[0]}
//               <br />
//               {hero.title[1]}
//             </h1>
//             <p className="max-w-[540px] text-[16px] leading-[1.55] text-white/90">{hero.text}</p>
//             <div className="mt-7 flex flex-wrap items-center gap-y-4">
//               {hero.chips.map((c) => (
//                 <div key={c.label.join(" ")} className="flex items-center gap-3 border-l border-white/25 px-5 first:border-0 first:pl-0">
//                   <Icon name={c.icon} className="text-[32px] text-[#ff8a95]" />
//                   <span className="text-[15px] leading-[1.2] font-semibold">
//                     {c.label[0]}
//                     <br />
//                     {c.label[1]}
//                   </span>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </Container>
//       </section> */}

//       <PageHero eyebrow={hero.badge} title={hero.title.join(" ")} text={hero.text} />

//       {/* 2 ─ OUR STORY + MISSION / VISION */}
//       <section id="story" className="scroll-mt-24 py-14">
//         <Container className="grid grid-cols-[1fr_1.15fr] items-center gap-10 max-[900px]:grid-cols-1">
//           <ImageSlot
//             id={story.image}
//             sizes="(max-width: 900px) 100vw, 560px"
//             icon="shield"
//             className="min-h-[340px] bg-[linear-gradient(180deg,#b9d4f0,#e4eefb_55%,#9aa6b5_56%,#6f7a8b)]"
//             iconClassName="text-[110px] text-white/60"
//           />
//           <div>
//             <Eyebrow>{story.eyebrow}</Eyebrow>
//             <h2 className="mt-3 mb-4 text-[clamp(26px,3.2vw,38px)] leading-[1.14] font-extrabold">
//               <AccentTitle parts={story.title} />
//             </h2>
//             {story.paragraphs.map((p) => (
//               <p key={p} className="mb-3 text-[14.5px] leading-[1.65] text-muted">
//                 {p}
//               </p>
//             ))}
//             <div className="mt-5 grid grid-cols-2 gap-4 max-[520px]:grid-cols-1">
//               {story.points.map((p) => (
//                 <div key={p.title} className="flex gap-3 rounded-card border border-line bg-white p-4 shadow-card">
//                   <Icon name={p.icon} className="mt-0.5 text-[30px] text-brand" />
//                   <div>
//                     <b className="mb-0.5 block text-[14.5px] text-navy">{p.title}</b>
//                     <span className="text-[12.5px] leading-[1.5] text-muted">{p.text}</span>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </Container>
//       </section>

//       {/* 3 ─ STATS BAND */}
//       <section className="bg-forest bg-[image:radial-gradient(circle_at_80%_20%,#1c6b49_0,transparent_55%)] text-white">
//         <Container className="grid grid-cols-4 gap-5 py-10 max-[900px]:grid-cols-2 max-[520px]:grid-cols-1">
//           {stats.map((s) => (
//             <div key={s.label} className="flex items-center gap-4 border-l border-white/[.18] pl-5">
//               <Icon name={s.icon} className="text-[36px] text-[#6ee79a]" />
//               <div>
//                 <b className="block text-[26px] leading-none font-extrabold text-white">{s.value}</b>
//                 <span className="text-[12.5px] text-[#c7ddd0]">{s.label}</span>
//               </div>
//             </div>
//           ))}
//         </Container>
//       </section>

//       {/* 4 ─ WHAT WE DO */}
//       <section className="py-14">
//         <Container>
//           <Eyebrow>{whatWeDo.eyebrow}</Eyebrow>
//           <h2 className="mt-3 mb-8 text-[clamp(28px,3.4vw,40px)] leading-[1.12] font-extrabold">
//             <AccentTitle parts={whatWeDo.title} />
//           </h2>
//           <div className="grid grid-cols-2 gap-5 max-[900px]:grid-cols-1">
//             {whatWeDo.items.map((w) => (
//               <div key={w.title} className="flex flex-col rounded-2xl border border-line bg-white p-7 shadow-card">
//                 <span className="mb-4 grid size-14 place-items-center rounded-full bg-brand-soft text-[28px] text-brand">
//                   <Icon name={w.icon} />
//                 </span>
//                 <h3 className="mb-2 text-[22px]">{w.title}</h3>
//                 <p className="mb-4 text-[14px] leading-[1.6] text-muted">{w.text}</p>
//                 <ul className="mb-6 grid gap-2.5">
//                   {w.points.map((p) => (
//                     <li key={p} className="flex gap-2.5 text-[13.5px] leading-[1.4]">
//                       <Tick />
//                       {p}
//                     </li>
//                   ))}
//                 </ul>
//                 <Button href={w.href} variant="lineRed" size="sm" className="mt-auto self-start">
//                   {w.cta} <Icon name="arrow" />
//                 </Button>
//               </div>
//             ))}
//           </div>
//         </Container>
//       </section>

//       {/* 5 ─ CORE VALUES */}
//       <section className="bg-[#f6f7fa] py-14">
//         <Container>
//           <div className="mb-8 text-center">
//             <Eyebrow>{values.eyebrow}</Eyebrow>
//             <h2 className="mt-3 mb-2 text-[clamp(28px,3.4vw,40px)] font-extrabold">
//               <AccentTitle parts={values.title} />
//             </h2>
//             <p className="mx-auto max-w-[480px] text-[14.5px] text-muted">{values.text}</p>
//           </div>
//           <div className="grid grid-cols-3 gap-5 max-[900px]:grid-cols-2 max-[520px]:grid-cols-1">
//             {values.items.map((v) => (
//               <div key={v.title} className="rounded-card border border-line bg-white p-6 shadow-card">
//                 <span className="mb-3 grid size-12 place-items-center rounded-full bg-brand-soft text-[24px] text-brand">
//                   <Icon name={v.icon} />
//                 </span>
//                 <h3 className="mb-1.5 text-[17px]">{v.title}</h3>
//                 <p className="text-[13.5px] leading-[1.55] text-muted">{v.text}</p>
//               </div>
//             ))}
//           </div>
//         </Container>
//       </section>

//       {/* 6 ─ WHY CHOOSE US + CERTIFICATIONS */}
//       <section className="py-14">
//         <Container className="grid grid-cols-[1.2fr_1fr] items-center gap-10 max-[900px]:grid-cols-1">
//           <div>
//             <Eyebrow>{why.eyebrow}</Eyebrow>
//             <h2 className="mt-3 mb-3 text-[clamp(28px,3.4vw,40px)] leading-[1.12] font-extrabold">
//               <AccentTitle parts={why.title} />
//             </h2>
//             <p className="mb-5 text-[14.5px] leading-[1.6] text-muted">{why.text}</p>
//             <ul className="grid gap-3">
//               {why.points.map((p) => (
//                 <li key={p} className="flex gap-3 text-[14px] leading-[1.45]">
//                   <Tick />
//                   {p}
//                 </li>
//               ))}
//             </ul>
//           </div>
//           <div className="rounded-2xl bg-[#1e2a3a] p-7 text-white">
//             <div className="mb-5 flex items-center gap-3">
//               <Icon name="clipboardCheck" className="text-[40px] text-brand" />
//               <h3 className="text-[20px] text-white">{why.certsTitle}</h3>
//             </div>
//             <div className="grid grid-cols-2 gap-3">
//               {why.certs.map((c) => (
//                 <div key={c} className="flex items-center gap-2.5 rounded-xl border border-white/15 bg-white/5 px-4 py-3">
//                   <span className="grid size-[26px] flex-none place-items-center rounded-full bg-[#2ecc71] text-[16px] text-white">
//                     <Icon name="check" />
//                   </span>
//                   <span className="text-[14px] font-bold">{c}</span>
//                 </div>
//               ))}
//             </div>
//             <p className="mt-4 text-[12.5px] text-white/70">{why.certsNote}</p>
//           </div>
//         </Container>
//       </section>

//       {/* 7 ─ HOW WE WORK */}
//       <section className="bg-[linear-gradient(#fff,#fafafb)] py-14">
//         <Container>
//           <Eyebrow>{how.eyebrow}</Eyebrow>
//           <h2 className="mt-3 mb-8 text-[clamp(28px,3.4vw,40px)] leading-[1.12] font-extrabold">
//             <AccentTitle parts={how.title} />
//           </h2>
//           <ol className="grid grid-cols-4 gap-4 max-[900px]:grid-cols-2 max-[520px]:grid-cols-1">
//             {how.steps.map((s) => (
//               <li key={s.n} className="rounded-card border border-line bg-white p-5 shadow-card">
//                 <span className="text-[30px] leading-none font-extrabold text-brand">{s.n}</span>
//                 <b className="mt-3 mb-1 block text-[16px] text-navy">{s.title}</b>
//                 <span className="text-[13px] leading-[1.5] text-muted">{s.text}</span>
//               </li>
//             ))}
//           </ol>
//         </Container>
//       </section>

//       {/* 8 ─ TESTIMONIALS (shared module) */}
//       <Testimonials />

//       {/* 9 ─ VISIT / CONTACT STRIP */}
//       <section className="py-8">
//         <Container>
//           <div className="grid grid-cols-3 gap-4 rounded-2xl border border-line bg-white p-6 shadow-card max-[900px]:grid-cols-1">
//             {[
//               { icon: "pin" as IconName, label: "Corporate office", value: site.address },
//               { icon: "phone" as IconName, label: "Call us", value: site.phone },
//               { icon: "mail" as IconName, label: "Email us", value: site.email },
//             ].map((c) => (
//               <div key={c.label} className="flex items-start gap-3">
//                 <span className="grid size-11 flex-none place-items-center rounded-full bg-brand-soft text-[20px] text-brand">
//                   <Icon name={c.icon} />
//                 </span>
//                 <div>
//                   <b className="block text-[13px] text-navy">{c.label}</b>
//                   <span className="text-[13.5px] break-words text-muted">{c.value}</span>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </Container>
//       </section>

//       {/* 10 ─ CTA BAND */}
//       <section className="pt-4 pb-14">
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

//v2

// import AppLink from "@/components/ui/AppLink";
// import Button from "@/components/ui/Button";
// import Container from "@/components/ui/Container";
// import Eyebrow from "@/components/ui/Eyebrow";
// import Icon, { type IconName } from "@/components/ui/Icon";
// import ImageSlot from "@/components/ui/ImageSlot";
// import PageHero from "@/components/ui/PageHero";
// import { site } from "@/config/site";
// import type { ImageKey } from "@/lib/images";
// import { pageMetadata } from "@/lib/seo";
// import Testimonials from "@/modules/testimonials";

// export const metadata = pageMetadata("/about");

// /* ───────────────────────── CONTENT (from About Us Wireframe) ───────────────────────── */

// type TitlePart = { text: string; accent?: boolean };

// const content = {
//   hero: {
//     badge: "About Us",
//     eyebrow: "Part of the Shigan Group",
//     title: [
//       { text: "Alternative Fuel Expertise, " },
//       { text: "Backed by the Strength ", accent: true },
//       { text: "of the Shigan Group" },
//     ] as TitlePart[],
//     text: "Shigan TechSolutions delivers mono-fuel and dual-fuel retrofitment for in-use diesel vehicles and equipment — powered by group-level component manufacturing.",
//   },

//   group: {
//     label: "SHIGAN GROUP",
//     est: "Est. 2005",
//     entities: [
//       {
//         name: "Shigan TechSolutions",
//         role: "Retrofitment",
//         badge: "You are here",
//         current: true,
//         href: "/about",
//         cta: "",
//         note: "Mono-fuel & dual-fuel retrofit solutions across automotive, locomotive, marine, off-highway and industrial applications.",
//         image: "about.group.tech" as ImageKey,
//       },
//       {
//         name: "Shigan Quantum Technologies (SQT)",
//         role: "Components for OEMs",
//         current: false,
//         href: "#oem-strength",
//         cta: "Visit →",
//         note: "Designs and manufactures CNG/LNG components for leading OEMs.",
//         image: "about.group.sqt" as ImageKey,
//       },
//       {
//         name: "Shigan Industries",
//         role: "[Client to confirm]",
//         current: false,
//         href: "#network",
//         cta: "Visit →",
//         note: "Group manufacturing and industrial capabilities.",
//         image: "about.group.industries" as ImageKey,
//       },
//       {
//         name: "Shigan Electronics",
//         role: "Electronics mfg.",
//         current: false,
//         href: "#network",
//         cta: "Visit →",
//         note: "Electronics manufacturing and EV components (Jhajjar, planned 2026–27).",
//         image: "about.group.electronics" as ImageKey,
//       },
//     ],
//   },

//   oemStrength: {
//     eyebrow: "OEM strength, within the group",
//     title: [
//       { text: "The Components OEMs Rely On, " },
//       { text: "Built Within the Shigan Group", accent: true },
//     ] as TitlePart[],
//     text: "Shigan Quantum Technologies (SQT), a Shigan Group company, designs and manufactures components for leading OEMs. The same engineering capability and manufacturing standards stand behind our retrofit solutions.",
//     oemsLabel: "Trusted by leading OEMs",
//     oems: ["TATA", "Ashok Leyland", "Eicher", "Mahindra"],
//     componentsLabel: "Components manufactured by SQT",
//     components: [
//       { icon: "cpu" as IconName, name: "ECU" },
//       { icon: "fuel" as IconName, name: "CNG Injectors" },
//       { icon: "waypoints" as IconName, name: "Fuel Rail Assembly" },
//       { icon: "gauge" as IconName, name: "Pressure Regulators" },
//       { icon: "monitor" as IconName, name: "Sensors & Controls" },
//       { icon: "cylinder" as IconName, name: "High & Low Pressure Filters" },
//     ],
//     image: "about.oem.factory" as ImageKey,
//     chain: ["Design", "Manufacture", "Test", "Retrofit", "Service"],
//   },

//   whoWeAre: {
//     eyebrow: "Who we are",
//     title: [
//       { text: "Retrofit Solutions Built to " },
//       { text: "OEM Standards", accent: true },
//     ] as TitlePart[],
//     text: "Shigan TechSolutions delivers mono-fuel and dual-fuel retrofitment for in-use diesel vehicles and equipment, across automotive, locomotive, marine, off-highway and industrial applications.",
//     image: "about.facility" as ImageKey,
//     sectors: [
//       { icon: "truck" as IconName, label: "Automotive", href: "/retrofit-solutions/automobile" },
//       { icon: "train" as IconName, label: "Locomotive", href: "/retrofit-solutions/locomotive" },
//       { icon: "ship" as IconName, label: "Marine", href: "/retrofit-solutions/marine" },
//       { icon: "excavator" as IconName, label: "Off-Highway", href: "/retrofit-solutions/off-highway" },
//       { icon: "generator" as IconName, label: "Industrial / Gensets", href: "/retrofit-solutions/gensets" },
//     ],
//   },

//   glance: [
//     { value: "2005", label: "Est.", icon: "cal" as IconName },
//     { value: "500+", label: "Employees", icon: "people" as IconName },
//     { value: "₹300 Cr", label: "Revenue FY 24-25", icon: "chart" as IconName },
//     { value: "Manesar", label: "HQ", icon: "pin" as IconName },
//   ],

//   timeline: {
//     eyebrow: "Timeline",
//     title: [
//       { text: "Giving India Its " },
//       { text: "Firsts", accent: true },
//     ] as TitlePart[],
//     milestones: [
//       {
//         year: "2008",
//         title: "CNG dual-fuel loco engine",
//         subtitle: "Railways",
//         tag: "First",
//         image: "about.timeline.2008" as ImageKey,
//       },
//       {
//         year: "2015",
//         title: "Hydrogen engine & bus for M&M",
//         subtitle: "Hydrogen mobility",
//         tag: "First",
//         image: "about.timeline.2015" as ImageKey,
//       },
//       {
//         year: "2016",
//         title: "LNG bus for Tata Motors",
//         subtitle: "Heavy commercial LNG",
//         tag: "First",
//         image: "about.timeline.2016" as ImageKey,
//       },
//       {
//         year: "2022",
//         title: "LNG dual-fuel loco engine",
//         subtitle: "Railways",
//         tag: "First",
//         image: "about.timeline.2022" as ImageKey,
//       },
//     ],
//   },

//   network: {
//     eyebrow: "Network",
//     title: [
//       { text: "Manufacturing and " },
//       { text: "Service Network", accent: true },
//     ] as TitlePart[],
//     locations: [
//       {
//         name: "Manesar",
//         badge: "Since 2010",
//         icon: "cog" as IconName,
//         text: "Automated line with helium testing.",
//         image: "about.network.manesar" as ImageKey,
//       },
//       {
//         name: "Jhajjar",
//         badge: "Planned for 2026-27",
//         icon: "cpu" as IconName,
//         text: "Electronics and EV components.",
//         image: "about.network.jhajjar" as ImageKey,
//       },
//       {
//         name: "Pan-India",
//         badge: "Service footprint",
//         icon: "headset" as IconName,
//         text: "30+ service professionals.",
//         image: "about.network.panindia" as ImageKey,
//       },
//     ],
//   },

//   cta: {
//     eyebrow: "Call to action",
//     title: ["Partner With ", "Shigan"],
//     text: "Speak with our team about retrofit solutions for your fleet or equipment.",
//     button: { label: "Contact Our Team", href: "/contact" },
//   },
// };

// /* ───────────────────────── HELPERS ───────────────────────── */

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

// export default function AboutPage() {
//   const { hero, group, oemStrength, whoWeAre, glance, timeline, network, cta } = content;

//   return (
//     <>
//       {/* 1 ─ PART OF THE SHIGAN GROUP */}
//       <PageHero
//         eyebrow={`${hero.badge} · ${hero.eyebrow}`}
//         title="Alternative Fuel Expertise, Backed by the Strength of the Shigan Group"
//         text={hero.text}
//       />

//       <section className="border-b border-line bg-[#f6f7fa] py-10">
//         <Container>
//           <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
//             <div>
//               <span className="inline-block rounded-full bg-brand px-3.5 py-1 text-[11.5px] font-extrabold tracking-[.08em] text-white uppercase">
//                 {group.label}
//               </span>
//               <h2 className="mt-2 text-[clamp(22px,2.6vw,30px)] font-extrabold text-navy">
//                 Part of the Shigan Group
//               </h2>
//             </div>
//             <span className="rounded-full border border-line bg-white px-4 py-1.5 text-[13px] font-bold text-navy shadow-sm">
//               {group.est}
//             </span>
//           </div>

//           <div className="grid grid-cols-4 gap-4 max-[1100px]:grid-cols-2 max-[620px]:grid-cols-1">
//             {group.entities.map((e) => (
//               <div
//                 key={e.name}
//                 className={`relative flex flex-col overflow-hidden rounded-2xl border bg-white shadow-card transition-all ${
//                   e.current ? "border-brand ring-2 ring-brand/15" : "border-line hover:border-brand/40"
//                 }`}
//               >
//                 <div className="overflow-hidden">
//                   <ImageSlot
//                     id={e.image}
//                     sizes="(max-width: 1100px) 50vw, 25vw"
//                     icon="building"
//                     fit="cover"
//                     className="h-[130px] w-full !rounded-none bg-[linear-gradient(135deg,#cfd8e4,#eef1f6)]"
//                     iconClassName="text-[42px] text-slate-400"
//                   />
//                 </div>
//                 <div className="flex flex-1 flex-col p-5">
//                   {e.badge && (
//                     <span
//                       className={`mb-2.5 inline-block self-start rounded-full px-3 py-0.5 text-[11px] font-extrabold uppercase tracking-[.06em] ${
//                         e.current ? "bg-brand text-white" : "bg-leaf-soft text-leaf"
//                       }`}
//                     >
//                       {e.badge}
//                     </span>
//                   )}
//                   <h3 className="text-[16px] leading-[1.25] font-extrabold text-navy">{e.name}</h3>
//                   <span className="mt-1 block text-[13px] font-semibold text-brand">{e.role}</span>
//                   <p className="mt-2 text-[12.5px] leading-[1.5] text-muted">{e.note}</p>
//                   {e.cta && (
//                     <AppLink
//                       href={e.href}
//                       className="mt-4 inline-flex items-center gap-1 text-[13px] font-bold text-navy hover:text-brand"
//                     >
//                       {e.cta}
//                     </AppLink>
//                   )}
//                 </div>
//               </div>
//             ))}
//           </div>
//         </Container>
//       </section>

//       {/* 2 ─ OEM STRENGTH */}
//       <section id="oem-strength" className="scroll-mt-28 py-14">
//         <Container>
//           <div className="mb-8 max-w-[720px]">
//             <Eyebrow>{oemStrength.eyebrow}</Eyebrow>
//             <h2 className="mt-3 mb-3 text-[clamp(28px,3.4vw,40px)] leading-[1.12] font-extrabold">
//               <AccentTitle parts={oemStrength.title} />
//             </h2>
//             <p className="text-[14.5px] leading-[1.65] text-muted">{oemStrength.text}</p>
//           </div>

//           {/* Factory image strip */}
//           <figure className="mb-6 overflow-hidden rounded-2xl border border-line bg-white shadow-card">
//             <ImageSlot
//               id={oemStrength.image}
//               sizes="(max-width: 1020px) 100vw, 1100px"
//               icon="cog"
//               fit="cover"
//               className="h-[240px] w-full !rounded-none bg-[linear-gradient(135deg,#cfd8e4,#eef1f6)]"
//               iconClassName="text-[64px] text-slate-400"
//             />
//           </figure>

//           <div className="grid grid-cols-[1fr_1.4fr] gap-5 max-[1020px]:grid-cols-1">
//             <div className="rounded-2xl border border-line bg-white p-6 shadow-card">
//               <h3 className="mb-4 text-[14px] font-extrabold uppercase tracking-[.08em] text-muted">
//                 {oemStrength.oemsLabel}
//               </h3>
//               <div className="grid grid-cols-2 gap-3">
//                 {oemStrength.oems.map((oem) => (
//                   <div
//                     key={oem}
//                     className="grid h-[72px] place-items-center rounded-xl border border-line bg-[#f6f7fa] px-4 text-center text-[16px] font-extrabold tracking-tight text-navy"
//                   >
//                     {oem}
//                   </div>
//                 ))}
//               </div>
//             </div>

//             <div className="rounded-2xl border border-line bg-white p-6 shadow-card">
//               <h3 className="mb-4 text-[14px] font-extrabold uppercase tracking-[.08em] text-muted">
//                 {oemStrength.componentsLabel}
//               </h3>
//               <div className="grid grid-cols-3 gap-3 max-[620px]:grid-cols-1">
//                 {oemStrength.components.map((c) => (
//                   <div
//                     key={c.name}
//                     className="flex items-center gap-3 rounded-xl border border-line bg-[#fafbfd] px-4 py-3"
//                   >
//                     <span className="grid size-10 flex-none place-items-center rounded-full bg-brand-soft text-[20px] text-brand">
//                       <Icon name={c.icon} />
//                     </span>
//                     <b className="text-[13.5px] leading-[1.25] text-navy">{c.name}</b>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </div>

//           <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#1e2a3a] px-6 py-4 text-white">
//             {oemStrength.chain.map((step, i) => (
//               <div key={step} className="flex items-center gap-3">
//                 <span className="rounded-full bg-white/10 px-3.5 py-1.5 text-[13px] font-bold text-white">
//                   {step}
//                 </span>
//                 {i < oemStrength.chain.length - 1 && (
//                   <Icon name="arrow" className="text-[18px] text-brand" />
//                 )}
//               </div>
//             ))}
//           </div>
//         </Container>
//       </section>

//       {/* 3 ─ WHO WE ARE */}
//       <section className="bg-[#f6f7fa] py-14">
//         <Container className="grid grid-cols-[1fr_1.15fr] items-center gap-10 max-[900px]:grid-cols-1">
//           <figure className="overflow-hidden rounded-2xl border border-line bg-white shadow-card">
//             <ImageSlot
//               id={whoWeAre.image}
//               sizes="(max-width: 900px) 100vw, 520px"
//               icon="wrench"
//               className="h-[320px] w-full bg-[linear-gradient(180deg,#b9d4f0,#e4eefb_55%,#9aa6b5_56%,#6f7a8b)]"
//               iconClassName="text-[96px] text-white/60"
//             />
//           </figure>

//           <div>
//             <Eyebrow>{whoWeAre.eyebrow}</Eyebrow>
//             <h2 className="mt-3 mb-3 text-[clamp(28px,3.4vw,40px)] leading-[1.12] font-extrabold">
//               <AccentTitle parts={whoWeAre.title} />
//             </h2>
//             <p className="mb-6 text-[15px] leading-[1.7] text-muted">{whoWeAre.text}</p>

//             <div className="flex flex-wrap gap-2.5">
//               {whoWeAre.sectors.map((s) => (
//                 <AppLink
//                   key={s.label}
//                   href={s.href}
//                   className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2 text-[13px] font-bold text-navy shadow-sm transition-colors hover:border-brand hover:text-brand"
//                 >
//                   <Icon name={s.icon} className="text-[18px] text-brand" />
//                   {s.label}
//                 </AppLink>
//               ))}
//             </div>
//           </div>
//         </Container>
//       </section>

//       {/* 4 ─ GROUP AT A GLANCE */}
//       <section className="bg-[#1e2a3a] py-12 text-white">
//         <Container>
//           <div className="mb-6 flex items-center justify-between gap-4">
//             <span className="text-[13px] font-extrabold uppercase tracking-[.1em] text-brand">
//               The Group at a Glance
//             </span>
//             <span className="h-px flex-1 bg-white/15" />
//           </div>

//           <div className="grid grid-cols-4 gap-5 max-[1020px]:grid-cols-2 max-[520px]:grid-cols-1">
//             {glance.map((g) => (
//               <div
//                 key={g.label}
//                 className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[.04] p-5"
//               >
//                 <span className="grid size-12 flex-none place-items-center rounded-full bg-white/10 text-[24px] text-brand">
//                   <Icon name={g.icon} />
//                 </span>
//                 <div>
//                   <b className="block text-[26px] leading-[1.1] font-extrabold text-[#ffb400]">
//                     {g.value}
//                   </b>
//                   <span className="text-[13px] font-semibold text-white/80">{g.label}</span>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </Container>
//       </section>

//       {/* 5 ─ TIMELINE */}
//       <section className="py-14">
//         <Container>
//           <div className="mb-10 text-center">
//             <Eyebrow>{timeline.eyebrow}</Eyebrow>
//             <h2 className="mt-2 text-[clamp(28px,3.4vw,40px)] font-extrabold">
//               <AccentTitle parts={timeline.title} />
//             </h2>
//           </div>

//           <div className="relative">
//             <div
//               className="absolute top-[11px] right-0 left-0 h-[3px] bg-[#d7dce6] max-[900px]:hidden"
//               aria-hidden="true"
//             />
//             <ol className="grid grid-cols-4 gap-6 max-[900px]:grid-cols-2 max-[520px]:grid-cols-1">
//               {timeline.milestones.map((m) => (
//                 <li key={m.year} className="relative pt-8 max-[900px]:pt-0">
//                   <span
//                     className="absolute top-0 left-1/2 z-[2] size-[24px] -translate-x-1/2 rounded-full border-[5px] border-white bg-[#0b1432] shadow-[0_0_0_2px_#d7dce6] max-[900px]:hidden"
//                     aria-hidden="true"
//                   />
//                   <div className="overflow-hidden rounded-2xl border border-line bg-white text-center shadow-card">
//                     <div className="overflow-hidden">
//                       <ImageSlot
//                         id={m.image}
//                         sizes="(max-width: 900px) 50vw, 280px"
//                         icon="cal"
//                         fit="cover"
//                         className="h-[120px] w-full !rounded-none bg-[linear-gradient(135deg,#cfd8e4,#eef1f6)]"
//                         iconClassName="text-[38px] text-slate-400"
//                       />
//                     </div>
//                     <div className="p-5">
//                       <span className="inline-block rounded-full bg-brand-soft px-3 py-0.5 text-[11px] font-extrabold uppercase tracking-[.08em] text-brand">
//                         {m.tag}
//                       </span>
//                       <b className="mt-2 block text-[28px] leading-none font-extrabold text-navy">
//                         {m.year}
//                       </b>
//                       <p className="mt-2 text-[13.5px] leading-[1.4] font-bold text-ink">
//                         {m.title}
//                       </p>
//                       <span className="mt-1 block text-[12.5px] font-semibold text-muted">
//                         {m.subtitle}
//                       </span>
//                     </div>
//                   </div>
//                 </li>
//               ))}
//             </ol>
//           </div>
//         </Container>
//       </section>

//       {/* 6 ─ NETWORK */}
//       <section className="bg-[#f6f7fa] py-14">
//         <Container>
//           <div className="mb-8 text-center">
//             <Eyebrow>{network.eyebrow}</Eyebrow>
//             <h2 className="mt-2 text-[clamp(28px,3.4vw,40px)] font-extrabold">
//               <AccentTitle parts={network.title} />
//             </h2>
//           </div>

//           <div className="grid grid-cols-3 gap-5 max-[1020px]:grid-cols-1">
//             {network.locations.map((loc) => (
//               <div
//                 key={loc.name}
//                 className="overflow-hidden rounded-2xl border border-line bg-white shadow-card"
//               >
//                 <div className="overflow-hidden">
//                   <ImageSlot
//                     id={loc.image}
//                     sizes="(max-width: 1020px) 100vw, 360px"
//                     icon={loc.icon}
//                     fit="cover"
//                     className="h-[170px] w-full !rounded-none bg-[linear-gradient(135deg,#cfd8e4,#eef1f6)]"
//                     iconClassName="text-[52px] text-slate-400"
//                   />
//                 </div>
//                 <div className="p-6">
//                   <div className="mb-3 flex items-center justify-between gap-2">
//                     <span className="grid size-11 place-items-center rounded-full bg-brand-soft text-[22px] text-brand">
//                       <Icon name={loc.icon} />
//                     </span>
//                     <span className="rounded-full bg-navy px-3 py-1 text-[11.5px] font-bold text-white">
//                       {loc.badge}
//                     </span>
//                   </div>
//                   <h3 className="text-[21px] font-extrabold text-navy">{loc.name}</h3>
//                   <p className="mt-1.5 text-[13.5px] leading-[1.55] text-muted">{loc.text}</p>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </Container>
//       </section>

//       <Testimonials />

//       {/* 7 ─ CALL TO ACTION */}
//       <section className="py-14">
//         <Container>
//           <div className="flex flex-wrap items-center gap-6 rounded-[22px] bg-[linear-gradient(100deg,#b80416,#e1061c_60%,#c4051a)] px-8 py-7 text-white shadow-[0_18px_40px_rgba(225,6,28,.28)] max-[900px]:justify-center max-[900px]:text-center">
//             <div className="flex items-center gap-6 border-r border-white/30 pr-6 max-[900px]:border-0 max-[900px]:pr-0">
//               <Icon name="people" className="text-[58px] text-white/90" />
//               <h2 className="text-[clamp(24px,2.6vw,32px)] leading-[1.15] font-extrabold text-white">
//                 {cta.title[0]}
//                 <br />
//                 {cta.title[1]}
//               </h2>
//             </div>
//             <p className="max-w-[360px] flex-1 text-[14.5px] leading-[1.5] text-white/95">
//               {cta.text}
//             </p>
//             <Button
//               href={cta.button.href}
//               variant="white"
//               size="xl"
//               className="!px-8 !text-[16px] font-extrabold"
//             >
//               {cta.button.label} <Icon name="arrow" />
//             </Button>
//           </div>
//         </Container>
//       </section>
//     </>
//   );
// }

//v3 wireframe
import AppLink from "@/components/ui/AppLink";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import Icon, { type IconName } from "@/components/ui/Icon";
import ImageSlot from "@/components/ui/ImageSlot";
import PageHero from "@/components/ui/PageHero";
import type { ImageKey } from "@/lib/images";
import { pageMetadata } from "@/lib/seo";
import Testimonials from "@/modules/testimonials";

export const metadata = pageMetadata("/about");

/* ───────────────────────── CONTENT ───────────────────────── */

type TitlePart = { text: string; accent?: boolean };

const content = {
  hero: {
    badge: "About Us",
    eyebrow: "Part of the Shigan Group",
    h1: "Alternative Fuel Expertise, Backed by 20 Years of Shigan Group Engineering",
    text: "Shigan TechSolutions delivers mono-fuel and dual-fuel retrofitment for in-use diesel vehicles and equipment — powered by group-level component manufacturing.",
    image: "about.hero" as ImageKey,
  },

  group: {
    label: "SHIGAN GROUP",
    est: "Est. 2005",
    entities: [
      {
        name: "Shigan TechSolutions",
        role: "Retrofittment",
        badge: "You are here",
        current: true,
        href: "/about",
        cta: "",
        note: "Mono-fuel & dual-fuel retrofit solutions across automotive, locomotive, marine, off-highway and industrial applications.",
        image: "about.group.tech" as ImageKey,
        logo: "logo.shigan.tech" as ImageKey,
      },
      {
        name: "Shigan Quantum Technologies (SQT)",
        role: "Components for OEMs",
        current: false,
        href: "#oem-strength",
        cta: "Visit →",
        note: "Designs and manufactures CNG/LNG components for leading OEMs.",
        image: "about.group.sqt" as ImageKey,
        logo: "logo.shigan.sqt" as ImageKey,
      },
      {
        name: "Shigan Industries",
        role: "Precision manufacturer",
        current: false,
        href: "#network",
        cta: "Visit →",
        note: "Group manufacturing and precision industrial capabilities.",
        image: "about.group.industries" as ImageKey,
        logo: "logo.shigan.industries" as ImageKey,
      },
      {
        name: "Shigan Electronics",
        role: "Electronics mfg.",
        current: false,
        href: "#network",
        cta: "Visit →",
        note: "Electronics manufacturing and EV components (Jhajjar, planned 2026–27).",
        image: "about.group.electronics" as ImageKey,
        logo: "logo.shigan.electronics" as ImageKey,
      },
    ],
  },

  oemStrength: {
    eyebrow: "OEM strength, within the group",
    h2: "The Same Parts OEMs Trust, Behind Every Retrofit We Deliver",
    text: "Shigan Quantum Technologies (SQT), a Shigan Group company, designs and manufactures components for leading OEMs. The same engineering capability and manufacturing standards stand behind our retrofit solutions.",
    componentsLabel: "Components manufactured by SQT",
    components: [
      { image: "about.comp.ecu" as ImageKey, name: "ECU" },
      { image: "about.comp.injectors" as ImageKey, name: "CNG Injectors" },
      { image: "about.comp.rail" as ImageKey, name: "Fuel Rail Assembly" },
      { image: "about.comp.regulator" as ImageKey, name: "Pressure Regulators" },
      { image: "about.comp.sensors" as ImageKey, name: "Sensors & Controls" },
      { image: "about.comp.filters" as ImageKey, name: "High & Low Pressure Filters" },
    ],
    image: "about.oem.factory" as ImageKey,
    chain: ["Design", "Manufacture", "Test", "Retrofit", "Service"],
  },

  whoWeAre: {
    eyebrow: "Who we are",
    h2: "Retrofit Solutions Built to OEM Standards",
    text: "Shigan TechSolutions delivers mono-fuel and dual-fuel retrofitment for in-use diesel vehicles and equipment, across automotive, locomotive, marine, off-highway and industrial applications.",
    image: "about.facility" as ImageKey,
    sectors: [
      { icon: "truck" as IconName, label: "Automotive", href: "/retrofit-solutions/automobile" },
      { icon: "train" as IconName, label: "Locomotive", href: "/retrofit-solutions/locomotive" },
      { icon: "ship" as IconName, label: "Marine", href: "/retrofit-solutions/marine" },
      { icon: "excavator" as IconName, label: "Off-Highway", href: "/retrofit-solutions/off-highway" },
      { icon: "generator" as IconName, label: "Industrial / Gensets", href: "/retrofit-solutions/gensets" },
    ],
  },

  glance: [
    { value: "2005", label: "Est.", icon: "cal" as IconName },
    { value: "500+", label: "Employees", icon: "people" as IconName },
    { value: "₹300 Cr", label: "Revenue FY 24-25", icon: "chart" as IconName },
    { value: "Manesar", label: "HQ", icon: "pin" as IconName },
  ],

  timeline: {
    eyebrow: "Timeline",
    h2: "Giving India Its Firsts",
    milestones: [
      {
        year: "2008",
        title: "CNG dual-fuel loco engine",
        subtitle: "Railways",
        tag: "First",
        image: "about.timeline.2008" as ImageKey,
      },
      {
        year: "2015",
        title: "Hydrogen engine & bus for M&M",
        subtitle: "Hydrogen mobility",
        tag: "First",
        image: "about.timeline.2015" as ImageKey,
      },
      {
        year: "2016",
        title: "LNG bus for Tata Motors",
        subtitle: "Heavy commercial LNG",
        tag: "First",
        image: "about.timeline.2016" as ImageKey,
      },
      {
        year: "2022",
        title: "LNG dual-fuel loco engine",
        subtitle: "Railways",
        tag: "First",
        image: "about.timeline.2022" as ImageKey,
      },
    ],
  },

  network: {
    eyebrow: "Network",
    h2: "Engineering Excellence, Nationwide Reach.",
    locations: [
      {
        name: "Manesar",
        badge: "Since 2010",
        icon: "cog" as IconName,
        text: "Automated line with helium testing.",
        image: "about.network.manesar" as ImageKey,
      },
      {
        name: "Jhajjar",
        badge: "Planned for 2026-27",
        icon: "cpu" as IconName,
        text: "Electronics and EV components.",
        image: "about.network.jhajjar" as ImageKey,
      },
      {
        name: "Pan-India",
        badge: "Service footprint",
        icon: "headset" as IconName,
        text: "30+ service professionals.",
        image: "about.network.panindia" as ImageKey,
      },
    ],
  },

  cta: {
    eyebrow: "Call to action",
    h2: "Talk to Our Retrofit Specialists",
    text: "Speak with our team about retrofit solutions for your fleet or equipment.",
    button: { label: "Contact Our Team", href: "/contact" },
    image: "about.cta" as ImageKey,
  },
};

/* ───────────────────────── PAGE ───────────────────────── */

export default function AboutPage() {
  const { hero, group, oemStrength, whoWeAre, glance, timeline, network, cta } = content;

  return (
    <>
      <PageHero
        eyebrow={`${hero.badge} · ${hero.eyebrow}`}
        title={hero.h1}
        text={hero.text}
      />

      {/* HERO IMAGE BANNER */}
      <section className="bg-white py-8">
        <Container>
          <figure className="overflow-hidden rounded-2xl border border-line bg-white shadow-card">
            <ImageSlot
              id={hero.image}
              sizes="(max-width: 1020px) 100vw, 1200px"
              icon="building"
              fit="cover"
              className="h-[260px] w-full !rounded-none bg-[linear-gradient(135deg,#cfd8e4,#eef1f6)] max-[620px]:h-[180px]"
              iconClassName="text-[72px] text-slate-400"
            />
          </figure>
        </Container>
      </section>

      {/* GROUP ENTITIES */}
      <section className="border-b border-line bg-[#f6f7fa] py-12">
        <Container>
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="inline-block rounded-full bg-brand px-3.5 py-1 text-[11.5px] font-extrabold tracking-[.08em] text-white uppercase">
                {group.label}
              </span>
              <h2 className="mt-2 text-[clamp(22px,2.6vw,30px)] font-extrabold text-navy">
                Part of the Shigan Group
              </h2>
            </div>
            <span className="rounded-full border border-line bg-white px-4 py-1.5 text-[13px] font-bold text-navy shadow-sm">
              {group.est}
            </span>
          </div>

          <div className="grid grid-cols-4 gap-4 max-[1100px]:grid-cols-2 max-[620px]:grid-cols-1">
            {group.entities.map((e) => (
              <div
                key={e.name}
                className={`relative flex flex-col overflow-hidden rounded-2xl border bg-white shadow-card transition-all ${
                  e.current ? "border-brand ring-2 ring-brand/15" : "border-line hover:border-brand/40"
                }`}
              >
                <div className="relative overflow-hidden">
                  <ImageSlot
                    id={e.image}
                    sizes="(max-width: 1100px) 50vw, 25vw"
                    icon="building"
                    fit="cover"
                    className="h-[130px] w-full !rounded-none bg-[linear-gradient(135deg,#cfd8e4,#eef1f6)]"
                    iconClassName="text-[42px] text-slate-400"
                  />
                  <div className="absolute bottom-3 left-3 grid size-12 place-items-center overflow-hidden rounded-xl border border-white/60 bg-white p-1.5 shadow-md">
                    <ImageSlot
                      id={e.logo}
                      sizes="48px"
                      icon="building"
                      fit="contain"
                      className="h-full w-full !rounded-none bg-transparent"
                      iconClassName="text-[20px] text-brand"
                    />
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  {e.badge && (
                    <span
                      className={`mb-2.5 inline-block self-start rounded-full px-3 py-0.5 text-[11px] font-extrabold uppercase tracking-[.06em] ${
                        e.current ? "bg-brand text-white" : "bg-leaf-soft text-leaf"
                      }`}
                    >
                      {e.badge}
                    </span>
                  )}
                  <h3 className="text-[16px] leading-[1.25] font-extrabold text-navy">{e.name}</h3>
                  <span className="mt-1 block text-[13px] font-semibold text-brand">{e.role}</span>
                  <p className="mt-2 text-[12.5px] leading-[1.5] text-muted">{e.note}</p>
                  {e.cta && (
                    <AppLink
                      href={e.href}
                      className="mt-4 inline-flex items-center gap-1 text-[13px] font-bold text-navy hover:text-brand"
                    >
                      {e.cta}
                    </AppLink>
                  )}
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 2 ─ OEM STRENGTH */}
      <section id="oem-strength" className="scroll-mt-28 py-14">
        <Container>
          <div className="mb-8 max-w-[720px]">
            <Eyebrow>{oemStrength.eyebrow}</Eyebrow>
            <h2 className="mt-3 mb-3 text-[clamp(28px,3.4vw,40px)] leading-[1.12] font-extrabold">
              {oemStrength.h2}
            </h2>
            <p className="text-[14.5px] leading-[1.65] text-muted">{oemStrength.text}</p>
          </div>

          <figure className="mb-8 overflow-hidden rounded-2xl border border-line bg-white shadow-card">
            <ImageSlot
              id={oemStrength.image}
              sizes="(max-width: 1020px) 100vw, 1100px"
              icon="cog"
              fit="cover"
              className="h-[240px] w-full !rounded-none bg-[linear-gradient(135deg,#cfd8e4,#eef1f6)]"
              iconClassName="text-[64px] text-slate-400"
            />
          </figure>

          {/* LOGOS OPEN (No box/section wrapper) */}
          <div className="mb-12">
            <Testimonials logosOnly />
          </div>

          {/* COMPONENTS MANUFACTURED BY SQT (Open, no box/section wrapper) */}
          <div>
            <h3 className="mb-6 text-center text-[14px] font-extrabold uppercase tracking-[.08em] text-muted">
              {oemStrength.componentsLabel}
            </h3>
            <div className="grid grid-cols-3 gap-4 max-[900px]:grid-cols-2 max-[520px]:grid-cols-1">
              {oemStrength.components.map((c) => (
                <div
                  key={c.name}
                  className="flex flex-col items-center gap-3 text-center"
                >
                  <div className="h-[80px] w-full max-w-[120px] overflow-hidden bg-white">
                    <ImageSlot
                      id={c.image}
                      sizes="120px"
                      icon="cog"
                      fit="contain"
                      className="h-full w-full !rounded-none bg-white"
                      iconClassName="text-[28px] text-slate-400"
                    />
                  </div>
                  <b className="text-[14px] leading-[1.25] text-navy">{c.name}</b>
                </div>
              ))}
            </div>
          </div>

          {/* SIMPLE PLAIN-TEXT STEPPER */}
          {/* <div className="mt-8 border-t border-line pt-6">
            <ol className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[15px] font-extrabold text-navy">
              {oemStrength.chain.map((step, i) => (
                <li key={step} className="flex items-center gap-6">
                  <span>{step}</span>
                  {i < oemStrength.chain.length - 1 && (
                    <Icon name="arrow" className="text-[18px] text-brand" />
                  )}
                </li>
              ))}
            </ol>
          </div> */}
        </Container>
      </section>

      {/* 3 ─ WHO WE ARE */}
      <section className="bg-[#f6f7fa] py-14">
        <Container className="grid grid-cols-[1fr_1.15fr] items-center gap-10 max-[900px]:grid-cols-1">
          <figure className="overflow-hidden rounded-2xl border border-line bg-white shadow-card">
            <ImageSlot
              id={whoWeAre.image}
              sizes="(max-width: 900px) 100vw, 520px"
              icon="wrench"
              className="h-[320px] w-full bg-[linear-gradient(180deg,#b9d4f0,#e4eefb_55%,#9aa6b5_56%,#6f7a8b)]"
              iconClassName="text-[96px] text-white/60"
            />
          </figure>

          <div>
            <Eyebrow>{whoWeAre.eyebrow}</Eyebrow>
            <h2 className="mt-3 mb-3 text-[clamp(28px,3.4vw,40px)] leading-[1.12] font-extrabold">
              {whoWeAre.h2}
            </h2>
            <p className="mb-6 text-[15px] leading-[1.7] text-muted">{whoWeAre.text}</p>

            <div className="flex flex-wrap gap-2.5">
              {whoWeAre.sectors.map((s) => (
                <AppLink
                  key={s.label}
                  href={s.href}
                  className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2 text-[13px] font-bold text-navy shadow-sm transition-colors hover:border-brand hover:text-brand"
                >
                  <Icon name={s.icon} className="text-[18px] text-brand" />
                  {s.label}
                </AppLink>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* 4 ─ GROUP AT A GLANCE */}
      <section className="bg-[#1e2a3a] py-12 text-white">
        <Container>
          <div className="mb-6 flex items-center justify-between gap-4">
            <span className="text-[13px] font-extrabold uppercase tracking-[.1em] text-brand">
              The Group at a Glance
            </span>
            <span className="h-px flex-1 bg-white/15" />
          </div>

          <div className="grid grid-cols-4 gap-5 max-[1020px]:grid-cols-2 max-[520px]:grid-cols-1">
            {glance.map((g) => (
              <div
                key={g.label}
                className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[.04] p-5"
              >
                <span className="grid size-12 flex-none place-items-center rounded-full bg-white/10 text-[24px] text-brand">
                  <Icon name={g.icon} />
                </span>
                <div>
                  <b className="block text-[26px] leading-[1.1] font-extrabold text-[#ffb400]">
                    {g.value}
                  </b>
                  <span className="text-[13px] font-semibold text-white/80">{g.label}</span>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 5 ─ TIMELINE */}
      <section className="py-14">
        <Container>
          <div className="mb-10 text-center">
            <Eyebrow>{timeline.eyebrow}</Eyebrow>
            <h2 className="mt-2 text-[clamp(28px,3.4vw,40px)] font-extrabold">
              {timeline.h2}
            </h2>
          </div>

          <div className="relative">
            <div
              className="absolute top-[11px] right-0 left-0 h-[3px] bg-[#d7dce6] max-[900px]:hidden"
              aria-hidden="true"
            />
            <ol className="grid grid-cols-4 gap-6 max-[900px]:grid-cols-2 max-[520px]:grid-cols-1">
              {timeline.milestones.map((m) => (
                <li key={m.year} className="relative pt-8 max-[900px]:pt-0">
                  <span
                    className="absolute top-0 left-1/2 z-[2] size-[24px] -translate-x-1/2 rounded-full border-[5px] border-white bg-[#0b1432] shadow-[0_0_0_2px_#d7dce6] max-[900px]:hidden"
                    aria-hidden="true"
                  />
                  <div className="overflow-hidden rounded-2xl border border-line bg-white text-center shadow-card">
                    <div className="overflow-hidden">
                      <ImageSlot
                        id={m.image}
                        sizes="(max-width: 900px) 50vw, 280px"
                        icon="cal"
                        fit="cover"
                        className="h-[120px] w-full !rounded-none bg-[linear-gradient(135deg,#cfd8e4,#eef1f6)]"
                        iconClassName="text-[38px] text-slate-400"
                      />
                    </div>
                    <div className="p-5">
                      <span className="inline-block rounded-full bg-brand-soft px-3 py-0.5 text-[11px] font-extrabold uppercase tracking-[.08em] text-brand">
                        {m.tag}
                      </span>
                      <b className="mt-2 block text-[28px] leading-none font-extrabold text-navy">
                        {m.year}
                      </b>
                      <p className="mt-2 text-[13.5px] leading-[1.4] font-bold text-ink">
                        {m.title}
                      </p>
                      <span className="mt-1 block text-[12.5px] font-semibold text-muted">
                        {m.subtitle}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </section>

      {/* 6 ─ NETWORK */}
      <section className="bg-[#f6f7fa] py-14">
        <Container>
          <div className="mb-8 text-center">
            <Eyebrow>{network.eyebrow}</Eyebrow>
            <h2 className="mt-2 text-[clamp(28px,3.4vw,40px)] font-extrabold">
              {network.h2}
            </h2>
          </div>

          <div className="grid grid-cols-3 gap-5 max-[1020px]:grid-cols-1">
            {network.locations.map((loc) => (
              <div
                key={loc.name}
                className="overflow-hidden rounded-2xl border border-line bg-white shadow-card"
              >
                <div className="overflow-hidden">
                  <ImageSlot
                    id={loc.image}
                    sizes="(max-width: 1020px) 100vw, 360px"
                    icon={loc.icon}
                    fit="cover"
                    className="h-[170px] w-full !rounded-none bg-[linear-gradient(135deg,#cfd8e4,#eef1f6)]"
                    iconClassName="text-[52px] text-slate-400"
                  />
                </div>
                <div className="p-6">
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <span className="grid size-11 place-items-center rounded-full bg-brand-soft text-[22px] text-brand">
                      <Icon name={loc.icon} />
                    </span>
                    <span className="rounded-full bg-navy px-3 py-1 text-[11.5px] font-bold text-white">
                      {loc.badge}
                    </span>
                  </div>
                  <h3 className="text-[21px] font-extrabold text-navy">{loc.name}</h3>
                  <p className="mt-1.5 text-[13.5px] leading-[1.55] text-muted">{loc.text}</p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 7 ─ CALL TO ACTION */}
      <section className="py-14">
        <Container>
          <div className="grid grid-cols-[1.2fr_1fr] items-center gap-6 overflow-hidden rounded-[22px] bg-[linear-gradient(100deg,#b80416,#e1061c_60%,#c4051a)] p-8 text-white shadow-[0_18px_40px_rgba(225,6,28,.28)] max-[900px]:grid-cols-1 max-[900px]:text-center">
            <div>
              <span className="text-[12px] font-extrabold uppercase tracking-[.1em] text-white/80">
                {cta.eyebrow}
              </span>
              <h2 className="mt-1 mb-3 text-[clamp(26px,3vw,36px)] leading-[1.15] font-extrabold text-white">
                {cta.h2}
              </h2>
              <p className="mb-6 max-w-[460px] text-[14.5px] leading-[1.55] text-white/95 max-[900px]:mx-auto">
                {cta.text}
              </p>
              <Button
                href={cta.button.href}
                variant="white"
                size="xl"
                className="!px-8 !text-[16px] font-extrabold"
              >
                {cta.button.label} <Icon name="arrow" />
              </Button>
            </div>
            <figure className="overflow-hidden rounded-xl border border-white/20 shadow-lg max-[900px]:hidden">
              <ImageSlot
                id={cta.image}
                sizes="(max-width: 900px) 100vw, 440px"
                icon="people"
                fit="cover"
                className="h-[220px] w-full !rounded-none bg-white/10"
                iconClassName="text-[52px] text-white/50"
              />
            </figure>
          </div>
        </Container>
      </section>
    </>
  );
}