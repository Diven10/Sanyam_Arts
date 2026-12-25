export type ProductCategory =
  | "Pouches"
  | "Home Decor"
  | "Coin Bag"
  | "Keychains";

export interface ColorVariant {
  id: string;
  name: string;
  swatch: string;
  secondarySwatch?: string;
  image: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: ProductCategory;
  price: number;
  image: string;
  /** Optional color variants allowing shoppers to switch shades inline */
  colorVariants?: ColorVariant[];
  /** Optional ordered slide gallery shown in cards and quick-view modal */
  images?: string[];
  /** Optional product showcase video path (e.g. "/products/pouch.mp4") */
  video?: string;
  shortDescription: string;
  details: string;
}

export const PRODUCT_CATEGORIES: ReadonlyArray<"All" | ProductCategory> = [
  "All",
  "Pouches",
  "Home Decor",
  "Coin Bag",
  "Keychains",
];

export const products: Product[] = [
  {
    id: "sa-pouch-pearl-rosette",
    slug: "pearl-rosette-pouch",
    name: "Pearl Rosette Pouch",
    category: "Pouches",
    price: 180,
    image: "/products/pouch-rose-blush.png",
    colorVariants: [
      {
        id: "rose-blush",
        name: "Rose & Blush",
        swatch: "#E13C6C",
        secondarySwatch: "#F8BBD0",
        image: "/products/pouch-rose-blush.png",
      },
      {
        id: "crimson-cream",
        name: "Crimson & Cream",
        swatch: "#8B1E2B",
        secondarySwatch: "#F3ECE0",
        image: "/products/pouch-crimson-cream.png",
      },
      {
        id: "emerald-white",
        name: "Emerald & White",
        swatch: "#16A34A",
        secondarySwatch: "#F7F7F5",
        image: "/products/pouch-emerald-white.png",
      },
      {
        id: "cobalt-mint",
        name: "Cobalt & Mint",
        swatch: "#1D4ED8",
        secondarySwatch: "#6EE7D8",
        image: "/products/pouch-cobalt-mint.png",
      },
    ],
    shortDescription:
      "Hand-crocheted striped zipper pouch finished with a five-pearl rosette motif. Choose your favourite colourway.",
    details:
      "Soft yarn · Smooth top zipper · Ideal for stationery, sunglasses, makeup, or travel cords.",
  },
  {
    id: "sa-pouch-flower-applique",
    slug: "flower-applique-pouch",
    name: "Flower Applique Pouch",
    category: "Pouches",
    price: 180,
    image: "/products/pouch-aqua-flower.png",
    colorVariants: [
      {
        id: "aqua-cream",
        name: "Aqua & Cream",
        swatch: "#67D5D2",
        secondarySwatch: "#F6F3EB",
        image: "/products/pouch-aqua-flower.png",
      },
      {
        id: "sunshine-daisy",
        name: "Sunshine Daisy",
        swatch: "#F5B81D",
        secondarySwatch: "#FAF7F0",
        image: "/products/pouch-sunshine-daisy.png",
      },
    ],
    shortDescription:
      "Cushioned handmade crochet pouch topped with a dimensional crochet flower applique and smooth zip closure.",
    details:
      "Hand-stitched 3D flower · Smooth cream top zipper · Lightweight and cushioned for everyday essentials.",
  },
  {
    id: "sa-pouch-bow-tie",
    slug: "bow-tie-pouch",
    name: "Bow Tie Pouch",
    category: "Pouches",
    price: 180,
    image: "/products/pouch-pastel-bow.png",
    colorVariants: [
      {
        id: "pastel-pink",
        name: "Pastel Pink",
        swatch: "#F6B1C8",
        secondarySwatch: "#FAF5F0",
        image: "/products/pouch-pastel-bow.png",
      },
    ],
    shortDescription:
      "Delicate striped crochet pouch adorned with a handmade crochet bow tie and smooth top zipper.",
    details:
      "Hand-shaped crochet bow · Smooth top zipper · Soft protective sleeve for pens, skincare, or glasses.",
  },
  {
    id: "sa-decor-crochet-coasters",
    slug: "handcrafted-crochet-coasters",
    name: "Handcrafted Crochet Coasters",
    category: "Home Decor",
    price: 250,
    image: "/products/decor-coasters-pair.png",
    images: [
      "/products/decor-coasters-pair.png",
      "/products/decor-coaster-mug.png",
    ],
    shortDescription:
      "Scalloped hand-crocheted mug coasters in vibrant scarlet, sky blue, and forest green yarn.",
    details:
      "Set of 2 absorbent yarn coasters · Scalloped edge & concentric stitchwork · Protects wooden and glass tables.",
  },
  {
    id: "sa-decor-rose-coaster-pot",
    slug: "foldable-rose-coaster-pot",
    name: "Foldable Rose Coaster & Pot",
    category: "Home Decor",
    price: 150,
    image: "/products/decor-rose-unfolded-pot.png",
    images: [
      "/products/decor-rose-unfolded-pot.png",
      "/products/decor-rose-hand-pot.png",
      "/products/decor-rose-potted.png",
      "/products/decor-rose-video.mp4",
    ],
    shortDescription:
      "Convertible crochet coaster bordered with burgundy rosebuds that folds neatly into a blooming bouquet and mustard knit pot.",
    details:
      "2-in-1 tabletop centerpiece & cup coaster · Includes matching mustard pot · Unfolds flat and rolls back into a rose.",
  },
  {
    id: "sa-keychain-evil-eye",
    slug: "evil-eye-crochet-keychain",
    name: "Evil Eye Crochet Keychain",
    category: "Keychains",
    price: 54,
    image: "/products/keychain-evil-eye.png",
    shortDescription:
      "Hand-crocheted Mediterranean evil eye charm in cobalt, turquoise, white, and jet black on a sturdy keyring.",
    details:
      "Compact double-faced stitchwork · Polished silver split keyring & chain · Ideal for keys, totes, or pouches.",
  },
  {
    id: "sa-decor-shubh-labh",
    slug: "shubh-labh-crochet-hanging",
    name: "Shubh Labh Crochet Hanging",
    category: "Home Decor",
    price: 108,
    image: "/products/decor-shubh-labh.png",
    shortDescription:
      "Festive pair of hand-stitched red and marigold yellow 'Shubh Labh' door hangings accented with white pearl strands and golden filigree bells.",
    details:
      "Pair of auspicious wall & doorway hangings · Crimson puff-petal border with yellow center · Pearl strands & golden bells.",
  },
];

export const WHATSAPP_NUMBER = "917798844000";

export function buildWhatsAppUrl(message?: string): string {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export function formatINR(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}
