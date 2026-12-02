import manifest from "./manifest.json";

export const NAME = "Sayani Ghosh";
export const ROLE = "Graphic & Visual Designer";
export const CITY = "Kolkata";
export const EMAIL = "sayanighosh2801@gmail.com";
// GitHub Pages serves the site under /<repo>; plain <img>/<a> paths need the prefix, Link does not.
const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export const CV_URL = `${BASE}/sites/sayani/Sayani_Ghosh_CV.pdf`;

const WORK = `${BASE}/sites/sayani/work`;

export type Shot = { src: string; thumb: string; w: number; h: number };

type ManifestItem = { file: string; w: number; h: number };

const shots = (slug: string): Shot[] =>
  (manifest as Record<string, ManifestItem[]>)[slug].map((m) => ({
    src: `${WORK}/${slug}/${m.file}`,
    thumb: `${WORK}/${slug}/thumb/${m.file}`,
    w: m.w,
    h: m.h,
  }));

export type Project = {
  slug: string;
  title: string;
  client: string;
  category: string;
  summary: string;
  excerpt: string;
  cover: number;
  coverPosition?: string;
  wide?: boolean;
  images: Shot[];
};

const project = (p: Omit<Project, "images">): Project => ({ ...p, images: shots(p.slug) });

export const projects: Project[] = [
  project({
    slug: "jewellery-banners",
    title: "Silver, softly",
    client: "Silver jewellery brand",
    category: "Web banners",
    excerpt: "Homepage banners for a silver jewellery label. A short line, a quiet photo, and room for the shop button.",
    summary:
      "Five homepage banners for a silver jewellery brand. The brief was gifting, so every banner gets one short line and a lot of breathing room. I kept the type light and let the teal and silver carry the mood. Each banner leaves clear space for the headline and the shop button.",
    cover: 2,
    wide: true,
  }),
  project({
    slug: "bionii-magnesium",
    title: "Bionii Magnesium",
    client: "Bionii",
    category: "E-commerce",
    excerpt: "A six-image listing set for magnesium capsules: pack shot, benefits, the three magnesium forms and dosage.",
    summary:
      "Listing images for Bionii's magnesium capsules. The first image is just the bottle, because that's what people see in a search grid. The later frames answer the questions buyers ask: what kind of magnesium, how much, and when to take it.",
    cover: 4,
  }),
  project({
    slug: "bionii-calcium",
    title: "Bionii Calcium Complete",
    client: "Bionii",
    category: "E-commerce",
    excerpt: "Listing images for a calcium supplement, built to sit next to the magnesium range on the same shelf.",
    summary:
      "The sister set to the magnesium listing. Same teal, same type, different job: calcium is about bones and joints, so the lifestyle shots lean on movement. The ingredient frame breaks a long label into four things you can read at thumbnail size.",
    cover: 2,
  }),
  project({
    slug: "social-campaigns",
    title: "Social campaigns",
    client: "BunnyKnocks, JJ Aabhushan, Styglo, Mary Jo K and others",
    category: "Social media",
    excerpt: "Launch posts, festive creatives and everyday ads for jewellery, cosmetics, stationery, food and wellness brands.",
    summary:
      "A cross-section of the social work I've done at agencies over the last three years. Festive posts, product launches and paid ads, made with marketing teams and revised on their feedback. On the ad sets at We Alll, that testing moved click-through rates from around 1 to 2.7% up to 5 to 8%. The BunnyKnocks posts are the playful end of it: cute stationery, soft colours, lots of characters.",
    cover: 2,
  }),
  project({
    slug: "logo-branding",
    title: "Logos & identities",
    client: "Abar Aranye, Hamraz, Dabriwal, Fragrascent and others",
    category: "Branding",
    excerpt: "Logo systems for small businesses, each shown with colour, type and the mark in use.",
    summary:
      "Logos for a homestay, a saree label, two digital agencies, a logistics company, a fragrance house and a handful of beauty brands. I present every mark the same way: primary and alternate versions, colours, type, then mock-ups, because a logo nobody has seen on a shopping bag or a truck isn't finished yet.",
    cover: 7,
    coverPosition: "50% 0%",
  }),
  project({
    slug: "ui-ux",
    title: "Nitpic, the ad maker",
    client: "Nitpic",
    category: "UI/UX",
    excerpt: "Brand mark and app screens for an ad-making app: splash, onboarding, home and a short qualification form.",
    summary:
      "Nitpic helps small businesses make their own ads, so the app needed to feel friendly rather than technical. I drew the mark (an N that turns into a growth arrow), then designed the splash screen, three onboarding screens, the home screen and the qualification form in Figma.",
    cover: 2,
    wide: true,
  }),
  project({
    slug: "instagram-grids",
    title: "Instagram grids",
    client: "AFS, Aurous Restro Lounge, Topex",
    category: "Social media",
    excerpt: "Multi-post grids that work one tile at a time and as a single picture on the profile.",
    summary:
      "Grids are a small puzzle. Every tile has to make sense alone in someone's feed, and the whole set has to line up when they visit the profile. These are for a clothing label, a restaurant lounge in Jamshedpur and a delivery company.",
    cover: 1,
  }),
  project({
    slug: "printables",
    title: "Print & events",
    client: "Wilson's Club, Onyx, Fragrascent, Aurous",
    category: "Print",
    excerpt: "Hoardings, standees, a menu card, Holi party passes and an event backdrop, all sent to print.",
    summary:
      "The print jobs. A step-and-repeat backdrop, a Holi party campaign for Wilson's Club, a combo menu, outdoor hoardings and in-store standees for a fragrance brand. Print is less forgiving than a screen, so everything here was prepared print-ready, with bleed and CMYK colour.",
    cover: 6,
    coverPosition: "50% 30%",
  }),
  project({
    slug: "photobase-art",
    title: "Vector portraits",
    client: "Personal work",
    category: "Illustration",
    excerpt: "Photo-based vector illustrations, drawn and shaded by hand in Illustrator.",
    summary:
      "Personal pieces. Each one starts from a reference photo and gets rebuilt shape by shape in Illustrator. It's slow work, and a good way to learn how light falls on a face.",
    cover: 1,
  }),
  project({
    slug: "poly-art",
    title: "Low-poly studies",
    client: "Personal work",
    category: "Illustration",
    excerpt: "Portraits and animals made from a few hundred flat triangles.",
    summary:
      "Low-poly studies, made from a few hundred flat triangles each. The trick is picking which edges to keep. Too many and it turns back into a photo, too few and you lose the face.",
    cover: 0,
  }),
];

