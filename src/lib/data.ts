// All demo content lives here. Edit this file to change text, products or countries.

const img = (id: string) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1600&q=70`;

export const company = {
  name: "Malabar Coir Exports",
  short: "Malabar Coir",
  tagline: "Coir & cocopeat from Kerala, shipped worldwide",
  location: "Alappuzha, Kerala, India",
  email: "export@example.com",
  phone: "+91 90000 00000",
  ports: "Kochi & Tuticorin",
};

export const images = {
  hero: img("1698070010730-6e0b7483a78b"),
  farm: img("1744358399532-9769248a6d58"),
  port: img("1590497008432-598f04441de8"),
  ship: img("1606185540834-d6e7483ee1a4"),
  planting: img("1590682680695-43b964a3ae17"),
  husks: img("1785627744349-ab41fffd5074"),
};

export type Product = {
  slug: string;
  name: string;
  category: string;
  summary: string;
  description: string;
  image: string;
  specs: [string, string][];
  packing: string;
  moq: string;
  uses: string[];
};

export const products: Product[] = [
  {
    slug: "cocopeat-blocks",
    name: "Cocopeat Blocks",
    category: "Growing media",
    summary: "Compressed, washed cocopeat in 650 g, 5 kg and custom block sizes.",
    description:
      "Coconut pith washed in fresh water to bring EC down, sun-dried and compressed into blocks that expand 5–7× when hydrated. A peat-free base for greenhouses, nurseries and potting mixes.",
    image: img("1523348837708-15d4a09cfac2"),
    specs: [
      ["EC", "< 0.5 mS/cm (washed) / < 1.0 (unwashed)"],
      ["pH", "5.5 – 6.8"],
      ["Moisture", "< 18%"],
      ["Expansion", "1 : 5 – 1 : 7"],
      ["Block sizes", "650 g · 5 kg · custom"],
    ],
    packing: "Palletised and stretch-wrapped; ~20 MT per 40′ HC container",
    moq: "1 × 40′ HC container",
    uses: ["Greenhouse substrate", "Potting mix", "Nursery propagation", "Hydroponics"],
  },
  {
    slug: "grow-bags",
    name: "Coco Grow Bags",
    category: "Growing media",
    summary: "Ready-to-plant UV-stabilised slabs for tomatoes, cucumbers and berries.",
    description:
      "Blends of buffered cocopeat and husk chips packed in UV-stabilised white-on-black film. Pre-punched planting holes and drain slits on request.",
    image: img("1611843467160-25afb8df1074"),
    specs: [
      ["Size", "100 × 15 × 10 cm (expanded) or custom"],
      ["Mix", "70% cocopeat / 30% chips, or custom"],
      ["EC", "< 0.5 mS/cm, buffered"],
      ["Film", "UV-stabilised, 2-layer"],
    ],
    packing: "Pallets of 1,000–1,200 bags",
    moq: "1 × 40′ HC container",
    uses: ["Tomatoes", "Cucumbers", "Peppers", "Strawberries"],
  },
  {
    slug: "coir-fibre",
    name: "Coir Fibre Bales",
    category: "Industrial",
    summary: "Brown coir fibre, cleaned and hydraulically pressed into 100–125 kg bales.",
    description:
      "Mechanically extracted brown fibre from mature husks, cleaned of pith and dust. Used for mattresses, upholstery, erosion-control blankets and rope making.",
    image: img("1767380009565-52c573e16288"),
    specs: [
      ["Length", "15 – 30 cm"],
      ["Impurities", "< 3%"],
      ["Moisture", "< 15%"],
      ["Bale weight", "100 – 125 kg"],
    ],
    packing: "Pressed bales, ~25 MT per 40′ HC",
    moq: "1 × 40′ HC container",
    uses: ["Mattresses", "Erosion control", "Rope making", "Upholstery"],
  },
  {
    slug: "coir-yarn",
    name: "Coir Yarn & Rope",
    category: "Ropes & yarn",
    summary: "2-ply coir yarn and twisted rope in natural golden or brown.",
    description:
      "Spun from retted or brown fibre into 2-ply yarn, then twisted into ropes of various diameters. Strong, rot-resistant and biodegradable — a drop-in replacement for plastic twine.",
    image: img("1615486172027-23610c38d3a8"),
    specs: [
      ["Construction", "2-ply yarn / 3-strand rope"],
      ["Diameter", "4 mm – 24 mm"],
      ["Colour", "Natural golden or brown"],
      ["Twist", "Soft, medium or hard"],
    ],
    packing: "Coils or bundles of 25 kg",
    moq: "5 MT",
    uses: ["Vineyards & trellising", "Marine", "Crafts", "Netting"],
  },
  {
    slug: "coir-mats",
    name: "Coir Doormats",
    category: "Home & mats",
    summary: "Brush-cut and printed coir doormats with PVC or natural backing.",
    description:
      "Tufted coir mats that scrape dirt off shoes and dry quickly. Plain, printed or custom-logo designs for retailers and private labels.",
    image: img("1615927998810-ca467ad48c5f"),
    specs: [
      ["Sizes", "40 × 60 · 45 × 75 · 60 × 90 cm"],
      ["Pile height", "15 – 24 mm"],
      ["Backing", "PVC or natural"],
      ["Print", "Up to 4 colours, custom logo"],
    ],
    packing: "Polybag + carton, retail barcodes on request",
    moq: "2,000 pieces per design",
    uses: ["Retail", "Hotels", "Private label", "Promotions"],
  },
  {
    slug: "husk-chips",
    name: "Coco Husk Chips",
    category: "Growing media",
    summary: "Cut and washed husk chips for orchids, mulch and air-rich substrates.",
    description:
      "Husk cut into 6–20 mm chips, washed and buffered. Holds water while keeping plenty of air around roots — popular for orchids, anthuriums and top-dressing.",
    image: img("1785627744349-ab41fffd5074"),
    specs: [
      ["Chip size", "6–12 mm · 12–20 mm"],
      ["EC", "< 0.5 mS/cm"],
      ["Moisture", "< 20%"],
      ["Form", "Loose or 5 kg blocks"],
    ],
    packing: "5 kg blocks palletised, or loose bags",
    moq: "1 × 40′ HC container",
    uses: ["Orchids", "Mulch", "Reptile bedding", "Substrate blends"],
  },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);

export const countries = [
  { name: "Netherlands", lat: 52.4, lng: 4.9 },
  { name: "Germany", lat: 51.2, lng: 10.4 },
  { name: "United Kingdom", lat: 52.5, lng: -1.5 },
  { name: "Spain", lat: 40.4, lng: -3.7 },
  { name: "USA", lat: 37.1, lng: -95.7 },
  { name: "Canada", lat: 49.3, lng: -100 },
  { name: "UAE", lat: 24.5, lng: 54.4 },
  { name: "Saudi Arabia", lat: 24.7, lng: 46.7 },
  { name: "Japan", lat: 36.2, lng: 138.3 },
  { name: "South Korea", lat: 36.5, lng: 127.9 },
  { name: "Australia", lat: -25.3, lng: 133.8 },
  { name: "Sri Lanka", lat: 7.9, lng: 80.8 },
];

export const origin = { lat: 9.5, lng: 76.3 }; // Alappuzha

export const stats = [
  { value: "15+", label: "Years exporting" },
  { value: "12", label: "Countries served" },
  { value: "800+", label: "Containers shipped" },
  { value: "100%", label: "Natural fibre" },
];

// Logo files live in public/certifications/.
export const certifications = [
  { name: "Coir Board", note: "Coir industry registration", logo: "/certifications/coir-board.avif" },
  { name: "FSSAI", note: "Food safety licence", logo: "/certifications/fssai.avif" },
  { name: "MSME", note: "Udyam registration", logo: "/certifications/msme.avif" },
  { name: "Coconut Development Board", note: "Coconut sector registration", logo: "/certifications/coconut-development-board.avif" },
  { name: "Import Export Code", note: "DGFT registration", logo: "/certifications/iec.avif" },
  { name: "Goods & Services Tax", note: "Tax registration", logo: "/certifications/gst.avif" },
];

// Brochure PDF lives in public/brochure/. Replace the file to update it.
export const brochure = "/brochure/malabar-coir-brochure.pdf";

// Sample testimonials for the demo only.
export const testimonials = [
  {
    quote: "Consistent EC across every container we've taken this year. The lab report arrives before the ship does.",
    name: "Pieter de Vries",
    role: "Purchasing, greenhouse supplier",
    country: "Netherlands",
  },
  {
    quote: "Clear specs, quick quotes and they handle the paperwork. Our private-label doormats sell out every season.",
    name: "Sarah Mitchell",
    role: "Category buyer, home retail",
    country: "United Kingdom",
  },
  {
    quote: "We switched our grow bags to them in 2023 and haven't had a single rejected pallet since.",
    name: "Omar Haddad",
    role: "Director, agri-trading",
    country: "UAE",
  },
];

export const nav = [
  { href: "/catalogue", label: "Products" },
  { href: "/process", label: "Process" },
  { href: "/markets", label: "Markets" },
  { href: "/company", label: "Company" },
];

// Product families for the Products page, in display order.
export const families = [
  {
    id: "growing-media",
    name: "Coco growing media",
    intro: "Washed, buffered coco pith for greenhouses, nurseries and potting mixes. Tested for EC and pH on every batch.",
    slugs: ["cocopeat-blocks", "grow-bags", "husk-chips"],
  },
  {
    id: "fibre-rope",
    name: "Coir fibre & rope",
    intro: "Brown fibre baled for mattress, upholstery and erosion control makers, then spun into yarn and twisted rope.",
    slugs: ["coir-fibre", "coir-yarn"],
  },
  {
    id: "home",
    name: "Coir home products",
    intro: "Hard wearing doormats woven or moulded from the same fibre, ready for retail packing under your label.",
    slugs: ["coir-mats"],
  },
];

export const orderIncludes = [
  "A batch test report for EC, pH and moisture",
  "Export documents prepared in house: phyto, COO, fumigation, B/L",
  "Photos of the stuffed container before it is sealed",
  "One fixed lead time, agreed before you pay",
  "Samples couriered before you commit to a container",
  "One named contact from enquiry to delivery",
];
