export type CategorySlug = "dresses" | "tailoring" | "knitwear" | "leather";

export interface ProductSize {
  label: string;
  inStock: boolean;
}

export interface ProductEdition {
  id: string;
  label: string;
  upcharge: number;
  note: string;
}

export interface ProductColor {
  name: string;
  hex: string;
}

export interface ProductMeasurementRow {
  size: string;
  chestCm: number;
  lengthCm: number;
  shoulderCm: number;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: CategorySlug;
  categoryLabel: string;
  price: number;
  compareAtPrice?: number;
  badge?: string;
  fabricWeight: string;
  shortSpec: string;
  description: string;
  composition: string;
  origin: string;
  fitNotes: string;
  careInstructions: string;
  shippingNote: string;
  rating: number;
  reviewCount: number;
  image: string;
  imagePos?: string;
  imageAlt: string;
  pairWithSlug: string;
  colors: ProductColor[];
  editions: ProductEdition[];
  sizes: ProductSize[];
  measurements: ProductMeasurementRow[];
}

export interface RunwayLook {
  id: string;
  lookLabel: string;
  title: string;
  chapter: string;
  caption: string;
  image: string;
  productSlugs: string[];
}

export interface SalonFitNote {
  id: string;
  author: string;
  city: string;
  productSlug: string;
  productName: string;
  sizeBought: string;
  fitScale: "Tailored Slim" | "True to Size" | "Fluid Drape";
  quote: string;
}

export const CATEGORIES: {
  slug: CategorySlug;
  label: string;
  tagline: string;
  heroSummary: string;
}[] = [
  {
    slug: "dresses",
    label: "Silk and dresses",
    tagline: "Fluid Italian silk slips, draped midis, and evening gowns",
    heroSummary:
      "Smooth Lake Como mulberry silk cut to glide gently over the body from afternoon light into evening.",
  },
  {
    slug: "tailoring",
    label: "Evening tailoring",
    tagline: "Structured wool coats, satin-lapel blazers, and wide trousers",
    heroSummary:
      "Warm Italian wool outerwear, clean-shouldered evening blazers, and flowing high-waist trousers.",
  },
  {
    slug: "knitwear",
    label: "Cashmere knitwear",
    tagline: "Weightless Italian cashmere sweaters, cardigans, and fine knits",
    heroSummary:
      "Breathable, ultra-soft cashmere and merino knitwear spun lightly for smooth layering over silk.",
  },
  {
    slug: "leather",
    label: "Florentine leather",
    tagline: "Structured Italian calfskin bags with brushed brass clasps",
    heroSummary:
      "Supple Tuscan leather handbags shaped cleanly by hand to hold their line across years of daily wear.",
  },
];

