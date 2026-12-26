export type ProductCategory =
  | "Welding Machines"
  | "Angle Grinders"
  | "Air Compressors";

export interface ProductSpecItem {
  label: string;
  value: string;
  isPlaceholder?: boolean;
}

export interface Product {
  slug: string;
  name: string;
  model: string;
  category: ProductCategory;
  categorySlug: string;
  /** Exact filename inside public/products/ — do NOT rename. */
  imageFilename: string;
  imageAlt: string;
  shortDescription: string;
  fullDescription: string;
  featured: boolean;
  specifications: ProductSpecItem[];
  features: string[];
  applications: string[];
  technologyNote?: string;
}

export const PRODUCT_CATEGORIES: {
  name: ProductCategory;
  slug: string;
  description: string;
  imageFilename: string;
  imageAlt: string;
}[] = [
  {
    name: "Welding Machines",
    slug: "welding-machines",
    description:
      "Digital ARC, MMA, and IGBT Inverter LCD welding machines engineered for fabrication workshops, contractors, and industrial metal-joining applications.",
    imageFilename: "WhatsApp Image 2026-12-24 at 13.55.16 (2).jpeg",
    imageAlt: "BOSSWELD MMA-315i welding machine category",
  },
  {
    name: "Angle Grinders",
    slug: "angle-grinders",
    description:
      "Heavy-duty BOSSWELD angle grinders built for cutting, grinding, surface preparation, weld cleanup, and polishing.",
    imageFilename: "WhatsApp Image 2026-12-24 at 13.55.16.jpeg",
    imageAlt: "BOSSWELD BW-801 angle grinder category",
  },
  {
    name: "Air Compressors",
    slug: "air-compressors",
    description:
      "50 L 3HP workshop air compressor engineered for dependable compressed-air delivery across garages, fabrication bays, and industrial applications.",
    imageFilename: "WhatsApp Image 2026-12-24 at 13.55.16 (1).jpeg",
    imageAlt: "BOSSWELD BW-2550 air compressor category",
  },
];

export const getProductImageSrc = (filename: string): string =>
  `/products/${encodeURIComponent(filename)}`;

