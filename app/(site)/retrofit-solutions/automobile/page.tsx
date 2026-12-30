import AppLink from "@/components/ui/AppLink";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import Icon, { type IconName } from "@/components/ui/Icon";
import PageHero from "@/components/ui/PageHero";
import { pageMetadata } from "@/lib/seo";
import Testimonials from "@/modules/testimonials";

export const metadata = pageMetadata("/retrofitting/automobile");

/* ───────────────────────── CONTENT (Wireframe v7) ───────────────────────── */

type TitlePart = { text: string; accent?: boolean };

const content = {
  hero: {
    eyebrow: "Retrofitting · Automotive",
    h1: "CNG & LNG Retrofit Solutions for Commercial Fleets",
    text: "OEM-standard conversions for in-use diesel trucks and buses.",
  },

  intro: {
    eyebrow: "Your vehicle, converted",
    h2: "CNG and LNG Conversion for Your Fleet",
    chips: ["Trucks","Buses", "Heavy Trailers"],
    image: "/images/retrofit/automobile/suits-banner.png",
    imageAlt: "Buses, trucks and heavy trailers converted to CNG and LNG",
    stepsTitle: "From Diesel to Natural Gas in Four Steps",
    steps: [
      {
        n: "01",
        owner: "Your choice",
        title: "Choose Your Fuel",
        text: "Choose CNG or LNG based on your vehicle’s eligibility and where your drivers can refuel.",
      },
      {
        n: "02",
        owner: "Your choice",
        title: "Recondition or Replace",
        text: "Choose between reconditioning your engine with OEM parts and fitting a new OEM long-block engine.",
      },
      {
        n: "03",
        owner: "Our role",
        title: "Approved Kit Installation",
        text: "We install the CNG or LNG kit approved for your vehicle, including the fuel lines, ECU, injectors and sensors.",
      },
      {
        n: "04",
        owner: "Our role",
        title: "RC Endorsement Support",
        text: "We help prepare the paperwork for verification so the registering authority can update your RC.",
      },
    ],
  },

  benefits: {
    eyebrow: "Benefits",
    h2: "How Much Could I Save Without Losing Power?",
    stats: [
      { value: "25–35%", label: "lower operating costs" },
      { value: "10%", label: "better CNG fuel efficiency" },
      { value: "15%", label: "better LNG fuel efficiency" },
      { value: "Same as diesel", label: "Power and torque" },
    ],
    points: [
      "Lower maintenance costs",
      "Cleaner combustion",
      "Reduced risk of diesel theft",
      "Longer engine and spark-plug life",
      "Overheating and overspeed protection",
    ],
    note: "Shigan TechSolutions estimates versus diesel. Results vary by application.",
  },

  proof: {
    eyebrow: "Proof of service",
    h2: "Which Fleets Have Made the Switch?",
    stats: [
      { value: "400+", label: "Buses and trucks converted through dealers" },
      { value: "170+", label: "CNG models with type approval" },
      { value: "100+", label: "LNG models with approved kits" },
      { value: "30+", label: "Trained service professionals" },
      { value: "12", label: "Retrofit locations" },
    ],
    columns: [
      {
        title: "State transport undertakings",
        icon: "bus" as IconName,
        text: "MSRTC: 150 buses converted to CNG. Contract awarded for another 150. BSRTC: 21 buses converted to CNG. Other clients include RSRTC and TNSTC.",
      },
      {
        title: "Logistics and fleet operators",
        icon: "truck" as IconName,
        text: "IVC Logistics · BEST Roadways · ABC Logistics · ICM Logistics · MFL India",
      },
    ],
    trailer: {
      label: "Heavy trailer",
      title: "18 Ashok Leyland 5523 trailers (55 t GVW) converted to LNG.",
      stat: "12%",
      text: "better fuel efficiency than diesel — reported by Shigan TechSolutions.",
      image: "/images/retrofit/automobile/lcv.jpg",
    },
  },

  safety: {
    eyebrow: "Retrofit approval and safety",
    h2: "Safety and Emission Standards for Your Retrofit",
    cards: [
      {
        icon: "clipboardCheck" as IconName,
        kicker: "Type approval",
        title: "Is the kit approved for my vehicle?",
        text: "Ask to see the Type Approval Certificate (TAC). Check that it covers your vehicle model and the fuel you plan to use.",
      },
      {
        icon: "shield" as IconName,
        kicker: "Fuel system safety",
        title: "How is my CNG system protected?",
        text: "Shigan TechSolutions follows AIS-024 when bending high-pressure CNG lines. Cylinder valves help protect against excess pressure and gas flow.",
      },
      {
        icon: "leaf" as IconName,
        kicker: "Emission control",
        title: "How are exhaust emissions controlled?",
        text: "Closed-loop ECU control and a BS-IV compliant catalytic converter keep exhaust emissions regulated and within standards.",
      },
    ],
  },

  mpfi: {
    eyebrow: "What sets Shigan TechSolutions apart",
    h2: "How Does the Kit Improve Mileage and Help Diagnose Faults?",
    text: "Shigan TechSolutions uses multi-point fuel injection (MPFI). A shared gas rail supplies individual injectors so the ECU can control fuel delivery to each cylinder.",
    rows: [
      ["Fuel delivery", "Mechanical venturi", "Gas rail and individual injectors"],
      ["Fuel control", "Open-loop control", "Closed-loop ECU control with oxygen sensor feedback"],
      ["Fault diagnosis", "Mechanical checks", "In-house ECU and sensor data help identify faults"],
      ["Fittings", "Carbon steel", "Stainless steel"],
      ["Filling", "Slow filling", "Slow and fast filling"],
    ],
    mileageCallout:
      "Shigan TechSolutions reports 10–15% better CNG mileage versus conventional single-point or distributor systems, depending on the application.",
    remoteNote:
      "Shigan TechSolutions technicians can review ECU data remotely on connected vehicles and guide drivers through troubleshooting.",
  },

  components: {
    eyebrow: "In-house components",
    h2: "Inside Your Retrofit Kit",
    text: "Shigan Quantum Technologies supplies alternative fuel components to OEMs. The same manufacturing capabilities support our retrofit kits.",
    oems: [
      { name: "Tata Motors", src: "/images/customer-logos/TATA.png" },
      { name: "Ashok Leyland", src: "/images/customer-logos/ASHOK.png" },
      { name: "Eicher", src: "/images/customer-logos/EICHER.png" },
      { name: "Mahindra", src: "/images/customer-logos/Mahindra.png" },
    ],
    items: [
      { image: "/images/about/comp-ecu.jpg", name: "ECU" },
      { image: "/images/about/comp-injectors.jpg", name: "CNG Injectors" },
      { image: "/images/about/comp-rail.jpg", name: "Fuel Rail Assembly" },
      { image: "/images/about/comp-regulator.jpg", name: "Pressure Regulators" },
      { image: "/images/about/comp-sensors.jpg", name: "Sensors & Controls" },
      { image: "/images/about/comp-filters.jpg", name: "High & Low Pressure Filters" },
    ],
    plant: {
      badge: "MANESAR PLANT",
      // title: "Manesar plant",
      text: "Our Manesar plant produces fuel system components for both new vehicles and retrofits.",
      image: "/images/about/network-manesar.jpg",
    },
  },
};

