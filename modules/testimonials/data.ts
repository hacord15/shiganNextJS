export type Testimonial = {
  quote: string;
  initials: string;
  name: string;
  role: string;
  company: string;
  companyColor?: string;
};

export type LogoItem = {
  name: string;
  src: string;
};

export type TestimonialsContent = {
  title: string;
  sub: string;
  items: Testimonial[];
  trustedLabel: string;
  logos: LogoItem[];
};

export async function getTestimonialsContent(): Promise<TestimonialsContent> {
  return {
    title: "What Our Clients Say",
    sub: "Trusted by fleet operators and facility leaders across industries.",
    items: [
      {
        quote:
          "Shigan's CNG retrofitting helped us cut fuel costs by ~30% and significantly reduce emissions across our truck fleet. The team is professional and ensured a smooth, compliant deployment.",
        initials: "RM",
        name: "Rahul Mehta",
        role: "Fleet Head",
        company: "TCI",
      },
      {
        quote:
          "The fire protection system for our BESS facility was delivered on time and meets all regulatory norms. Their engineering depth and attention to safety give us real confidence in our operations.",
        initials: "PS",
        name: "Priya Sharma",
        role: "Operations Manager",
        company: "ReNew",
        companyColor: "#2c9b49",
      },
      {
        quote:
          "Reliable, compliant and effective — Shigan implemented a clean-agent suppression system for our data centre with minimal downtime. A highly capable and responsive team.",
        initials: "AV",
        name: "Amit Verma",
        role: "IT Infrastructure Head",
        company: "HCLTech",
      },
    ],
    trustedLabel: "Trusted by leading organizations",
    logos: [
      { name: "Ashok Leyland", src: "/images/customer-logos/ASHOK.png" },
      { name: "Avtec", src: "/images/customer-logos/avtec.png" },
      { name: "Briggs", src: "/images/customer-logos/briggs.png" },
      { name: "Cummins", src: "/images/customer-logos/cummins.png" },
      { name: "Delhi Transport", src: "/images/customer-logos/delhiTransport.png" },
      { name: "Eicher", src: "/images/customer-logos/EICHER.png" },
      { name: "Escorts", src: "/images/customer-logos/escorts.png" },
      { name: "Greaves", src: "/images/customer-logos/greaves.png" },
      { name: "GSRTC", src: "/images/customer-logos/gsrtc.png" },
      { name: "Hino", src: "/images/customer-logos/HINO.png" },
      { name: "Honda", src: "/images/customer-logos/honda.png" },
      { name: "Indian Railway", src: "/images/customer-logos/indianRailway.png" },
      { name: "Mahindra", src: "/images/customer-logos/Mahindra.png" },
      { name: "Municipal Corporation", src: "/images/customer-logos/muncipalCarporation.png" },
      { name: "Tata", src: "/images/customer-logos/TATA.png" },
      { name: "VE", src: "/images/customer-logos/VE.png" },
      { name: "Volvo", src: "/images/customer-logos/VOLVO.png" },
    ],
  };
}