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
  /**
   * Editable technical specifications.
   * No specs are invented; replace "[To be updated]" with verified datasheet values.
   */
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
      "ARC and MMA series welding machines designed for fabrication workshops, maintenance teams, and industrial metal-joining enquiries.",
    imageFilename: "WhatsApp Image 2026-12-24 at 13.55.16 (2).jpeg",
    imageAlt: "BOSSWELD welding machines category preview",
  },
  {
    name: "Angle Grinders",
    slug: "angle-grinders",
    description:
      "Industrial angle grinders suited for surface preparation, grinding, weld cleanup, and general workshop fabrication tasks.",
    imageFilename: "WhatsApp Image 2026-12-24 at 13.55.15.jpeg",
    imageAlt: "BOSSWELD angle grinders category preview",
  },
  {
    name: "Air Compressors",
    slug: "air-compressors",
    description:
      "Workshop air compressor equipment built for compressed air delivery across garages, fabrication bays, and industrial applications.",
    imageFilename: "WhatsApp Image 2026-12-24 at 13.55.16 (1).jpeg",
    imageAlt: "BOSSWELD air compressors category preview",
  },
];

export const getProductImageSrc = (filename: string): string =>
  `/products/${encodeURIComponent(filename)}`;

const STANDARD_WELDING_SPECS: ProductSpecItem[] = [
  { label: "Input Voltage", value: "[To be updated from datasheet]", isPlaceholder: true },
  { label: "Phase / Frequency", value: "[To be updated from datasheet]", isPlaceholder: true },
  { label: "Output Current Range", value: "[To be updated from datasheet]", isPlaceholder: true },
  { label: "Duty Cycle", value: "[To be updated from datasheet]", isPlaceholder: true },
  { label: "No-Load Voltage", value: "[To be updated from datasheet]", isPlaceholder: true },
  { label: "Insulation / Protection Class", value: "[To be updated from datasheet]", isPlaceholder: true },
  { label: "Cooling Type", value: "[To be updated from datasheet]", isPlaceholder: true },
  { label: "Recommended Electrode Size", value: "[To be updated from datasheet]", isPlaceholder: true },
  { label: "Dimensions (L × W × H)", value: "[To be updated from datasheet]", isPlaceholder: true },
  { label: "Weight", value: "[To be updated from datasheet]", isPlaceholder: true },
];

const STANDARD_GRINDER_SPECS: ProductSpecItem[] = [
  { label: "Rated Input Power", value: "[To be updated from datasheet]", isPlaceholder: true },
  { label: "Rated Voltage / Frequency", value: "[To be updated from datasheet]", isPlaceholder: true },
  { label: "Disc Diameter", value: "[To be updated from datasheet]", isPlaceholder: true },
  { label: "No-Load Speed", value: "[To be updated from datasheet]", isPlaceholder: true },
  { label: "Spindle Thread", value: "[To be updated from datasheet]", isPlaceholder: true },
  { label: "Switch Type", value: "[To be updated from datasheet]", isPlaceholder: true },
  { label: "Weight", value: "[To be updated from datasheet]", isPlaceholder: true },
  { label: "Included Accessories", value: "[To be updated from datasheet]", isPlaceholder: true },
];

const STANDARD_COMPRESSOR_SPECS: ProductSpecItem[] = [
  { label: "Motor Power", value: "[To be updated from datasheet]", isPlaceholder: true },
  { label: "Tank Capacity", value: "[To be updated from datasheet]", isPlaceholder: true },
  { label: "Input Voltage / Phase", value: "[To be updated from datasheet]", isPlaceholder: true },
  { label: "Max Working Pressure", value: "[To be updated from datasheet]", isPlaceholder: true },
  { label: "Air Delivery / Displacement", value: "[To be updated from datasheet]", isPlaceholder: true },
  { label: "Drive / Pump Type", value: "[To be updated from datasheet]", isPlaceholder: true },
  { label: "Dimensions (L × W × H)", value: "[To be updated from datasheet]", isPlaceholder: true },
  { label: "Weight", value: "[To be updated from datasheet]", isPlaceholder: true },
];