/* ───────────────────────── PAGE ───────────────────────── */

export default function AutomotiveRetrofitPage() {
  const { hero, intro, benefits, proof, safety, mpfi, components } = content;

  return (
    <>
      <PageHero eyebrow={hero.eyebrow} title={hero.h1} text={hero.text} />

      {/* 1 ─ YOUR VEHICLE, CONVERTED */}
      <section id="converted" className="scroll-mt-32 bg-[#f6f7fa] py-14">
        <Container>
          <div className="mb-8 text-center">
            {/* <Eyebrow>{intro.eyebrow}</Eyebrow> */}
            <h2 className="mt-2 text-[clamp(28px,3.4vw,40px)] leading-[1.12] font-extrabold text-navy">
              {intro.h2}
            </h2>
            <div className="mt-4 flex flex-wrap justify-center gap-2.5">
              {intro.chips.map((chip) => (
                <span
                  key={chip}
                  className="rounded-full border border-line bg-white px-4 py-1.5 text-[12.5px] font-extrabold uppercase tracking-[.06em] text-navy shadow-sm"
                >
                  {chip}
                </span>
              ))}
            </div>
          </div>

          <figure className="mb-10 overflow-hidden rounded-[18px] border border-line bg-white shadow-card">
            <div className="relative h-[220px] w-full overflow-hidden sm:h-[280px] md:h-[340px]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={intro.image}
                alt={intro.imageAlt}
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </div>
          </figure>

          <h3 className="mb-6 text-center text-[20px] font-extrabold text-navy">
            {intro.stepsTitle}
          </h3>

          <div className="grid grid-cols-2 gap-5 max-[900px]:grid-cols-1">
            {/* YOUR CHOICES */}
            <div className="rounded-2xl border border-line bg-white p-5 shadow-card">
              <span className="mb-4 inline-block text-[11.5px] font-extrabold uppercase tracking-[.1em] text-muted">
                Your Choices
              </span>
              <div className="grid gap-4">
                {intro.steps.slice(0, 2).map((s) => (
                  <div key={s.n} className="flex gap-4 rounded-xl bg-[#fafbfd] p-4">
                    <span className="text-[28px] leading-none font-extrabold text-brand">
                      {s.n}
                    </span>
                    <div>
                      <b className="block text-[16px] font-extrabold text-navy">{s.title}</b>
                      <p className="mt-1 text-[13.5px] leading-[1.5] text-muted">{s.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* OUR ROLE */}
            <div className="rounded-2xl border border-line bg-white p-5 shadow-card">
              <span className="mb-4 inline-block text-[11.5px] font-extrabold uppercase tracking-[.1em] text-brand">
                Our Role
              </span>
              <div className="grid gap-4">
                {intro.steps.slice(2, 4).map((s) => (
                  <div key={s.n} className="flex gap-4 rounded-xl bg-[#fafbfd] p-4">
                    <span className="text-[28px] leading-none font-extrabold text-brand">
                      {s.n}
                    </span>
                    <div>
                      <b className="block text-[16px] font-extrabold text-navy">{s.title}</b>
                      <p className="mt-1 text-[13.5px] leading-[1.5] text-muted">{s.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 2 ─ BENEFITS */}
      <section id="benefits" className="scroll-mt-32 py-14">
        <Container>
          <div className="mb-8 text-center">
            <Eyebrow>{benefits.eyebrow}</Eyebrow>
            <h2 className="mt-2 text-[clamp(28px,3.4vw,40px)] leading-[1.12] font-extrabold text-navy">
              {benefits.h2}
            </h2>
          </div>

          <div className="mb-8 grid grid-cols-4 gap-4 max-[1020px]:grid-cols-2 max-[520px]:grid-cols-1">
            {benefits.stats.map((s) => (
              <div
                key={s.label}
                className="rounded-2xl border border-line bg-white p-6 shadow-card"
              >
                <b className="block text-[28px] leading-[1.1] font-extrabold text-brand">
                  {s.value}
                </b>
                <span className="mt-1.5 block text-[13.5px] font-semibold text-muted">
                  {s.label}
                </span>
              </div>
            ))}
          </div>

          <div className="rounded-2xl border border-line bg-[#f6f7fa] p-6">
            <ul className="grid grid-cols-2 gap-3 max-[620px]:grid-cols-1">
              {benefits.points.map((p) => (
                <li
                  key={p}
                  className="flex items-center gap-2.5 text-[14px] font-semibold text-navy"
                >
                  <span className="grid size-5 flex-none place-items-center rounded-full bg-brand text-[11px] text-white">
                    <Icon name="check" />
                  </span>
                  {p}
                </li>
              ))}
            </ul>
          </div>
          {/* <p className="mt-4 text-[12px] italic text-muted">{benefits.note}</p> */}
        </Container>
      </section>

      {/* 3 ─ PROOF OF SERVICE */}
      <section id="proof" className="scroll-mt-32 bg-[#f6f7fa] py-14">
        <Container>
          <div className="mb-8 text-center">
            <Eyebrow>{proof.eyebrow}</Eyebrow>
            <h2 className="mt-2 text-[clamp(28px,3.4vw,40px)] leading-[1.12] font-extrabold text-navy">
              {proof.h2}
            </h2>
          </div>

          <div className="mb-8 grid grid-cols-5 gap-4 max-[1020px]:grid-cols-2 max-[520px]:grid-cols-1">
            {proof.stats.map((s) => (
              <div
                key={s.label}
                className="rounded-2xl border border-line bg-white p-5 text-center shadow-card"
              >
                <b className="block text-[28px] leading-none font-extrabold text-brand">
                  {s.value}
                </b>
                <span className="mt-2 block text-[12.5px] leading-[1.4] text-muted">
                  {s.label}
                </span>
              </div>
            ))}
          </div>

          <div className="mb-6 grid grid-cols-2 gap-5 max-[900px]:grid-cols-1">
            {proof.columns.map((col) => (
              <div
                key={col.title}
                className="rounded-2xl border border-line bg-white p-6 shadow-card"
              >
                <div className="mb-3 flex items-center gap-3">
                  <span className="grid size-11 place-items-center rounded-full bg-brand-soft text-[22px] text-brand">
                    <Icon name={col.icon} />
                  </span>
                  <h3 className="text-[18px] font-extrabold text-navy">{col.title}</h3>
                </div>
                <p className="text-[13.5px] leading-[1.55] text-muted">{col.text}</p>
              </div>
            ))}
          </div>

          {/* Heavy trailer highlight */}
          <div className="grid grid-cols-[1fr_1.2fr] items-center gap-6 overflow-hidden rounded-2xl bg-[#1e2a3a] p-6 text-white shadow-card max-[900px]:grid-cols-1">
            <figure className="overflow-hidden rounded-xl">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={proof.trailer.image}
                alt="Heavy trailer converted to LNG"
                className="h-[220px] w-full object-cover"
                loading="lazy"
              />
            </figure>
            <div>
              <span className="inline-block rounded-full bg-brand px-3 py-1 text-[11px] font-extrabold uppercase tracking-[.08em] text-white">
                {proof.trailer.label}
              </span>
              <h3 className="mt-3 text-[20px] font-extrabold text-white">
                {proof.trailer.title}
              </h3>
              <p className="mt-2 text-[14px] leading-[1.5] text-white/85">
                <b className="text-[#ffb400]">{proof.trailer.stat}</b> {proof.trailer.text}
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* 4 ─ RETROFIT APPROVAL AND SAFETY */}
      <section id="safety" className="scroll-mt-32 py-14">
        <Container>
          <div className="mb-8 text-center">
            <Eyebrow>{safety.eyebrow}</Eyebrow>
            <h2 className="mt-2 text-[clamp(28px,3.4vw,40px)] leading-[1.12] font-extrabold text-navy">
              {safety.h2}
            </h2>
          </div>

          <div className="grid grid-cols-3 gap-5 max-[1020px]:grid-cols-1">
            {safety.cards.map((c) => (
              <div
                key={c.kicker}
                className="rounded-2xl border border-line bg-white p-6 shadow-card"
              >
                <span className="mb-4 grid size-12 place-items-center rounded-full bg-brand-soft text-[24px] text-brand">
                  <Icon name={c.icon} />
                </span>
                <span className="block text-[11.5px] font-extrabold uppercase tracking-[.08em] text-brand">
                  {c.kicker}
                </span>
                <h3 className="mt-1.5 text-[18px] font-extrabold text-navy">{c.title}</h3>
                <p className="mt-2.5 text-[13.5px] leading-[1.6] text-muted">{c.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 5 ─ WHAT SETS SHIGAN TECHSOLUTION APART (MPFI Comparison) */}
      <section id="mpfi" className="scroll-mt-32 bg-[#f6f7fa] py-14">
        <Container>
          <div className="mb-8 max-w-[760px]">
            <Eyebrow>{mpfi.eyebrow}</Eyebrow>
            <h2 className="mt-2 mb-3 text-[clamp(28px,3.4vw,40px)] leading-[1.12] font-extrabold text-navy">
              {mpfi.h2}
            </h2>
            <p className="text-[14.5px] leading-[1.65] text-muted">{mpfi.text}</p>
          </div>

          <div className="mb-6 overflow-x-auto rounded-2xl border border-line bg-white shadow-card">
            <table className="w-full min-w-[640px] border-collapse text-left text-[13.5px]">
              <thead>
                <tr className="bg-[#1e2a3a] text-white">
                  <th className="px-5 py-3.5 font-extrabold">Feature</th>
                  <th className="px-5 py-3.5 font-extrabold">Conventional distributor kit</th>
                  <th className="px-5 py-3.5 font-extrabold text-brand-soft">
                    Shigan TechSolution CNG MPFI kit
                  </th>
                </tr>
              </thead>
              <tbody>
                {mpfi.rows.map(([feature, conv, shigan], i) => (
                  <tr key={feature} className={i % 2 ? "bg-[#fafbfd]" : "bg-white"}>
                    <td className="px-5 py-3.5 font-bold text-navy">{feature}</td>
                    <td className="px-5 py-3.5 text-muted">{conv}</td>
                    <td className="px-5 py-3.5 font-semibold text-ink">
                      <span className="mr-2 inline-block text-brand">●</span>
                      {shigan}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="grid grid-cols-2 gap-4 max-[900px]:grid-cols-1">
            <div className="flex items-start gap-3 rounded-2xl bg-leaf-soft p-4">
              <Icon name="chart" className="mt-0.5 text-[24px] text-leaf" />
              <p className="text-[13.5px] leading-[1.55] font-semibold text-navy">
                {mpfi.mileageCallout}
              </p>
            </div>
            <div className="flex items-start gap-3 rounded-2xl bg-brand-soft p-4">
              <Icon name="cpu" className="mt-0.5 text-[24px] text-brand" />
              <p className="text-[13.5px] leading-[1.55] font-semibold text-navy">
                {mpfi.remoteNote}
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* 6 ─ IN-HOUSE COMPONENTS */}
      <section id="components" className="scroll-mt-32 py-14">
        <Container>
          <div className="mb-8 max-w-[760px]">
            <Eyebrow>{components.eyebrow}</Eyebrow>
            <h2 className="mt-2 mb-3 text-[clamp(28px,3.4vw,40px)] leading-[1.12] font-extrabold text-navy">
              {components.h2}
            </h2>
            <p className="text-[14.5px] leading-[1.65] text-muted">{components.text}</p>
          </div>

          {/* 4 real OEM logos - Larger, open */}
          <div className="mb-10 flex flex-wrap items-center gap-8">

            <Testimonials logosOnly />
            {/* <span className="text-[12.5px] font-extrabold uppercase tracking-[.08em] text-muted">
              Trusted by:
            </span>
            {components.oems.map((oem) => (
              <div
                key={oem.name}
                className="flex h-[72px] items-center justify-center"
              >
               
                <img
                  src={oem.src}
                  alt={oem.name}
                  className="max-h-[56px] w-auto max-w-[160px] object-contain"
                  loading="lazy"
                />
              </div>
            ))} */}
          </div>

          {/* Component images - Open, bigger */}
          <div className="mb-10 grid grid-cols-3 gap-8 max-[1020px]:grid-cols-2 max-[620px]:grid-cols-1">
            {components.items.map((it) => (
              <div
                key={it.name}
                className="flex flex-col items-center gap-4 text-center"
              >
                <div className="flex h-[160px] w-full items-center justify-center">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={it.image}
                    alt={it.name}
                    className="max-h-full max-w-full object-contain"
                    loading="lazy"
                  />
                </div>
                <b className="text-[15px] font-extrabold text-navy">{it.name}</b>
              </div>
            ))}
          </div>

          {/* Manesar Plant Card */}
          <div className="grid grid-cols-[1fr_1.2fr] items-center gap-6 overflow-hidden rounded-2xl border border-line bg-white shadow-card max-[900px]:grid-cols-1">
            <figure className="h-full min-h-[220px] overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={components.plant.image}
                alt="Manesar plant"
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </figure>
            <div className="p-6 max-[900px]:pt-0">
              <span className="inline-block rounded-full bg-navy px-3 py-1 text-[11px] font-extrabold uppercase tracking-[.08em] text-white">
                {components.plant.badge}
              </span>
              {/* <h3 className="mt-3 text-[22px] font-extrabold text-navy">
                {components.plant.title}
              </h3> */}
              <p className="mt-2 text-[14.5px] leading-[1.6] text-muted">
                {components.plant.text}
              </p>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}