export const PRODUCTS: Product[] = [
  {
    id: "mm-01",
    slug: "como-bias-silk-slip-dress",
    name: "Como Silk Slip Dress",
    category: "dresses",
    categoryLabel: "Silk and dresses",
    price: 540,
    badge: "Bestseller",
    fabricWeight: "Smooth mulberry silk",
    shortSpec: "Smooth Lake Como silk with fluid drape",
    description:
      "Cut from luminous Italian mulberry silk that follows your natural movement without clinging, finished inside with smooth French seams and delicate straps.",
    composition: "Pure Italian mulberry silk with smooth enclosed interior seams",
    origin: "Woven in Lake Como, cut and finished in Milan",
    fitNotes: "Glides softly over the hips without pulling. Take your regular size.",
    careInstructions: "Steam gently from the inside. Specialist silk dry clean.",
    shippingNote: "Complimentary garment bag courier and 30-day returns",
    rating: 4.9,
    reviewCount: 48,
    image: "/images/mare-dress-ivory.jpg",
    imageAlt: "Model in champagne ivory silk slip dress inside sunlit Milan room",
    pairWithSlug: "east-west-calfskin-evening-clutch",
    colors: [
      { name: "Champagne Ivory", hex: "#EFE4D2" },
      { name: "Venetian Oxblood", hex: "#5A1222" },
      { name: "Espresso", hex: "#281D19" },
    ],
    editions: [
      { id: "standard", label: "Standard length", upcharge: 0, note: "Ankle-grazing finish" },
      { id: "custom-hem", label: "Custom hem finish", upcharge: 45, note: "Tailored in Milan to your height" },
    ],
    sizes: [
      { label: "XS", inStock: true },
      { label: "S", inStock: true },
      { label: "M", inStock: true },
      { label: "L", inStock: true },
      { label: "XL", inStock: true },
    ],
    measurements: [
      { size: "XS", chestCm: 84, lengthCm: 132, shoulderCm: 34 },
      { size: "S", chestCm: 88, lengthCm: 134, shoulderCm: 35 },
      { size: "M", chestCm: 93, lengthCm: 136, shoulderCm: 36 },
      { size: "L", chestCm: 99, lengthCm: 138, shoulderCm: 38 },
      { size: "XL", chestCm: 105, lengthCm: 140, shoulderCm: 39 },
    ],
  },
  {
    id: "mm-02",
    slug: "venetian-draped-satin-midi",
    name: "Venetian Draped Satin Midi",
    category: "dresses",
    categoryLabel: "Silk and dresses",
    price: 620,
    fabricWeight: "Substantial silk satin",
    shortSpec: "Rich draped satin with soft cowl neckline",
    description:
      "Draped in deep Venetian red satin with a softly balanced cowl neckline and sculpted waist pleats that keep an effortless line through evening dinners.",
    composition: "Pure Italian silk satin lined lightly through the bodice",
    origin: "Woven in Lake Como, draped in Milan",
    fitNotes: "Gentle waist shaping with relaxed hip ease. True to size.",
    careInstructions: "Steam lightly on low heat. Specialist silk dry clean.",
    shippingNote: "Complimentary garment bag courier and 30-day returns",
    rating: 4.9,
    reviewCount: 34,
    image: "/images/mare-dress-oxblood.jpg",
    imageAlt: "Model in deep Venetian oxblood draped satin midi dress beside limestone column",
    pairWithSlug: "espresso-silk-lapel-smoking-blazer",
    colors: [
      { name: "Venetian Oxblood", hex: "#5A1222" },
      { name: "Obsidian Silk", hex: "#1B1411" },
    ],
    editions: [
      { id: "standard", label: "Standard midi", upcharge: 0, note: "Mid-calf silhouette" },
      { id: "custom-hem", label: "Custom hem finish", upcharge: 45, note: "Adjusted in Milan before dispatch" },
    ],
    sizes: [
      { label: "XS", inStock: true },
      { label: "S", inStock: true },
      { label: "M", inStock: true },
      { label: "L", inStock: true },
      { label: "XL", inStock: false },
    ],
    measurements: [
      { size: "XS", chestCm: 83, lengthCm: 118, shoulderCm: 35 },
      { size: "S", chestCm: 87, lengthCm: 120, shoulderCm: 36 },
      { size: "M", chestCm: 92, lengthCm: 122, shoulderCm: 37 },
      { size: "L", chestCm: 98, lengthCm: 124, shoulderCm: 38 },
      { size: "XL", chestCm: 104, lengthCm: 126, shoulderCm: 40 },
    ],
  },
  {
    id: "mm-03",
    slug: "cypress-silk-column-gown",
    name: "Cypress Silk Column Gown",
    category: "dresses",
    categoryLabel: "Silk and dresses",
    price: 790,
    fabricWeight: "Heavy evening silk",
    shortSpec: "Full-length emerald silk with serene drape",
    description:
      "A floor-length evening column dress in deep cypress emerald silk with a clean square back and substantial weight that moves smoothly down stone steps.",
    composition: "Pure heavyweight Italian silk with smooth silk lining",
    origin: "Cut and finished in Milan",
    fitNotes: "Long fluid column fit. Take your usual size.",
    careInstructions: "Specialist silk dry clean only. Store hanging in cotton cover.",
    shippingNote: "Complimentary garment bag courier and 30-day returns",
    rating: 5.0,
    reviewCount: 22,
    image: "/images/mare-dress-emerald.jpg",
    imagePos: "object-[center_12%]",
    imageAlt: "Model in deep cypress emerald silk column gown descending sunlit stone steps",
    pairWithSlug: "east-west-calfskin-evening-clutch",
    colors: [
      { name: "Cypress Emerald", hex: "#10261D" },
      { name: "Champagne Ivory", hex: "#EFE4D2" },
    ],
    editions: [
      { id: "standard", label: "Full column length", upcharge: 0, note: "Designed for evening heels" },
      { id: "custom-hem", label: "Custom hem finish", upcharge: 55, note: "Hemmed in Milan to your heel height" },
    ],
    sizes: [
      { label: "XS", inStock: true },
      { label: "S", inStock: true },
      { label: "M", inStock: true },
      { label: "L", inStock: true },
      { label: "XL", inStock: true },
    ],
    measurements: [
      { size: "XS", chestCm: 84, lengthCm: 148, shoulderCm: 35 },
      { size: "S", chestCm: 88, lengthCm: 150, shoulderCm: 36 },
      { size: "M", chestCm: 93, lengthCm: 152, shoulderCm: 37 },
      { size: "L", chestCm: 99, lengthCm: 154, shoulderCm: 39 },
      { size: "XL", chestCm: 105, lengthCm: 155, shoulderCm: 40 },
    ],
  },
  {
    id: "mm-04",
    slug: "brera-double-breasted-wool-coat",
    name: "Brera Double-Breasted Coat",
    category: "tailoring",
    categoryLabel: "Evening tailoring",
    price: 920,
    badge: "Signature",
    fabricWeight: "Warm brushed Italian wool",
    shortSpec: "Structured camel wool coat with effortless drape",
    description:
      "Tailored from warm, plush Italian wool with relaxed architectural lapels and horn buttons so it layers cleanly over thick winter sweaters or evening silk.",
    composition: "Brushed Italian virgin wool and camel hair blend with smooth cupro lining",
    origin: "Tailored in northern Italy",
    fitNotes: "Generous cut for knitwear layering. Size down for a closer shoulder.",
    careInstructions: "Brush lightly after wear. Dry clean at season end.",
    shippingNote: "Complimentary garment bag courier and 30-day returns",
    rating: 4.9,
    reviewCount: 41,
    image: "/images/mare-coat-camel.jpg",
    imagePos: "object-[center_14%]",
    imageAlt: "Model walking through sunlit Milan courtyard in warm camel double-breasted wool coat",
    pairWithSlug: "fluid-high-waist-palazzo-trouser",
    colors: [
      { name: "Warm Camel", hex: "#B99164" },
      { name: "Espresso", hex: "#281D19" },
    ],
    editions: [
      { id: "standard", label: "Standard sleeve", upcharge: 0, note: "Ready to wear" },
      { id: "monogram", label: "Inner monogram embroidery", upcharge: 35, note: "Three initials stitched inside lining" },
    ],
    sizes: [
      { label: "XS", inStock: true },
      { label: "S", inStock: true },
      { label: "M", inStock: true },
      { label: "L", inStock: true },
      { label: "XL", inStock: true },
    ],
    measurements: [
      { size: "XS", chestCm: 102, lengthCm: 118, shoulderCm: 42 },
      { size: "S", chestCm: 106, lengthCm: 120, shoulderCm: 43 },
      { size: "M", chestCm: 112, lengthCm: 122, shoulderCm: 45 },
      { size: "L", chestCm: 118, lengthCm: 124, shoulderCm: 46 },
      { size: "XL", chestCm: 124, lengthCm: 125, shoulderCm: 48 },
    ],
  },
  {
    id: "mm-05",
    slug: "espresso-silk-lapel-smoking-blazer",
    name: "Espresso Silk-Lapel Blazer",
    category: "tailoring",
    categoryLabel: "Evening tailoring",
    price: 680,
    fabricWeight: "Crisp evening wool",
    shortSpec: "Sharp tailored shoulder with tonal satin lapel",
    description:
      "A softly structured espresso evening blazer with clean tonal silk lapels and waist shaping that holds its line through travel and long evenings.",
    composition: "Italian virgin wool suiting with tonal silk satin peak lapels",
    origin: "Tailored in Milan",
    fitNotes: "Clean tailored shoulder and gently nipped waist. True to size.",
    careInstructions: "Dry clean only. Hang on wide wooden hanger between wears.",
    shippingNote: "Complimentary garment bag courier and 30-day returns",
    rating: 4.9,
    reviewCount: 29,
    image: "/images/mare-blazer-espresso.jpg",
    imageAlt: "Model in espresso double-breasted silk-lapel blazer",
    pairWithSlug: "como-bias-silk-slip-dress",
    colors: [
      { name: "Espresso", hex: "#281D19" },
      { name: "Obsidian Silk", hex: "#1B1411" },
    ],
    editions: [
      { id: "standard", label: "Ready to wear", upcharge: 0, note: "Includes breathable garment cover" },
    ],
    sizes: [
      { label: "XS", inStock: true },
      { label: "S", inStock: true },
      { label: "M", inStock: true },
      { label: "L", inStock: true },
      { label: "XL", inStock: false },
    ],
    measurements: [
      { size: "XS", chestCm: 88, lengthCm: 70, shoulderCm: 39 },
      { size: "S", chestCm: 92, lengthCm: 71, shoulderCm: 40 },
      { size: "M", chestCm: 97, lengthCm: 73, shoulderCm: 41 },
      { size: "L", chestCm: 103, lengthCm: 74, shoulderCm: 43 },
      { size: "XL", chestCm: 109, lengthCm: 76, shoulderCm: 44 },
    ],
  },
  {
    id: "mm-06",
    slug: "fluid-high-waist-palazzo-trouser",
    name: "Fluid Ivory Palazzo Trouser",
    category: "tailoring",
    categoryLabel: "Evening tailoring",
    price: 410,
    fabricWeight: "Breathable wool-silk blend",
    shortSpec: "High-waisted wide leg with airy stride",
    description:
      "Pressed double-pleat ivory palazzo trousers cut high on the waist with an unhurried wide leg that balances structured coats and tucked cashmere knits.",
    composition: "Lightweight Italian wool and silk blend, half-lined for smooth drape",
    origin: "Tailored in Milan",
    fitNotes: "Fitted cleanly at the natural waist with a relaxed wide leg. True to size.",
    careInstructions: "Dry clean or steam lightly along front crease.",
    shippingNote: "Complimentary garment bag courier and 30-day returns",
    rating: 4.8,
    reviewCount: 27,
    image: "/images/mare-trouser-ivory.jpg",
    imageAlt: "Model in high-waist ivory wide-leg palazzo trousers",
    pairWithSlug: "mongolian-cashmere-crewneck",
    colors: [
      { name: "Champagne Ivory", hex: "#EFE4D2" },
      { name: "Espresso", hex: "#281D19" },
    ],
    editions: [
      { id: "standard", label: "Standard inseam", upcharge: 0, note: "82 cm inseam" },
      { id: "custom-hem", label: "Custom hem finish", upcharge: 30, note: "Hemmed in Milan before dispatch" },
    ],
    sizes: [
      { label: "XS", inStock: true },
      { label: "S", inStock: true },
      { label: "M", inStock: true },
      { label: "L", inStock: true },
      { label: "XL", inStock: true },
    ],
    measurements: [
      { size: "XS", chestCm: 64, lengthCm: 108, shoulderCm: 31 },
      { size: "S", chestCm: 68, lengthCm: 109, shoulderCm: 32 },
      { size: "M", chestCm: 73, lengthCm: 110, shoulderCm: 33 },
      { size: "L", chestCm: 79, lengthCm: 111, shoulderCm: 34 },
      { size: "XL", chestCm: 85, lengthCm: 112, shoulderCm: 35 },
    ],
  },
  {
    id: "mm-07",
    slug: "mongolian-cashmere-crewneck",
    name: "Soft Cashmere Crewneck",
    category: "knitwear",
    categoryLabel: "Cashmere knitwear",
    price: 440,
    fabricWeight: "Featherlight pure cashmere",
    shortSpec: "Weightless warmth with fine ribbed cuffs",
    description:
      "Knitted in northern Italy from ultra-soft combed cashmere so it feels weightless against bare skin while warming cleanly under wool coats.",
    composition: "Pure Italian-spun cashmere",
    origin: "Knitted in Biella, Italy",
    fitNotes: "Easy relaxed silhouette designed to tuck smoothly. True to size.",
    careInstructions: "Hand wash cold with wool soap and dry flat.",
    shippingNote: "Complimentary garment bag courier and 30-day returns",
    rating: 4.9,
    reviewCount: 36,
    image: "/images/mare-knit-cashmere.jpg",
    imageAlt: "Soft ivory Italian cashmere crewneck knit detail",
    pairWithSlug: "fluid-high-waist-palazzo-trouser",
    colors: [
      { name: "Champagne Ivory", hex: "#EFE4D2" },
      { name: "Warm Camel", hex: "#B99164" },
      { name: "Obsidian Silk", hex: "#1B1411" },
    ],
    editions: [
      { id: "standard", label: "Standard knit", upcharge: 0, note: "Includes cedar care block" },
    ],
    sizes: [
      { label: "XS", inStock: true },
      { label: "S", inStock: true },
      { label: "M", inStock: true },
      { label: "L", inStock: true },
      { label: "XL", inStock: true },
    ],
    measurements: [
      { size: "XS", chestCm: 94, lengthCm: 58, shoulderCm: 40 },
      { size: "S", chestCm: 98, lengthCm: 60, shoulderCm: 41 },
      { size: "M", chestCm: 103, lengthCm: 62, shoulderCm: 43 },
      { size: "L", chestCm: 109, lengthCm: 64, shoulderCm: 44 },
      { size: "XL", chestCm: 115, lengthCm: 65, shoulderCm: 46 },
    ],
  },
  {
    id: "mm-08",
    slug: "sculpted-merino-rib-cardigan",
    name: "Sculpted Merino Cardigan",
    category: "knitwear",
    categoryLabel: "Cashmere knitwear",
    price: 380,
    fabricWeight: "Fine ribbed merino",
    shortSpec: "Soft rib knit that sits neatly at the waist",
    description:
      "A fine ribbed merino wool cardigan with clean tonal buttons that wears buttoned as a sculpted top or open over a silk slip dress.",
    composition: "Extra-fine Italian merino wool",
    origin: "Knitted in northern Italy",
    fitNotes: "Gently fitted waist with soft stretch. True to size.",
    careInstructions: "Hand wash cold and reshape flat.",
    shippingNote: "Complimentary garment bag courier and 30-day returns",
    rating: 4.8,
    reviewCount: 24,
    image: "/images/mare-knit-cardigan.jpg",
    imageAlt: "Soft ivory ribbed merino wool cardigan knitwear",
    pairWithSlug: "firenze-structured-saddle-bag",
    colors: [
      { name: "Champagne Ivory", hex: "#EFE4D2" },
      { name: "Espresso", hex: "#281D19" },
    ],
    editions: [
      { id: "standard", label: "Standard knit", upcharge: 0, note: "Includes cedar care block" },
    ],
    sizes: [
      { label: "XS", inStock: true },
      { label: "S", inStock: true },
      { label: "M", inStock: true },
      { label: "L", inStock: true },
      { label: "XL", inStock: false },
    ],
    measurements: [
      { size: "XS", chestCm: 84, lengthCm: 54, shoulderCm: 36 },
      { size: "S", chestCm: 88, lengthCm: 55, shoulderCm: 37 },
      { size: "M", chestCm: 93, lengthCm: 57, shoulderCm: 38 },
      { size: "L", chestCm: 99, lengthCm: 58, shoulderCm: 40 },
      { size: "XL", chestCm: 105, lengthCm: 60, shoulderCm: 41 },
    ],
  },
  {
    id: "mm-09",
    slug: "fine-silk-cashmere-turtleneck",
    name: "Silk-Cashmere Turtleneck",
    category: "knitwear",
    categoryLabel: "Cashmere knitwear",
    price: 350,
    fabricWeight: "Fine silk and cashmere",
    shortSpec: "Ultra-soft black knit for smooth layering",
    description:
      "A sleek second-skin turtleneck spun from Italian silk and cashmere that slides effortlessly under blazers and wool coats with gentle warmth.",
    composition: "Italian silk and fine cashmere blend",
    origin: "Knitted in Biella, Italy",
    fitNotes: "Close, comfortable layering fit with gentle stretch. True to size.",
    careInstructions: "Hand wash cold inside a mesh bag and dry flat.",
    shippingNote: "Complimentary garment bag courier and 30-day returns",
    rating: 4.9,
    reviewCount: 31,
    image: "/images/mare-knit-turtleneck.jpg",
    imagePos: "object-[center_12%]",
    imageAlt: "Model in sleek black silk-cashmere turtleneck and ivory trousers in sunlit Milan light",
    pairWithSlug: "espresso-silk-lapel-smoking-blazer",
    colors: [
      { name: "Obsidian Silk", hex: "#1B1411" },
      { name: "Champagne Ivory", hex: "#EFE4D2" },
    ],
    editions: [
      { id: "standard", label: "Standard knit", upcharge: 0, note: "Ready to wear" },
    ],
    sizes: [
      { label: "XS", inStock: true },
      { label: "S", inStock: true },
      { label: "M", inStock: true },
      { label: "L", inStock: true },
      { label: "XL", inStock: true },
    ],
    measurements: [
      { size: "XS", chestCm: 80, lengthCm: 59, shoulderCm: 35 },
      { size: "S", chestCm: 84, lengthCm: 60, shoulderCm: 36 },
      { size: "M", chestCm: 89, lengthCm: 62, shoulderCm: 37 },
      { size: "L", chestCm: 95, lengthCm: 63, shoulderCm: 39 },
      { size: "XL", chestCm: 101, lengthCm: 65, shoulderCm: 40 },
    ],
  },
  {
    id: "mm-10",
    slug: "firenze-structured-saddle-bag",
    name: "Firenze Structured Saddle Bag",
    category: "leather",
    categoryLabel: "Florentine leather",
    price: 760,
    badge: "Icon",
    fabricWeight: "Smooth Tuscan calfskin",
    shortSpec: "Curved leather shoulder bag with brass clasp",
    description:
      "Shaped by hand outside Florence from smooth Italian calfskin with painted matte edges, an adjustable shoulder strap, and a quiet brushed brass clasp.",
    composition: "Full-grain Italian calfskin with soft suede interior lining",
    origin: "Crafted outside Florence, Italy",
    fitNotes: "Fits phone, wallet, keys, sunglasses, and compact mirror comfortably.",
    careInstructions: "Wipe with a dry cotton cloth and store stuffed inside its dust bag.",
    shippingNote: "Complimentary courier delivery and 5-year clasp care",
    rating: 5.0,
    reviewCount: 44,
    image: "/images/mare-bag-saddle.jpg",
    imagePos: "object-center",
    imageAlt: "Structured Florentine calfskin saddle bag with brushed hardware",
    pairWithSlug: "brera-double-breasted-wool-coat",
    colors: [
      { name: "Venetian Oxblood", hex: "#5A1222" },
      { name: "Espresso", hex: "#281D19" },
      { name: "Warm Camel", hex: "#B99164" },
    ],
    editions: [
      { id: "standard", label: "Includes dust bag", upcharge: 0, note: "5-year hardware care included" },
    ],
    sizes: [{ label: "One Size", inStock: true }],
    measurements: [{ size: "One Size", chestCm: 24, lengthCm: 18, shoulderCm: 8 }],
  },
  {
    id: "mm-11",
    slug: "east-west-calfskin-evening-clutch",
    name: "East-West Evening Clutch",
    category: "leather",
    categoryLabel: "Florentine leather",
    price: 490,
    fabricWeight: "Supple Italian calfskin",
    shortSpec: "Slim evening clutch with hidden shoulder strap",
    description:
      "An elongated minimalist evening clutch in matte espresso calfskin with a tucked detachable leather strap and concealed magnetic closure.",
    composition: "Smooth Italian calfskin with soft suede lining",
    origin: "Crafted outside Florence, Italy",
    fitNotes: "Holds a large smartphone, cardholder, lipstick, and keys cleanly.",
    careInstructions: "Store flat inside its cotton dust cover away from direct heat.",
    shippingNote: "Complimentary courier delivery and 5-year clasp care",
    rating: 4.9,
    reviewCount: 26,
    image: "/images/mare-bag-clutch.jpg",
    imagePos: "object-center",
    imageAlt: "Minimalist espresso Italian calfskin evening clutch on silk cloth",
    pairWithSlug: "como-bias-silk-slip-dress",
    colors: [
      { name: "Espresso", hex: "#281D19" },
      { name: "Venetian Oxblood", hex: "#5A1222" },
    ],
    editions: [
      { id: "standard", label: "Includes detachable strap", upcharge: 0, note: "Wear handheld or over shoulder" },
    ],
    sizes: [{ label: "One Size", inStock: true }],
    measurements: [{ size: "One Size", chestCm: 27, lengthCm: 13, shoulderCm: 5 }],
  },
  {
    id: "mm-12",
    slug: "architectural-woven-atelier-tote",
    name: "Architectural Leather Tote",
    category: "leather",
    categoryLabel: "Florentine leather",
    price: 840,
    fabricWeight: "Structured Italian calfskin",
    shortSpec: "Upright daily tote sized for a 14-inch laptop",
    description:
      "A clean, self-standing daily tote crafted from supple cognac leather with reinforced handles and a matching zippered inner pouch for travel or studio days.",
    composition: "Full-grain Italian calfskin with matching zip inner folio",
    origin: "Crafted outside Florence, Italy",
    fitNotes: "Fits a 14-inch laptop, notebook, cosmetic pouch, and travel scarf.",
    careInstructions: "Condition lightly once per year with neutral leather balm.",
    shippingNote: "Complimentary courier delivery and 5-year hardware care",
    rating: 4.9,
    reviewCount: 31,
    image: "/images/mare-bag-tote.jpg",
    imagePos: "object-center",
    imageAlt: "Structured cognac Italian leather architectural tote bag",
    pairWithSlug: "mongolian-cashmere-crewneck",
    colors: [
      { name: "Warm Camel", hex: "#B99164" },
      { name: "Espresso", hex: "#281D19" },
    ],
    editions: [
      { id: "unlined-folio", label: "Includes matching zip pouch", upcharge: 0, note: "Snap-tethered inner pouch" },
    ],
    sizes: [{ label: "One Size", inStock: true }],
    measurements: [{ size: "One Size", chestCm: 42, lengthCm: 34, shoulderCm: 14 }],
  },
];