export const PRODUCTS: Product[] = [
  {
    slug: "bw-g15",
    name: "BW-G15 Angle Grinder",
    model: "BW-G15",
    category: "Angle Grinders",
    categorySlug: "angle-grinders",
    imageFilename: "WhatsApp Image 2026-12-24 at 13.55.15.jpeg",
    imageAlt: "BOSSWELD BW-G15 Angle Grinder",
    shortDescription:
      "BOSSWELD BW-G15 Angle Grinder from our power tools range. Contact us for verified technical datasheet, pricing, and availability.",
    fullDescription:
      "The BW-G15 is part of the BOSSWELD angle grinder lineup for workshop and industrial fabrication buyers. Full electrical ratings, disc compatibility, and accessory details should be confirmed against the official product datasheet via enquiry.",
    featured: true,
    specifications: STANDARD_GRINDER_SPECS,
    features: [
      "[Add verified ergonomic & housing feature]",
      "[Add verified motor or gear-head detail]",
      "[Add verified safety guard / switch detail]",
      "Available for individual workshop and bulk dealer enquiries",
    ],
    applications: [
      "Metal fabrication and surface preparation",
      "Weld bead grinding and cleanup",
      "Workshop maintenance and repair tasks",
      "[Add additional verified applications]",
    ],
  },
  {
    slug: "bw-801",
    name: "BW-801 Angle Grinder",
    model: "BW-801",
    category: "Angle Grinders",
    categorySlug: "angle-grinders",
    imageFilename: "WhatsApp Image 2026-12-24 at 13.55.16.jpeg",
    imageAlt: "BOSSWELD BW-801 Angle Grinder",
    shortDescription:
      "BOSSWELD BW-801 Angle Grinder built for day-to-day metalworking and workshop enquiries. Technical specifications available on request.",
    fullDescription:
      "The BW-801 expands the BOSSWELD angle grinder selection with an additional model option for workshops, contractors, and trade distributors. Request the official specification sheet for exact power, speed, and disc size figures.",
    featured: false,
    specifications: STANDARD_GRINDER_SPECS,
    features: [
      "[Add verified compact grip / balance feature]",
      "[Add verified durability or cooling detail]",
      "[Add verified spindle / guard detail]",
      "Direct product enquiry and dealer ordering support",
    ],
    applications: [
      "General workshop cutting and grinding (with suitable discs)",
      "Fabrication finishing and edge preparation",
      "On-site contractor maintenance work",
      "[Add additional verified applications]",
    ],
  },
  {
    slug: "bw-2550",
    name: "BW-2550 Air Compressor",
    model: "BW-2550",
    category: "Air Compressors",
    categorySlug: "air-compressors",
    imageFilename: "WhatsApp Image 2026-12-24 at 13.55.16 (1).jpeg",
    imageAlt: "BOSSWELD BW-2550 Air Compressor",
    shortDescription:
      "BOSSWELD BW-2550 Air Compressor for workshop compressed-air requirements. Enquire for tank capacity, motor rating, and delivery details.",
    fullDescription:
      "The BW-2550 is the BOSSWELD air compressor model offered for fabrication bays, workshops, and general industrial compressed-air needs. Confirm verified tank capacity, pressure rating, and air output specifications directly with our sales team.",
    featured: true,
    specifications: STANDARD_COMPRESSOR_SPECS,
    features: [
      "[Add verified pump / motor specification]",
      "[Add verified tank & gauge construction detail]",
      "[Add verified portability / safety valve detail]",
      "Suitable for single-unit and trade distribution enquiries",
    ],
    applications: [
      "Workshop pneumatic tools and air-assisted maintenance",
      "General cleaning and blow-off applications",
      "Fabrication shops and service bays",
      "[Add additional verified applications]",
    ],
  },
  {
    slug: "mma-315i",
    name: "MMA-315i Welding Machine",
    model: "MMA-315i",
    category: "Welding Machines",
    categorySlug: "welding-machines",
    imageFilename: "WhatsApp Image 2026-12-24 at 13.55.16 (2).jpeg",
    imageAlt: "BOSSWELD MMA-315i Welding Machine",
    shortDescription:
      "BOSSWELD MMA-315i Welding Machine in the MMA series. Request official specifications, input requirements, and current pricing.",
    fullDescription:
      "The MMA-315i belongs to the BOSSWELD MMA welding machine range intended for manual metal arc (stick) welding enquiries. Please verify exact output current range, duty cycle, input phase, and internal technology architecture from the official product datasheet before final selection.",
    featured: true,
    specifications: STANDARD_WELDING_SPECS,
    features: [
      "Part of the BOSSWELD MMA series welding machine lineup",
      "[Add verified inverter / control circuit detail once confirmed]",
      "[Add verified protection features (e.g. thermal/over-current)]",
      "[Add verified included cables / accessories]",
    ],
    applications: [
      "Manual metal arc (MMA) fabrication enquiries",
      "Workshop structural joining and repair",
      "Industrial maintenance teams",
      "[Add additional verified applications]",
    ],
    technologyNote:
      "Verify whether inverter/IGBT specifications apply to this model before publishing technical ratings.",
  },
  {
    slug: "arc-355t",
    name: "ARC-355T Welding Machine",
    model: "ARC-355T",
    category: "Welding Machines",
    categorySlug: "welding-machines",
    imageFilename: "WhatsApp Image 2026-12-24 at 13.55.17 (1).jpeg",
    imageAlt: "BOSSWELD ARC-355T Welding Machine",
    shortDescription:
      "BOSSWELD ARC-355T Welding Machine from the ARC series. Reach out for verified output ratings, duty cycle, and commercial quote.",
    fullDescription:
      "The ARC-355T is part of the BOSSWELD ARC welding machine range. Contact our team for the official datasheet detailing input voltage, output capacity, electrode compatibility, and supply scope.",
    featured: true,
    specifications: STANDARD_WELDING_SPECS,
    features: [
      "Part of the BOSSWELD ARC series welding machine lineup",
      "[Add verified arc-control & stability feature]",
      "[Add verified cooling & enclosure protection detail]",
      "[Add verified included accessories]",
    ],
    applications: [
      "Metal fabrication workshops",
      "Contractor and structural assembly work",
      "Maintenance and repair operations",
      "[Add additional verified applications]",
    ],
    technologyNote:
      "ARC series model — confirm exact electrical topology and phase configuration from the official datasheet.",
  },
  {
    slug: "arc-265t",
    name: "ARC-265T Welding Machine",
    model: "ARC-265T",
    category: "Welding Machines",
    categorySlug: "welding-machines",
    imageFilename: "WhatsApp Image 2026-12-24 at 13.55.17 (2).jpeg",
    imageAlt: "BOSSWELD ARC-265T Welding Machine",
    shortDescription:
      "BOSSWELD ARC-265T Welding Machine for workshop and field fabrication enquiries. Official specifications available upon request.",
    fullDescription:
      "The ARC-265T offers another option within the BOSSWELD ARC welding machine portfolio. Reach out to confirm verified electrical parameters, portability weight, and dealer availability.",
    featured: false,
    specifications: STANDARD_WELDING_SPECS,
    features: [
      "Part of the BOSSWELD ARC series welding machine lineup",
      "[Add verified portability / housing feature]",
      "[Add verified electrical protection feature]",
      "[Add verified included accessories]",
    ],
    applications: [
      "Workshop fabrication and metal joining",
      "On-site welding enquiries",
      "General repair and maintenance jobs",
      "[Add additional verified applications]",
    ],
    technologyNote:
      "ARC series model — verify exact technical specs before finalizing purchase orders.",
  },
  {
    slug: "mma-250i",
    name: "MMA-250i Welding Machine",
    model: "MMA-250i",
    category: "Welding Machines",
    categorySlug: "welding-machines",
    imageFilename: "WhatsApp Image 2026-12-24 at 13.55.17.jpeg",
    imageAlt: "BOSSWELD MMA-250i Welding Machine",
    shortDescription:
      "BOSSWELD MMA-250i Welding Machine from our MMA lineup. Contact us for verified technical data, electrode range, and quotation.",
    fullDescription:
      "The MMA-250i is a BOSSWELD MMA series welding machine available for workshop and trade enquiries. Verified voltage, output current, duty cycle, and inverter details can be confirmed through our enquiry team.",
    featured: true,
    specifications: STANDARD_WELDING_SPECS,
    features: [
      "Part of the BOSSWELD MMA series welding machine lineup",
      "[Add verified inverter / control feature once confirmed]",
      "[Add verified portability & cooling detail]",
      "[Add verified included accessories]",
    ],
    applications: [
      "Manual metal arc (MMA) welding enquiries",
      "Small-to-medium fabrication workshops",
      "Maintenance and installation contractors",
      "[Add additional verified applications]",
    ],
    technologyNote:
      "Verify whether inverter/IGBT specifications apply to this model before publishing technical ratings.",
  },
  {
    slug: "bw-265t",
    name: "BW-265T Welding Machine",
    model: "BW-265T",
    category: "Welding Machines",
    categorySlug: "welding-machines",
    imageFilename: "WhatsApp Image 2026-12-24 at 13.55.18 (2).jpeg",
    imageAlt: "BOSSWELD BW-265T Welding Machine",
    shortDescription:
      "BOSSWELD BW-265T Welding Machine designed for industrial buyers and dealers. Enquire for verified specification sheet and pricing.",
    fullDescription:
      "The BW-265T is part of the BOSSWELD welding equipment catalogue. Speak with our sales team to obtain the verified specification sheet, input requirements, and delivery lead times.",
    featured: false,
    specifications: STANDARD_WELDING_SPECS,
    features: [
      "BOSSWELD BW series welding machine model",
      "[Add verified build quality & front-panel feature]",
      "[Add verified duty cycle / cooling detail]",
      "[Add verified included accessories]",
    ],
    applications: [
      "General steel fabrication enquiries",
      "Workshop production and repair",
      "Trade and dealer stocking",
      "[Add additional verified applications]",
    ],
  },
  {
    slug: "arc-315t",
    name: "ARC-315T Welding Machine",
    model: "ARC-315T",
    category: "Welding Machines",
    categorySlug: "welding-machines",
    imageFilename: "WhatsApp Image 2026-12-24 at 13.55.18.jpeg",
    imageAlt: "BOSSWELD ARC-315T Welding Machine",
    shortDescription:
      "BOSSWELD ARC-315T Welding Machine in the ARC series range. Request the official datasheet for verified ratings and trade pricing.",
    fullDescription:
      "The ARC-315T rounds out the BOSSWELD ARC series welding machine portfolio. Contact us for verified technical specifications, input voltage compatibility, and commercial quotation details.",
    featured: true,
    specifications: STANDARD_WELDING_SPECS,
    features: [
      "Part of the BOSSWELD ARC series welding machine lineup",
      "[Add verified arc stability / control detail]",
      "[Add verified ventilation / durability feature]",
      "[Add verified included accessories]",
    ],
    applications: [
      "Fabrication shops and metalworking units",
      "Industrial maintenance departments",
      "Contractor and site enquiries",
      "[Add additional verified applications]",
    ],
    technologyNote:
      "ARC series model — confirm exact electrical topology and phase configuration from the official datasheet.",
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
