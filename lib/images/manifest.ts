/**
 * Image registry — the ONE place that knows where images live.
 * Components never hard-code paths: they call `getImage("key")` / `<Photo id="key" />`.
 *
 * To add an image: drop the file in /public/images/<group>/ and add an entry here.
 * To swap one (or move to a CDN), change only its `src`.
 */
export type ImageAsset = { src: string; alt: string };

export const IMAGES = {
  "hero.poster": { src: "/images/hero/poster.jpg", alt: "Shigan TechSolutions" },

  "solutions.retrofitting": { src: "/images/solutions/retrofitting.jpg", alt: "Retrofitting" },
  "solutions.fire": { src: "/images/solutions/fire-suppression.jpg", alt: "Fire suppression" },

  "about.facility": { src: "/images/about/facility.jpg", alt: "Shigan facility" },

  "retrofit.trucks": { src: "/images/retrofit/trucks.jpg", alt: "Trucks retrofit" },

  "fire.extinguishers": { src: "/images/fire/extinguishers.jpg", alt: "Fire extinguishers" },
  "fire.bess": { src: "/images/fire/bess.jpg", alt: "BESS" },
  "fire.generator": { src: "/images/fire/generator.jpg", alt: "Generator" },
  "fire.data-centre": { src: "/images/fire/data-centre.jpg", alt: "Data centre" },
  "retrofit.mono": { src: "/images/retrofit/mono.png", alt: "Mono-fuel retrofit solution" },
  "retrofit.dual": { src: "/images/retrofit/dual-fuel.png", alt: "Dual-fuel retrofit solution" },
  "performance.engine": { src: "/images/retrofit/engine.png", alt: "CNG industrial engine" },

  // /retrofit-solutions page — drop files in /public/images/retrofit-solutions/
  "rs.hero": { src: "/images/retrofit-solutions/hero-truck.jpg", alt: "CNG tanker truck" },
  "rs.engine": { src: "/images/retrofit-solutions/engine.png", alt: "Dual-fuel engine" },
  "rs.trucks": { src: "/images/retrofit-solutions/trucks.jpg", alt: "Trucks" },
  "rs.buses": { src: "/images/retrofit-solutions/buses.jpg", alt: "Buses" },
  "rs.vessels": { src: "/images/retrofit-solutions/vessels.jpg", alt: "Vessels" },
  "rs.generators": { src: "/images/retrofit-solutions/generators.jpg", alt: "Generators" },
  "rs.cng": { src: "/images/retrofit-solutions/cng-nozzle.jpg", alt: "CNG refuelling nozzle" },

  // 5 Category Cards for Retrofitting Solutions
  "retrofit.automotive": { src: "/images/retrofit/trucks.jpg", alt: "Automotive retrofit" },
  "retrofit.locomotive": { src: "/images/retrofit/locomotive.png", alt: "Locomotive retrofit" },
  "retrofit.marine": { src: "/images/retrofit/marine.png", alt: "Marine retrofit" },
  "retrofit.offHighway": { src: "/images/retrofit/off-highway.png", alt: "Off-highway retrofit" },
  "retrofit.gensets": { src: "/images/retrofit/gensets.png", alt: "Gensets retrofit" },

  /* ───────────────────── AUTOMOBILE PAGE (/retrofitting/automobile) ───────────────────── */
  // drop files in /public/images/retrofit/automobile/
  "auto.hero": { src: "/images/retrofit/automobile/hero.jpg", alt: "Car with an approved mono-fuel CNG conversion kit fitted" },
  "auto.overview": { src: "/images/retrofit/automobile/overview.jpg", alt: "Mono-fuel CNG conversion components inside a vehicle" },
  "auto.diagram": { src: "/images/retrofit/automobile/diagram.jpg", alt: "Diagram of a mono-fuel CNG gas path from cylinder to engine" },
  "auto.safety": { src: "/images/retrofit/automobile/safety.jpg", alt: "Leak test and safety inspection of a CNG cylinder and lines" },
  "auto.vehicles": { src: "/images/retrofit/automobile/vehicles.jpg", alt: "Range of supported cars, taxis, LCVs and 3-wheelers" },
  "auto.kit": { src: "/images/retrofit/automobile/kit.jpg", alt: "CNG conversion kit components laid out" },
  // who it suits
  "auto.suit.car": { src: "/images/retrofit/automobile/car.jpg", alt: "Car running on CNG" },
  "auto.suit.taxi": { src: "/images/retrofit/automobile/taxi.jpg", alt: "Taxi cab running on CNG" },
  "auto.suit.lcv": { src: "/images/retrofit/automobile/lcv.jpg", alt: "Light commercial vehicle" },
  "auto.suit.threeWheeler": { src: "/images/retrofit/automobile/three-wheeler.jpg", alt: "CNG auto-rickshaw / cargo 3-wheeler" },
  // process steps
  "auto.step.check": { src: "/images/retrofit/automobile/step-check.jpg", alt: "Vehicle compatibility check" },
  "auto.step.fitment": { src: "/images/retrofit/automobile/step-fitment.jpg", alt: "CNG kit installation" },
  "auto.step.testing": { src: "/images/retrofit/automobile/step-testing.jpg", alt: "Tuning and road testing" },
  "auto.step.rto": { src: "/images/retrofit/automobile/step-rto.jpg", alt: "RTO approval paperwork" },
  "auto.step.support": { src: "/images/retrofit/automobile/step-support.jpg", alt: "After-sales support" },
  // kit components
  "auto.kit.cylinder": { src: "/images/retrofit/automobile/kit-cylinder.jpg", alt: "CNG cylinder" },
  "auto.kit.fill": { src: "/images/retrofit/automobile/kit-fill.jpg", alt: "CNG fill receptacle" },
  "auto.kit.lines": { src: "/images/retrofit/automobile/kit-lines.jpg", alt: "High-pressure gas lines" },
  "auto.kit.regulator": { src: "/images/retrofit/automobile/kit-regulator.jpg", alt: "Pressure regulator" },
  "auto.kit.injectors": { src: "/images/retrofit/automobile/kit-injectors.jpg", alt: "Gas injectors / rail" },
  "auto.kit.ecu": { src: "/images/retrofit/automobile/kit-ecu.jpg", alt: "Gas ECU" },
  "auto.kit.solenoid": { src: "/images/retrofit/automobile/kit-solenoid.jpg", alt: "Solenoid valves" },
  "auto.kit.sensor": { src: "/images/retrofit/automobile/kit-sensor.jpg", alt: "Gas leak sensor" },

  /* ───────────────────── LOCOMOTIVE PAGE (/retrofitting/locomotive) ───────────────────── */
  // drop files in /public/images/retrofit/locomotive/
  "loco.hero": { src: "/images/retrofit/locomotive/hero.jpg", alt: "Locomotive fitted with a dual-fuel diesel + LNG kit" },
  "loco.why": { src: "/images/retrofit/locomotive/why.jpg", alt: "Dual-fuel locomotive on a long-haul route" },
  "loco.diagram": { src: "/images/retrofit/locomotive/diagram.jpg", alt: "Diagram of a locomotive dual-fuel gas path" },
  "loco.storage": { src: "/images/retrofit/locomotive/storage.jpg", alt: "LNG tank and CNG cascade mounted on a locomotive" },
  "loco.safety": { src: "/images/retrofit/locomotive/safety.jpg", alt: "Gas detection and fire suppression system in a locomotive engine room" },
  "loco.approvals": { src: "/images/retrofit/locomotive/approvals.jpg", alt: "Railway inspection and certification of a dual-fuel locomotive" },
  "loco.process": { src: "/images/retrofit/locomotive/process.jpg", alt: "Pilot locomotive being converted and tested" },
  "loco.case": { src: "/images/retrofit/locomotive/case.jpg", alt: "Dual-fuel locomotive during a pilot trial" },
  "loco.kit": { src: "/images/retrofit/locomotive/kit.jpg", alt: "Dual-fuel locomotive kit components laid out" },
  // pilot-to-fleet steps
  "loco.step.feasibility": { src: "/images/retrofit/locomotive/step-feasibility.jpg", alt: "Feasibility assessment" },
  "loco.step.pilot": { src: "/images/retrofit/locomotive/step-pilot.jpg", alt: "Pilot locomotive conversion" },
  "loco.step.trials": { src: "/images/retrofit/locomotive/step-trials.jpg", alt: "Real-route trials and measurement" },
  "loco.step.approval": { src: "/images/retrofit/locomotive/step-approval.jpg", alt: "Certification for revenue service" },
  "loco.step.fleet": { src: "/images/retrofit/locomotive/step-fleet.jpg", alt: "Fleet rollout" },
  // kit components
  "loco.kit.tank": { src: "/images/retrofit/locomotive/kit-tank.jpg", alt: "LNG tank / CNG cascade" },
  "loco.kit.vaporiser": { src: "/images/retrofit/locomotive/kit-vaporiser.jpg", alt: "LNG vaporiser" },
  "loco.kit.regulator": { src: "/images/retrofit/locomotive/kit-regulator.jpg", alt: "Gas regulator" },
  "loco.kit.injection": { src: "/images/retrofit/locomotive/kit-injection.jpg", alt: "Gas injection rail" },
  "loco.kit.controller": { src: "/images/retrofit/locomotive/kit-controller.jpg", alt: "Dual-fuel controller" },
  "loco.kit.detector": { src: "/images/retrofit/locomotive/kit-detector.jpg", alt: "Gas detectors" },
  "loco.kit.shutoff": { src: "/images/retrofit/locomotive/kit-shutoff.jpg", alt: "Emergency shut-off valves" },
  "loco.kit.fire": { src: "/images/retrofit/locomotive/kit-fire.jpg", alt: "Fire detection and suppression" },

  /* ───────────────────── TECHNOLOGY PAGE (/technology) ───────────────────── */
  // drop files in /public/images/technology/
  "tech.overview": { src: "/images/technology/overview.jpg", alt: "ECU control module on a CNG/LNG retrofit engine" },
  "tech.mpfi": { src: "/images/technology/mpfi.jpg", alt: "Multi-point fuel injection rail with one injector per cylinder" },
  "tech.protection": { src: "/images/technology/protection.jpg", alt: "ECU monitoring engine temperature and speed" },
  "tech.obd": { src: "/images/technology/obd.jpg", alt: "OBD-II diagnostic dashboard on a fleet manager's screen" },
  "tech.diagram": { src: "/images/technology/diagram.jpg", alt: "Diagram of the ECU control loop: sensors, ECU, actuators" },

  /* ───────────────────── COMPLIANCE PAGE (/compliance) ───────────────────── */
  // drop files in /public/images/compliance/
  "compliance.why": { src: "/images/compliance/why.jpg", alt: "Compliance and validation — third-party certification" },
  "compliance.icat": { src: "/images/compliance/icat.jpg", alt: "ICAT certification across 200+ vehicle models" },
  "compliance.locomotive": { src: "/images/compliance/locomotive.jpg", alt: "High-horsepower locomotive conversion for Indian Railways" },
  "compliance.oem": { src: "/images/compliance/oem.jpg", alt: "OEM engineering collaboration" },
  "compliance.standards": { src: "/images/compliance/standards.jpg", alt: "Compliance documentation and certification file" },

  /* ───────────────────── OPEN GRAPH / SHARE IMAGES (1200×630) ───────────────────── */
  // drop files in /public/images/og/
  "og.default": { src: "/images/og/og.jpg", alt: "Shigan TechSolutions — Cleaner fuel. Safer energy." },
  "og.home": { src: "/images/og/og-home.jpg", alt: "Shigan TechSolutions — Cleaner fuel. Safer energy." },
  "og.retrofit": { src: "/images/og/og-retrofit.jpg", alt: "Retrofitting — Shigan TechSolutions" },
  "og.retrofit-solutions": { src: "/images/og/og-retrofit-solutions.jpg", alt: "CNG/LNG Retrofit & Dual Fuel Solutions" },
  "og.fire-safety": { src: "/images/og/og-fire-safety.jpg", alt: "Fire Detection & Suppression" },
  "og.fire-detection": { src: "/images/og/og-fire-detection.jpg", alt: "Fire protection for high-risk assets" },
  "og.calculator": { src: "/images/og/og-calculator.jpg", alt: "Savings Calculator" },
  "og.about": { src: "/images/og/og-about.jpg", alt: "About Shigan TechSolutions" },
  "og.contact": { src: "/images/og/og-contact.jpg", alt: "Contact Shigan TechSolutions" },
  "og.technology": { src: "/images/og/og-technology.jpg", alt: "MPFI & OBD-II Technology — Shigan TechSolutions" },
  "og.compliance": { src: "/images/og/og-compliance.jpg", alt: "Compliance & Certifications — Shigan TechSolutions" },
  "og.locomotive": { src: "/images/og/og-locomotive.jpg", alt: "Dual-Fuel Locomotive Retrofitting — Shigan TechSolutions" },


  // benifits
  "benefit.opex": { src: "/images/benefits/opex.jpg", alt: "Fleet manager reviewing lower operational costs" },
"benefit.esg": { src: "/images/benefits/esg.jpg", alt: "Reduced carbon footprint and ESG targets" },
"benefit.reliability": { src: "/images/benefits/reliability.jpg", alt: "Genuine engine parts and asset longevity" },
} as const satisfies Record<string, ImageAsset>;

export type ImageKey = keyof typeof IMAGES;