// Dedicated unique editorial photos strictly for Runway Looks (zero overlap with product cards)
export const RUNWAY_LOOKS: RunwayLook[] = [
  {
    id: "look-arcade",
    lookLabel: "Look One",
    title: "Brera Arcade Evening",
    chapter: "Milan Evening",
    caption: "Fluid champagne silk layered under a sharp dark blazer with a slim evening clutch.",
    image: "/images/mare-look-arcade.jpg",
    productSlugs: ["como-bias-silk-slip-dress", "espresso-silk-lapel-smoking-blazer", "east-west-calfskin-evening-clutch"],
  },
  {
    id: "look-window",
    lookLabel: "Look Two",
    title: "Morning Window Layering",
    chapter: "Daytime Cashmere",
    caption: "Featherlight oatmeal cashmere tucked into flowing ivory palazzo trousers with our structured tote.",
    image: "/images/mare-look-window.jpg",
    productSlugs: ["mongolian-cashmere-crewneck", "fluid-high-waist-palazzo-trouser", "architectural-woven-atelier-tote"],
  },
  {
    id: "look-courtyard",
    lookLabel: "Look Three",
    title: "Sunlit Courtyard Silk",
    chapter: "Lake Como Silk",
    caption: "Luminous champagne silk paired easily with warm camel outerwear for late afternoon into dinner.",
    image: "/images/mare-look-courtyard.jpg",
    productSlugs: ["como-bias-silk-slip-dress", "brera-double-breasted-wool-coat", "firenze-structured-saddle-bag"],
  },
  {
    id: "look-palazzo",
    lookLabel: "Look Four",
    title: "Palazzo Evening Tailoring",
    chapter: "Milan Tailoring",
    caption: "Deep Venetian red structured tailoring balanced cleanly over wide ivory trousers.",
    image: "/images/mare-hero-02.jpg",
    productSlugs: ["venetian-draped-satin-midi", "fluid-high-waist-palazzo-trouser", "east-west-calfskin-evening-clutch"],
  },
];