export const projectBySlug = (slug: string) => projects.find((p) => p.slug === slug);
export const coverOf = (p: Project) => p.images[p.cover];
export const totalPieces = projects.reduce((n, p) => n + p.images.length, 0);

export const featured = ["jewellery-banners", "bionii-magnesium", "social-campaigns", "logo-branding", "ui-ux"].map(
  (slug) => projectBySlug(slug)!,
);

const pick = (slug: string, i: number) => projectBySlug(slug)!.images[i];

export const heroSlides = [
  { shot: pick("jewellery-banners", 2), label: "Silver, softly" },
  { shot: pick("social-campaigns", 10), label: "BunnyKnocks" },
  { shot: pick("jewellery-banners", 0), label: "Silver, softly" },
  { shot: pick("social-campaigns", 11), label: "BunnyKnocks" },
  { shot: pick("jewellery-banners", 3), label: "Silver, softly" },
  { shot: pick("jewellery-banners", 4), label: "Silver, softly" },
];

export const stripShots = [
  pick("social-campaigns", 3),
  pick("social-campaigns", 28),
  pick("bionii-calcium", 0),
  pick("social-campaigns", 24),
  pick("social-campaigns", 16),
  pick("social-campaigns", 40),
  pick("printables", 2),
  pick("social-campaigns", 8),
  pick("bionii-magnesium", 2),
  pick("social-campaigns", 33),
  pick("social-campaigns", 18),
  pick("poly-art", 1),
].map((shot) => ({ shot, slug: shot.src.split("/").at(-2)! }));

export const services = [
  {
    n: "01",
    title: "Ad creatives & social",
    text: "Posts, carousels and ad sets that get tested and changed until they work. At We Alll, my ad creatives moved click-through rates from 1 to 2.7% up to 5 to 8%.",
    tags: "Social posts / Carousels / Ad campaigns",
    image: pick("social-campaigns", 28).thumb,
  },
  {
    n: "02",
    title: "Logos & brand identity",
    text: "Marks, colours and type, plus the mood boards and brand books that keep everyone using them the same way.",
    tags: "Logos / Brand books / Mood boards",
    image: pick("logo-branding", 7).thumb,
  },
  {
    n: "03",
    title: "Website & e-commerce graphics",
    text: "Homepage banners, marketplace listings and web visuals, exported at the right sizes and checked on a phone before they go out.",
    tags: "Web banners / Listing images / Web-ready assets",
    image: pick("bionii-calcium", 3).thumb,
  },
  {
    n: "04",
    title: "Print & events",
    text: "Menus, standees, hoardings, passes and backdrops, prepared with bleed and CMYK so the printer doesn't call me back.",
    tags: "Menus / Standees / Hoardings",
    image: pick("printables", 6).thumb,
  },
];

export const experience = [
  { years: "Nov 2025 — Now", role: "Graphic & Brand Designer", place: "Growth Studioz" },
  { years: "2024 — 2025", role: "Graphic Designer Executive", place: "We Alll" },
  { years: "2023 — 2024", role: "Junior Graphic Designer", place: "Life Digital Solution" },
];

export const clients = [
  "Sreeleathers",
  "BunnyKnocks",
  "JJ Aabhushan",
  "Lakme Academy",
  "Jawed Habib Academy",
  "Aurous",
  "Styglow",
  "The Sonnet",
];

export const tools = "Photoshop, Illustrator, Figma, Canva, XD, Firefly, Magnific, Nano Banana";

export const navItems = [
  { n: "01", label: "Home", href: "/", image: pick("social-campaigns", 24).thumb },
  { n: "02", label: "Works", href: "/works", image: pick("jewellery-banners", 0).thumb },
  { n: "03", label: "About", href: "/#about", image: pick("photobase-art", 1).thumb },
  { n: "04", label: "Contact", href: "/#contact", image: pick("bionii-magnesium", 1).thumb },
  { n: "05", label: "Download CV", href: CV_URL, image: pick("logo-branding", 7).thumb },
];

// Square-ish pieces used as stickers in the intro loader.
export const loaderStickers = [
  pick("social-campaigns", 2),
  pick("bionii-magnesium", 0),
  pick("social-campaigns", 8),
  pick("photobase-art", 0),
  pick("social-campaigns", 13),
  pick("bionii-calcium", 0),
  pick("social-campaigns", 28),
  pick("poly-art", 0),
  pick("social-campaigns", 9),
  pick("printables", 2),
  pick("social-campaigns", 41),
  pick("ui-ux", 0),
  pick("social-campaigns", 20),
  pick("social-campaigns", 33),
  pick("social-campaigns", 5),
  pick("instagram-grids", 1),
].map((s) => s.thumb);
