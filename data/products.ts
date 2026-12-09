export type ProductCategory =
  | "Pouches"
  | "Home Decor"
  | "Coin Bag"
  | "Keychains";

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: ProductCategory;
  price: number;
  image: string;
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
    id: "sa-pouch-cobalt-mint",
    slug: "cobalt-mint-pearl-pouch",
    name: "Cobalt & Mint Pearl Pouch",
    category: "Pouches",
    price: 450,
    image: "/products/pouch-cobalt-mint.png",
    shortDescription:
      "Hand-crocheted cobalt blue and mint striped zipper pouch accented with a pearl-centered floral motif.",
    details:
      "Soft yarn · Smooth cream top zipper · Ideal for stationery, sunglasses, makeup, or travel cords.",
  },
  {
    id: "sa-pouch-sunshine-daisy",
    slug: "sunshine-daisy-pouch",
    name: "Sunshine Daisy Pouch",
    category: "Pouches",
    price: 420,
    image: "/products/pouch-sunshine-daisy.png",
    shortDescription:
      "Warm marigold yellow and ivory striped crochet pouch finished with a raised puff-stitch white daisy applique.",
    details:
      "Hand-stitched puff daisy · Smooth cream top zipper · Lightweight and cushioned for everyday essentials.",
  },
  {
    id: "sa-pouch-crimson-cream",
    slug: "crimson-cream-pearl-pouch",
    name: "Crimson & Cream Pearl Pouch",
    category: "Pouches",
    price: 450,
    image: "/products/pouch-crimson-cream.png",
    shortDescription:
      "Deep cherry-red and cream striped crochet pouch topped with a five-pearl rosette detail.",
    details:
      "Sturdy crochet stitchwork · Smooth top zipper · Great for daily accessories or gifting.",
  },
  {
    id: "sa-pouch-rose-blush",
    slug: "rose-blush-pearl-pouch",
    name: "Rose & Blush Pearl Pouch",
    category: "Pouches",
    price: 450,
    image: "/products/pouch-rose-blush.png",
    shortDescription:
      "Vibrant berry-rose and soft blush striped crochet pouch featuring a hand-beaded pearl flower accent.",
    details:
      "Soft tactile yarn · Top zip closure · Fits phones, cosmetics, or small everyday keepsakes.",
  },
  {
    id: "sa-pouch-pastel-bow",
    slug: "pastel-pink-bow-pouch",
    name: "Pastel Pink Bow Pouch",
    category: "Pouches",
    price: 420,
    image: "/products/pouch-pastel-bow.png",
    shortDescription:
      "Delicate baby-pink and cream striped crochet pouch adorned with a handmade crochet ribbon bow.",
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
    price: 480,
    image: "/products/decor-rose-unfolded-pot.png",
    images: [
      "/products/decor-rose-unfolded-pot.png",
      "/products/decor-rose-hand-pot.png",
      "/products/decor-rose-potted.png",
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
    price: 220,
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
    price: 380,
    image: "/products/decor-shubh-labh.png",
    shortDescription:
      "Festive pair of hand-stitched yellow and red 'Shubh Labh' door hangings accented with faux pearls and golden ghungroo bells.",
    details:
      "Pair of auspicious wall & doorway hangings · Marigold yellow loops with crimson border · Hand-finished bells.",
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
