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
  "auto.hero": { src: "/images/retrofit/automobile/hero.jpg", alt: "Car with an approved mono-fuel CNG conversion kit fitted" },
  "auto.overview": { src: "/images/retrofit/automobile/overview.jpg", alt: "Mono-fuel CNG conversion components inside a vehicle" },
  "auto.diagram": { src: "/images/retrofit/automobile/diagram.jpg", alt: "Diagram of a mono-fuel CNG gas path from cylinder to engine" },
  "auto.safety": { src: "/images/retrofit/automobile/safety.jpg", alt: "Leak test and safety inspection of a CNG cylinder and lines" },
  "auto.vehicles": { src: "/images/retrofit/automobile/vehicles.jpg", alt: "Range of supported cars, taxis, LCVs and 3-wheelers" },
  "auto.kit": { src: "/images/retrofit/automobile/kit.jpg", alt: "CNG conversion kit components laid out" },
  "auto.suit.car": { src: "/images/retrofit/automobile/car.jpg", alt: "Car running on CNG" },
  "auto.suit.taxi": { src: "/images/retrofit/automobile/taxi.jpg", alt: "Taxi cab running on CNG" },
  "auto.suit.lcv": { src: "/images/retrofit/automobile/lcv.jpg", alt: "Light commercial vehicle" },
  "auto.suit.threeWheeler": { src: "/images/retrofit/automobile/three-wheeler.jpg", alt: "CNG auto-rickshaw / cargo 3-wheeler" },
  "auto.step.check": { src: "/images/retrofit/automobile/step-check.jpg", alt: "Vehicle compatibility check" },
  "auto.step.fitment": { src: "/images/retrofit/automobile/step-fitment.jpg", alt: "CNG kit installation" },
  "auto.step.testing": { src: "/images/retrofit/automobile/step-testing.jpg", alt: "Tuning and road testing" },
  "auto.step.rto": { src: "/images/retrofit/automobile/step-rto.jpg", alt: "RTO approval paperwork" },
  "auto.step.support": { src: "/images/retrofit/automobile/step-support.jpg", alt: "After-sales support" },
  "auto.kit.cylinder": { src: "/images/retrofit/automobile/kit-cylinder.jpg", alt: "CNG cylinder" },
  "auto.kit.fill": { src: "/images/retrofit/automobile/kit-fill.jpg", alt: "CNG fill receptacle" },
  "auto.kit.lines": { src: "/images/retrofit/automobile/kit-lines.jpg", alt: "High-pressure gas lines" },
  "auto.kit.regulator": { src: "/images/retrofit/automobile/kit-regulator.jpg", alt: "Pressure regulator" },
  "auto.kit.injectors": { src: "/images/retrofit/automobile/kit-injectors.jpg", alt: "Gas injectors / rail" },
  "auto.kit.ecu": { src: "/images/retrofit/automobile/kit-ecu.jpg", alt: "Gas ECU" },
  "auto.kit.solenoid": { src: "/images/retrofit/automobile/kit-solenoid.jpg", alt: "Solenoid valves" },
  "auto.kit.sensor": { src: "/images/retrofit/automobile/kit-sensor.jpg", alt: "Gas leak sensor" },

  /* ───────────────────── LOCOMOTIVE PAGE (/retrofitting/locomotive) ───────────────────── */
  "loco.hero": { src: "/images/retrofit/locomotive/hero.jpg", alt: "Locomotive fitted with a dual-fuel diesel + LNG kit" },
  "loco.why": { src: "/images/retrofit/locomotive/why.jpg", alt: "Dual-fuel locomotive on a long-haul route" },
  "loco.diagram": { src: "/images/retrofit/locomotive/diagram.jpg", alt: "Diagram of a locomotive dual-fuel gas path" },
  "loco.storage": { src: "/images/retrofit/locomotive/storage.jpg", alt: "LNG tank and CNG cascade mounted on a locomotive" },
  "loco.safety": { src: "/images/retrofit/locomotive/safety.jpg", alt: "Gas detection and fire suppression system in a locomotive engine room" },
  "loco.approvals": { src: "/images/retrofit/locomotive/approvals.jpg", alt: "Railway inspection and certification of a dual-fuel locomotive" },
  "loco.process": { src: "/images/retrofit/locomotive/process.jpg", alt: "Pilot locomotive being converted and tested" },
  "loco.case": { src: "/images/retrofit/locomotive/case.jpg", alt: "Dual-fuel locomotive during a pilot trial" },
  "loco.kit": { src: "/images/retrofit/locomotive/kit.jpg", alt: "Dual-fuel locomotive kit components laid out" },
  "loco.step.feasibility": { src: "/images/retrofit/locomotive/step-feasibility.jpg", alt: "Feasibility assessment" },
  "loco.step.pilot": { src: "/images/retrofit/locomotive/step-pilot.jpg", alt: "Pilot locomotive conversion" },
  "loco.step.trials": { src: "/images/retrofit/locomotive/step-trials.jpg", alt: "Real-route trials and measurement" },
  "loco.step.approval": { src: "/images/retrofit/locomotive/step-approval.jpg", alt: "Certification for revenue service" },
  "loco.step.fleet": { src: "/images/retrofit/locomotive/step-fleet.jpg", alt: "Fleet rollout" },
  "loco.kit.tank": { src: "/images/retrofit/locomotive/kit-tank.jpg", alt: "LNG tank / CNG cascade" },
  "loco.kit.vaporiser": { src: "/images/retrofit/locomotive/kit-vaporiser.jpg", alt: "LNG vaporiser" },
  "loco.kit.regulator": { src: "/images/retrofit/locomotive/kit-regulator.jpg", alt: "Gas regulator" },
  "loco.kit.injection": { src: "/images/retrofit/locomotive/kit-injection.jpg", alt: "Gas injection rail" },
  "loco.kit.controller": { src: "/images/retrofit/locomotive/kit-controller.jpg", alt: "Dual-fuel controller" },
  "loco.kit.detector": { src: "/images/retrofit/locomotive/kit-detector.jpg", alt: "Gas detectors" },
  "loco.kit.shutoff": { src: "/images/retrofit/locomotive/kit-shutoff.jpg", alt: "Emergency shut-off valves" },
  "loco.kit.fire": { src: "/images/retrofit/locomotive/kit-fire.jpg", alt: "Fire detection and suppression" },

  /* ───────────────────── TECHNOLOGY PAGE (/technology) ───────────────────── */
  "tech.overview": { src: "/images/technology/overview.jpg", alt: "ECU control module on a CNG/LNG retrofit engine" },
  "tech.mpfi": { src: "/images/technology/mpfi.jpg", alt: "Multi-point fuel injection rail with one injector per cylinder" },
  "tech.protection": { src: "/images/technology/protection.jpg", alt: "ECU monitoring engine temperature and speed" },
  "tech.obd": { src: "/images/technology/obd.jpg", alt: "OBD-II diagnostic dashboard on a fleet manager's screen" },
  "tech.diagram": { src: "/images/technology/diagram.jpg", alt: "Diagram of the ECU control loop: sensors, ECU, actuators" },

  /* ───────────────────── COMPLIANCE PAGE (/compliance) ───────────────────── */
  "compliance.why": { src: "/images/compliance/why.jpg", alt: "Compliance and validation — third-party certification" },
  "compliance.icat": { src: "/images/compliance/icat.jpg", alt: "ICAT certification across 200+ vehicle models" },
  "compliance.locomotive": { src: "/images/compliance/locomotive.jpg", alt: "High-horsepower locomotive conversion for Indian Railways" },
  "compliance.oem": { src: "/images/compliance/oem.jpg", alt: "OEM engineering collaboration" },
  "compliance.standards": { src: "/images/compliance/standards.jpg", alt: "Compliance documentation and certification file" },

  /* ───────────────────── MARINE PAGE (/retrofit-solutions/marine) ───────────────────── */
  "marine.overview": { src: "/images/retrofit/marine/overview.jpg", alt: "Marine vessel retrofitted for LNG operation" },
  "marine.vessels": { src: "/images/retrofit/marine/vessels.jpg", alt: "Commercial and inland vessels suitable for retrofit" },
  "marine.storage": { src: "/images/retrofit/marine/storage.jpg", alt: "On-deck LNG tank and bunkering setup" },
  "marine.safety": { src: "/images/retrofit/marine/safety.jpg", alt: "Gas detection, ventilation and emergency shutdown on a vessel" },
  "marine.projects": { src: "/images/retrofit/marine/projects.jpg", alt: "Marine retrofit project examples" },
  "marine.kit": { src: "/images/retrofit/marine/kit.jpg", alt: "Marine LNG/CNG retrofit kit components" },
  "marine.step.feasibility": { src: "/images/retrofit/marine/step-feasibility.jpg", alt: "Vessel feasibility assessment" },
  "marine.step.engineering": { src: "/images/retrofit/marine/step-engineering.jpg", alt: "Class-aligned marine system engineering" },
  "marine.step.installation": { src: "/images/retrofit/marine/step-installation.jpg", alt: "On-vessel system installation" },
  "marine.step.inspection": { src: "/images/retrofit/marine/step-inspection.jpg", alt: "Class inspection and leak testing" },
  "marine.step.seatrial": { src: "/images/retrofit/marine/step-seatrial.jpg", alt: "Sea trial confirming dual-fuel operation" },
  "marine.kit.tank": { src: "/images/retrofit/marine/kit-tank.jpg", alt: "Vacuum-insulated LNG tank" },
  "marine.kit.vaporiser": { src: "/images/retrofit/marine/kit-vaporiser.jpg", alt: "LNG vaporiser" },
  "marine.kit.gvu": { src: "/images/retrofit/marine/kit-gvu.jpg", alt: "Gas valve unit" },
  "marine.kit.injectors": { src: "/images/retrofit/marine/kit-injectors.jpg", alt: "Gas injectors" },
  "marine.kit.controller": { src: "/images/retrofit/marine/kit-controller.jpg", alt: "Dual-fuel controller" },
  "marine.kit.detectors": { src: "/images/retrofit/marine/kit-detectors.jpg", alt: "Gas detectors" },
  "marine.kit.ventilation": { src: "/images/retrofit/marine/kit-ventilation.jpg", alt: "Engine-room ventilation system" },
  "marine.kit.shutdown": { src: "/images/retrofit/marine/kit-shutdown.jpg", alt: "Emergency shut-down valves" },

  /* ───────────────────── BENEFITS PAGE ───────────────────── */
  "benefit.opex": { src: "/images/benefits/opex.jpg", alt: "Fleet manager reviewing lower operational costs" },
  "benefit.esg": { src: "/images/benefits/esg.jpg", alt: "Reduced carbon footprint and ESG targets" },
  "benefit.reliability": { src: "/images/benefits/reliability.jpg", alt: "Genuine engine parts and asset longevity" },

  /* ───────────────────── OFF-HIGHWAY PAGE (/retrofit-solutions/off-highway) ───────────────────── */
  "offhighway.pain": { src: "/images/retrofit/off-highway/pain.jpg", alt: "Heavy off-highway machine under load" },
  "offhighway.why": { src: "/images/retrofit/off-highway/why.jpg", alt: "Dual-fuel system retaining full power" },
  "offhighway.equipment": { src: "/images/retrofit/off-highway/equipment.jpg", alt: "Dumpers, excavators, loaders and cranes supported" },
  "offhighway.gas-supply": { src: "/images/retrofit/off-highway/gas-supply.jpg", alt: "On-site CNG cascade / LNG tank and vaporiser" },
  "offhighway.safety": { src: "/images/retrofit/off-highway/safety.jpg", alt: "Gas detection and engine-bay fire suppression" },
  "offhighway.kit": { src: "/images/retrofit/off-highway/kit.jpg", alt: "Off-highway dual-fuel kit components" },
  "offhighway.step.survey": { src: "/images/retrofit/off-highway/step-survey.jpg", alt: "Site survey and equipment assessment" },
  "offhighway.step.fitment": { src: "/images/retrofit/off-highway/step-fitment.jpg", alt: "Kit fitment on off-highway machine" },
  "offhighway.step.commissioning": { src: "/images/retrofit/off-highway/step-commissioning.jpg", alt: "Commissioning and load test" },
  "offhighway.step.support": { src: "/images/retrofit/off-highway/step-support.jpg", alt: "On-site support and training" },
  "offhighway.kit.storage": { src: "/images/retrofit/off-highway/kit-storage.jpg", alt: "CNG cascade / LNG tank with vaporiser" },
  "offhighway.kit.regulator": { src: "/images/retrofit/off-highway/kit-regulator.jpg", alt: "Gas regulator" },
  "offhighway.kit.injectors": { src: "/images/retrofit/off-highway/kit-injectors.jpg", alt: "Gas injection rail" },
  "offhighway.kit.ecu": { src: "/images/retrofit/off-highway/kit-ecu.jpg", alt: "Dual-fuel ECU" },
  "offhighway.kit.harness": { src: "/images/retrofit/off-highway/kit-harness.jpg", alt: "Ruggedised wiring harness" },
  "offhighway.kit.detectors": { src: "/images/retrofit/off-highway/kit-detectors.jpg", alt: "Gas detectors" },
  "offhighway.kit.fire": { src: "/images/retrofit/off-highway/kit-fire.jpg", alt: "Engine-bay fire suppression" },

  /* ───────────────────── GENSETS PAGE (/retrofit-solutions/gensets) ───────────────────── */
  "genset.fire": { src: "/images/retrofit/gensets/fire.jpg", alt: "Genset room fire detection and suppression" },
  "genset.kit": { src: "/images/retrofit/gensets/kit.jpg", alt: "Genset retrofit kit components laid out" },
  "genset.step.assess": { src: "/images/retrofit/gensets/step-assess.jpg", alt: "Genset assessment" },
  "genset.step.fitment": { src: "/images/retrofit/gensets/step-fitment.jpg", alt: "Genset kit fitment" },
  "genset.step.commissioning": { src: "/images/retrofit/gensets/step-commissioning.jpg", alt: "Genset commissioning and load test" },
  "genset.step.support": { src: "/images/retrofit/gensets/step-support.jpg", alt: "Genset operator training and support" },
  "genset.kit.storage": { src: "/images/retrofit/gensets/kit-storage.jpg", alt: "Gas cylinder / skid connection" },
  "genset.kit.gastrain": { src: "/images/retrofit/gensets/kit-gastrain.jpg", alt: "Gas train — filter, regulator, solenoid valves" },
  "genset.kit.mixer": { src: "/images/retrofit/gensets/kit-mixer.jpg", alt: "Gas mixer / injectors" },
  "genset.kit.controller": { src: "/images/retrofit/gensets/kit-controller.jpg", alt: "Dual-fuel controller" },
  "genset.kit.governor": { src: "/images/retrofit/gensets/kit-governor.jpg", alt: "Governor interface" },
  "genset.kit.detector": { src: "/images/retrofit/gensets/kit-detector.jpg", alt: "Gas detector" },

  /* ───────────────────── ABOUT PAGE (/about) ───────────────────── */
  "about.hero": { src: "/images/about/hero.jpg", alt: "Shigan Group engineering and facilities" },
  "about.oem.factory": { src: "/images/about/oem-factory.jpg", alt: "SQT component manufacturing line" },
  "about.cta": { src: "/images/about/cta-team.jpg", alt: "Shigan retrofit specialists" },

  // Group entity cards
  "about.group.tech": { src: "/images/about/group-techsolutions.jpg", alt: "Shigan TechSolutions retrofitment" },
  "about.group.sqt": { src: "/images/about/group-sqt.jpg", alt: "Shigan Quantum Technologies components for OEMs" },
  "about.group.industries": { src: "/images/about/group-industries.jpg", alt: "Shigan Industries precision manufacturer" },
  "about.group.electronics": { src: "/images/about/group-electronics.jpg", alt: "Shigan Electronics manufacturing" },

  // Company logos (overlay on group cards)
  "logo.shigan.tech": { src: "/images/logos/shigan-techsolutions.png", alt: "Shigan TechSolutions logo" },
  "logo.shigan.sqt": { src: "/images/logos/shigan-sqt.png", alt: "Shigan Quantum Technologies logo" },
  "logo.shigan.industries": { src: "/images/logos/shigan-industries.png", alt: "Shigan Industries logo" },
  "logo.shigan.electronics": { src: "/images/logos/shigan-electronics.png", alt: "Shigan Electronics logo" },

  // OEM logos customer-logos
  "logo.oem.tata": { src: "/images/logos/oem-tata.png", alt: "Tata logo" },
  "logo.oem.ashok": { src: "/images/logos/oem-ashok-leyland.png", alt: "Ashok Leyland logo" },
  "logo.oem.eicher": { src: "/images/logos/oem-eicher.png", alt: "Eicher logo" },
  "logo.oem.mahindra": { src: "/images/logos/oem-mahindra.png", alt: "Mahindra logo" },

  // Timeline milestones
  "about.timeline.2008": { src: "/images/about/timeline-2008.jpg", alt: "2008 CNG dual-fuel loco engine for Railways" },
  "about.timeline.2015": { src: "/images/about/timeline-2015.jpg", alt: "2015 Hydrogen engine & bus for M&M" },
  "about.timeline.2016": { src: "/images/about/timeline-2016.jpg", alt: "2016 LNG bus for Tata Motors" },
  "about.timeline.2022": { src: "/images/about/timeline-2022.jpg", alt: "2022 LNG dual-fuel loco engine for Railways" },

  // Network locations
  "about.network.manesar": { src: "/images/about/network-manesar.jpg", alt: "Manesar manufacturing facility" },
  "about.network.jhajjar": { src: "/images/about/network-jhajjar.jpg", alt: "Jhajjar planned electronics and EV components plant" },
  "about.network.panindia": { src: "/images/about/network-panindia.jpg", alt: "Pan-India service network" },

  

//about component images
  "about.comp.ecu":       { src: "/images/about/comp-ecu.jpg", alt: "ECU" },
"about.comp.injectors": { src: "/images/about/comp-injectors.jpg", alt: "CNG Injectors" },
"about.comp.rail":      { src: "/images/about/comp-rail.jpg", alt: "Fuel Rail Assembly" },
"about.comp.regulator": { src: "/images/about/comp-regulator.jpg", alt: "Pressure Regulators" },
"about.comp.sensors":   { src: "/images/about/comp-sensors.jpg", alt: "Sensors & Controls" },
"about.comp.filters":   { src: "/images/about/comp-filters.jpg", alt: "High & Low Pressure Filters" },

  /* ───────────────────── OPEN GRAPH / SHARE IMAGES (1200×630) ───────────────────── */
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
} as const satisfies Record<string, ImageAsset>;

export type ImageKey = keyof typeof IMAGES;