export const SALON_FIT_NOTES: SalonFitNote[] = [
  {
    id: "sfn-1",
    author: "Elena R.",
    city: "Milan",
    productSlug: "como-bias-silk-slip-dress",
    productName: "Como Silk Slip Dress",
    sizeBought: "Size S (170 cm)",
    fitScale: "Fluid Drape",
    quote:
      "The silk glides smoothly over the hips without needing shapewear, and the champagne shade stays completely opaque in daylight.",
  },
  {
    id: "sfn-2",
    author: "Giulia V.",
    city: "London",
    productSlug: "brera-double-breasted-wool-coat",
    productName: "Brera Double-Breasted Coat",
    sizeBought: "Size XS (Normally S)",
    fitScale: "Fluid Drape",
    quote:
      "The wool feels warm and substantial yet light on the shoulders. Layers easily over thick winter cashmere sweaters.",
  },
  {
    id: "sfn-3",
    author: "Camilla B.",
    city: "New York",
    productSlug: "espresso-silk-lapel-smoking-blazer",
    productName: "Espresso Silk-Lapel Blazer",
    sizeBought: "Size M (175 cm)",
    fitScale: "Tailored Slim",
    quote:
      "Holds a crisp shoulder line right over the black silk-cashmere turtleneck and unpacks from a suitcase without creasing.",
  },
];

export const ALL_SIZES = ["XS", "S", "M", "L", "XL", "One Size"];

export const ALL_COLORS: ProductColor[] = [
  { name: "Champagne Ivory", hex: "#EFE4D2" },
  { name: "Warm Camel", hex: "#B99164" },
  { name: "Venetian Oxblood", hex: "#5A1222" },
  { name: "Cypress Emerald", hex: "#10261D" },
  { name: "Espresso", hex: "#281D19" },
  { name: "Obsidian Silk", hex: "#1B1411" },
];

export function formatMoney(amount: number): string {
  return `$${amount.toLocaleString("en-US")}`;
}

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getCategoryBySlug(slug: string) {
  return CATEGORIES.find((c) => c.slug === slug);
}