export const PRODUCTS: Product[] = [
  {
    slug: "bw-g15",
    name: "BW-G15 Angle Grinder",
    model: "BW-G15",
    category: "Angle Grinders",
    categorySlug: "angle-grinders",
    imageFilename: "WhatsApp Image 2026-12-24 at 13.55.15.jpeg",
    imageAlt: "BOSSWELD BW-G15 1200W 125mm Angle Grinder",
    shortDescription:
      "Heavy-duty 1200W, 125mm angle grinder running at 9000 RPM (220V~) for cutting, grinding, and polishing.",
    fullDescription:
      "The BOSSWELD BW-G15 Angle Grinder delivers 1200W of power with a 125mm disc capacity and 9000 RPM no-load speed on standard 220V~ power. Designed for heavy-duty metalworking, fabrication cutting, weld grinding, and polishing tasks.",
    featured: true,
    specifications: [
      { label: "Rated Input Power", value: "1200W" },
      { label: "No-Load Speed", value: "9000 RPM" },
      { label: "Rated Voltage", value: "220V~" },
      { label: "Disc Diameter", value: "125 mm" },
      { label: "Primary Uses", value: "Cutting, Grinding, Polishing" },
    ],
    features: [
      "1200W heavy-duty motor for demanding workshop tasks",
      "9000 RPM operating speed with 125 mm disc compatibility",
      "Rear-handle grip design with detachable side handle",
      "Protective metal disc guard for safer operation",
    ],
    applications: [
      "Metal cutting and fabrication sizing",
      "Weld bead grinding and surface smoothing",
      "Workshop polishing and finishing",
      "Industrial maintenance and repair jobs",
    ],
  },
  {
    slug: "bw-801",
    name: "BW-801 Angle Grinder",
    model: "BW-801",
    category: "Angle Grinders",
    categorySlug: "angle-grinders",
    imageFilename: "WhatsApp Image 2026-12-24 at 13.55.16.jpeg",
    imageAlt: "BOSSWELD BW-801 850W 100mm Angle Grinder",
    shortDescription:
      "Compact 850W, 100mm (4-inch) angle grinder delivering 11000 RPM (220V~) for everyday cutting, grinding, and polishing.",
    fullDescription:
      "The BOSSWELD BW-801 is a versatile 850W compact angle grinder engineered with a 100mm disc size and high 11000 RPM speed on 220V~ supply. Built for precise fabrication finishing, edge preparation, and daily workshop use.",
    featured: false,
    specifications: [
      { label: "Rated Input Power", value: "850W" },
      { label: "No-Load Speed", value: "11000 RPM" },
      { label: "Rated Voltage", value: "220V~" },
      { label: "Disc Diameter", value: "100 mm" },
      { label: "Primary Uses", value: "Cutting, Grinding, Polishing" },
    ],
    features: [
      "850W heavy-duty motor tuned for everyday fabrication",
      "High 11000 RPM speed for clean, fast grinding",
      "Compact slim-grip body with detachable side handle",
      "Durable aluminum gear head housing and metal guard",
    ],
    applications: [
      "General workshop cutting and grinding (with suitable 100mm discs)",
      "Fabrication finishing, deburring, and edge prep",
      "Surface polishing and rust removal",
      "On-site contractor maintenance work",
    ],
  },
  {
    slug: "bw-2550",
    name: "BW-2550 Air Compressor",
    model: "BW-2550",
    category: "Air Compressors",
    categorySlug: "air-compressors",
    imageFilename: "WhatsApp Image 2026-12-24 at 13.55.16 (1).jpeg",
    imageAlt: "BOSSWELD BW-2550 50L 3HP Air Compressor",
    shortDescription:
      "Heavy-duty 50 L tank, 3HP (2.2 kW) air compressor delivering 178 L/min at 0.8 MPa with silent, energy-saving operation.",
    fullDescription:
      "The BOSSWELD BW-2550 combines a 50-litre horizontal steel tank with a powerful 3HP (2.2 kW) motor producing 178 L/min air displacement and 0.8 MPa working pressure at 2300 r/min. Equipped with twin transport wheels, front pull handle, and pressure regulator assembly.",
    featured: true,
    specifications: [
      { label: "Tank Capacity", value: "50 L" },
      { label: "Rated Input Power", value: "3HP (2.2 kW)" },
      { label: "Air Displacement", value: "178 L/MIN" },
      { label: "Pressure", value: "0.8 MPa" },
      { label: "No-Load Speed", value: "2300 r/min" },
    ],
    features: [
      "50 L heavy-duty tank with wheel-mounted portability",
      "Powerful 3HP (2.2 kW) motor with 178 L/min output",
      "Silent operation and energy-saving design",
      "Integrated pressure switch, safety valve, and output regulator",
    ],
    applications: [
      "Workshop pneumatic tools and air-assisted maintenance",
      "Spray painting and surface coating bays",
      "General cleaning, blow-off, and inflation",
      "Fabrication shops, garages, and service centers",
    ],
  },
  {
    slug: "mma-315i",
    name: "MMA-315i Welding Machine",
    model: "MMA-315i",
    category: "Welding Machines",
    categorySlug: "welding-machines",
    imageFilename: "WhatsApp Image 2026-12-24 at 13.55.16 (2).jpeg",
    imageAlt: "BOSSWELD MMA-315i Digital Arc Welding Machine",
    shortDescription:
      "315A Digital Arc welding machine (20–315A, 220V) with wide 120V–380V input range, inbuilt cooling, and 5.5 kg portable build.",
    fullDescription:
      "The BOSSWELD MMA-315i is a compact 5.5 kg digital arc welding machine offering 20–315A output current on 220V input. Engineered for wide voltage operation (120V–380V) with stabilizer-free performance, energy-saving efficiency, and inbuilt fan cooling.",
    featured: true,
    specifications: [
      { label: "Rated Amps", value: "315A" },
      { label: "Output Current", value: "20–315A" },
      { label: "Input Voltage", value: "220V" },
      { label: "Wide Voltage Range", value: "120V – 380V" },
      { label: "Electrode Diameter", value: "2.5 – 3.15 mm" },
      { label: "Weight", value: "5.5 kg" },
    ],
    features: [
      "Digital display with rotary amperage adjustment knob",
      "Wide voltage range from 120V – 380V (stabilizer-free operation)",
      "Energy efficient — up to 40% less energy consumption",
      "Inbuilt cooling system for uninterrupted operation even on uneven power",
      "Supplied with electrode holder and earth clamp leads (as pictured)",
    ],
    applications: [
      "Manual metal arc (MMA) steel fabrication",
      "Workshop structural joining and repair",
      "On-site contractor welding on variable power lines",
      "Industrial maintenance teams",
    ],
  },
  {
    slug: "arc-355t",
    name: "ARC-355T Welding Machine",
    model: "ARC-355T",
    category: "Welding Machines",
    categorySlug: "welding-machines",
    imageFilename: "WhatsApp Image 2026-12-24 at 13.55.17 (1).jpeg",
    imageAlt: "BOSSWELD ARC-355T Inverter LCD Welding Machine",
    shortDescription:
      "355A IGBT Inverter LCD welding machine (20–355A, 220/440V) with smart digital display, stabilizer-free operation, and 10.5 kg build.",
    fullDescription:
      "The BOSSWELD ARC-355T is a heavy-duty IGBT Inverter LCD welding machine delivering 20–355A output with dual 220/440V compatibility. Features a smart digital LCD display, wide 120V–380V working range, inbuilt cooling fan, and stabilizer-free reliability.",
    featured: true,
    specifications: [
      { label: "Rated Amps", value: "355A" },
      { label: "Output Current", value: "20–355A" },
      { label: "Input Voltage", value: "220 / 440V" },
      { label: "Wide Voltage Range", value: "120V – 380V" },
      { label: "Electrode Diameter", value: "2.5 – 3.15 mm" },
      { label: "Weight", value: "10.5 kg" },
    ],
    features: [
      "IGBT Inverter technology with smart digital display & intelligent LCD",
      "Wide voltage range from 120V – 380V with stabilizer-free operation",
      "Energy efficient — up to 40% less energy consumption",
      "Inbuilt cooling system for steady output on uneven power supply",
      "Supplied with welding cable holder and earth clamp assembly (as pictured)",
    ],
    applications: [
      "Heavy metal fabrication workshops",
      "Structural steel and contractor assembly work",
      "Single-phase and industrial 440V site environments",
      "Maintenance and heavy repair operations",
    ],
  },
  {
    slug: "arc-265t",
    name: "ARC-265T Welding Machine",
    model: "ARC-265T",
    category: "Welding Machines",
    categorySlug: "welding-machines",
    imageFilename: "WhatsApp Image 2026-12-24 at 13.55.17 (2).jpeg",
    imageAlt: "BOSSWELD ARC-265T Inverter LCD Welding Machine",
    shortDescription:
      "265A IGBT Inverter LCD welding machine (20–265A, 220/440V) with intelligent digital display and lightweight 6.5 kg design.",
    fullDescription:
      "The BOSSWELD ARC-265T pairs IGBT inverter efficiency with a smart LCD control panel delivering 20–265A across 220/440V input environments. At 6.5 kg, it balances portability with wide-voltage durability for field and workshop welders.",
    featured: false,
    specifications: [
      { label: "Rated Amps", value: "265A" },
      { label: "Output Current", value: "20–265A" },
      { label: "Input Voltage", value: "220 / 440V" },
      { label: "Wide Voltage Range", value: "120V – 380V" },
      { label: "Electrode Diameter", value: "2.5 – 3.15 mm" },
      { label: "Weight", value: "6.5 kg" },
    ],
    features: [
      "Smart digital display and intelligent LCD inverter interface",
      "Wide voltage range from 120V – 380V (stabilizer-free operation)",
      "Energy efficient — up to 40% less energy consumption",
      "Inbuilt cooling system for uninterrupted performance on uneven power",
      "Portable 6.5 kg housing with top carry handle",
    ],
    applications: [
      "Workshop fabrication and metal joining",
      "On-site welding and contractor installations",
      "General steel repair and maintenance jobs",
      "Dealer and hardware showroom stocking",
    ],
  },
  {
    slug: "mma-250i",
    name: "MMA-250i Welding Machine",
    model: "MMA-250i",
    category: "Welding Machines",
    categorySlug: "welding-machines",
    imageFilename: "WhatsApp Image 2026-12-24 at 13.55.17.jpeg",
    imageAlt: "BOSSWELD MMA-250i Digital Arc Welding Machine",
    shortDescription:
      "250A Digital Arc welding machine (20–250A, 220V) with wide 120V–380V range, inbuilt cooling, and portable 5.5 kg body.",
    fullDescription:
      "The BOSSWELD MMA-250i is a portable 5.5 kg digital arc welding machine offering 20–250A current range on 220V power. Designed to handle fluctuating power supplies (120V–380V) with stabilizer-free performance and energy-saving efficiency.",
    featured: true,
    specifications: [
      { label: "Rated Amps", value: "250A" },
      { label: "Output Current", value: "20–250A" },
      { label: "Input Voltage", value: "220V" },
      { label: "Wide Voltage Range", value: "120V – 380V" },
      { label: "Electrode Diameter", value: "2.5 – 3.15 mm" },
      { label: "Weight", value: "5.5 kg" },
    ],
    features: [
      "Digital amperage meter with simple front dial control",
      "Wide voltage range from 120V – 380V (stabilizer-free operation)",
      "Energy efficient — up to 40% less energy consumption",
      "Inbuilt cooling system for steady duty on uneven power supply",
      "Compact 5.5 kg body with electrode holder and earth clamp leads",
    ],
    applications: [
      "Manual metal arc (MMA) welding",
      "Small-to-medium fabrication workshops",
      "Gate, grill, and structural maintenance",
      "Installation contractors needing portable power",
    ],
  },
  {
    slug: "bw-265t",
    name: "BW-265T Welding Machine",
    model: "BW-265T",
    category: "Welding Machines",
    categorySlug: "welding-machines",
    imageFilename: "WhatsApp Image 2026-12-24 at 13.55.18 (2).jpeg",
    imageAlt: "BOSSWELD BW-265T Multi-Voltage Welding Machine",
    shortDescription:
      "Compact multi-voltage (AC 120V–560V / 220V–415V) welding machine with digital current meter and rugged vented cabinet.",
    fullDescription:
      "The BOSSWELD BW-265T features multi-voltage capability (AC 120V–560V, 220V/415V indicators) with a front digital current meter, heavy louver cooling vents, and a compact boxed footprint (29.5 × 21 × 26 cm). Contact us for full amperage and weight datasheet confirmation.",
    featured: false,
    specifications: [
      { label: "Model", value: "BW-265T" },
      { label: "Input Voltage", value: "Multi Voltage AC 120V–560V (220V / 415V)" },
      { label: "Display", value: "Digital Current Meter" },
      { label: "Package Size", value: "29.5 × 21 × 26 cm" },
      { label: "Output Current / Weight", value: "[Confirm via direct enquiry]", isPlaceholder: true },
    ],
    features: [
      "Multi-voltage AC 120V–560V input architecture",
      "Front-panel digital current meter and rotary control dial",
      "Rugged black-and-yellow enclosure with top carry handle",
      "Protective louvered front vents and heavy cable terminals",
    ],
    applications: [
      "General steel fabrication workshops",
      "On-site repair across variable 220V/415V supply lines",
      "Workshop production and maintenance",
      "Trade and dealer counter stocking",
    ],
  },
  {
    slug: "arc-315t",
    name: "ARC-315T Welding Machine",
    model: "ARC-315T",
    category: "Welding Machines",
    categorySlug: "welding-machines",
    imageFilename: "WhatsApp Image 2026-12-24 at 13.55.18.jpeg",
    imageAlt: "BOSSWELD ARC-315T Inverter LCD Welding Machine",
    shortDescription:
      "315A IGBT Inverter LCD welding machine (20–315A, 220/440V) with intelligent digital display and 6.5 kg portable chassis.",
    fullDescription:
      "The BOSSWELD ARC-315T combines a 20–315A IGBT inverter output with smart LCD display and dual 220/440V compatibility. Built at 6.5 kg with wide 120V–380V operation, stabilizer-free performance, and inbuilt cooling for reliable workshop welding.",
    featured: true,
    specifications: [
      { label: "Rated Amps", value: "315A" },
      { label: "Output Current", value: "20–315A" },
      { label: "Input Voltage", value: "220 / 440V" },
      { label: "Wide Voltage Range", value: "120V – 380V" },
      { label: "Electrode Diameter", value: "2.5 – 3.15 mm" },
      { label: "Weight", value: "6.5 kg" },
    ],
    features: [
      "IGBT Inverter technology with smart digital display & intelligent LCD",
      "Wide voltage range from 120V – 380V with stabilizer-free operation",
      "Energy efficient — up to 40% less energy consumption",
      "Inbuilt cooling system for steady output on uneven power supply",
      "Includes electrode holder and earth clamp leads (as pictured)",
    ],
    applications: [
      "Fabrication shops and metalworking units",
      "Industrial maintenance departments",
      "Contractor and structural site welding",
      "Dealer and bulk trade supply",
    ],
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  const sameCategory = PRODUCTS.filter(
    (p) => p.category === product.category && p.slug !== product.slug
  );
  const others = PRODUCTS.filter(
    (p) => p.category !== product.category && p.slug !== product.slug
  );
  return [...sameCategory, ...others].slice(0, limit);
}

export const PLACEHOLDER_TESTIMONIALS = [
  {
    quote:
      "[Placeholder — Replace with a verified customer review sharing real feedback about BOSSWELD equipment and enquiry support.]",
    author: "[Customer Name]",
    role: "[Workshop / Company Name, City]",
  },
  {
    quote:
      "[Placeholder — Replace with a verified dealer or distributor testimonial once genuine partner feedback is collected.]",
    author: "[Dealer / Partner Name]",
    role: "[Distributor / City]",
  },
  {
    quote:
      "[Placeholder — Replace with a verified contractor or industrial buyer review highlighting their experience with BOSSWELD products.]",
    author: "[Buyer Name]",
    role: "[Fabrication Unit / City]",
  },
];
