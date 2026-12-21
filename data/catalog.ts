export type CategoryKey =
  | "all"
  | "sets"
  | "anarkali"
  | "straight"
  | "dupatta"
  | "festive";

export interface KurtiItem {
  id: string;
  name: string;
  shortTitle: string;
  subtitle: string;
  category: Exclude<CategoryKey, "all">[];
  mood: string;
  price: number;
  originalPrice?: number;
  discountTag?: string;
  fabric: string;
  embroidery: string;
  frontImg: string;
  backImg: string;
  rackImg: string;
  cardColor: string;
  titleColor?: string;
  sizes: string[];
  isFestive?: boolean;
}

export const KURTIS: KurtiItem[] = [
  {
    id: "crimson-sequin",
    name: "Crimson Sequin Chikankari Set",
    shortTitle: "CRIMSON\nSEQUIN",
    subtitle: "Kurta & palazzo with micro-sequin work",
    category: ["sets", "festive"],
    mood: "festive-radiance",
    price: 2699,
    originalPrice: 2999,
    discountTag: "-10%",
    fabric: "Modal Cotton · Crimson Wine",
    embroidery: "Tonal Chikankari & delicate muqaish sequins",
    frontImg: "/images/kurtis/crimson-sequin-front.jpg",
    backImg: "/images/kurtis/crimson-sequin-back.jpg",
    rackImg: "/images/rack/crimson-sequin.png",
    cardColor: "#9E1B2B",
    titleColor: "#FFF5EE",
    sizes: ["36", "38", "40", "42", "44"],
    isFestive: true,
  },
  {
    id: "midnight-black",
    name: "Midnight Black Chikankari Set",
    shortTitle: "MIDNIGHT\nCHIKAN",
    subtitle: "Tonal black-on-black floral needlework",
    category: ["sets", "festive"],
    mood: "chikankari-icons",
    price: 2299,
    originalPrice: 2599,
    discountTag: "-12%",
    fabric: "Viscose Georgette · Obsidian Black",
    embroidery: "Dense jaali & bakhiya floral yoke",
    frontImg: "/images/kurtis/black-front.jpg",
    backImg: "/images/kurtis/black-back.jpg",
    rackImg: "/images/rack/midnight-black.png",
    cardColor: "#241F26",
    titleColor: "#F5E6CA",
    sizes: ["36", "38", "40", "42", "44"],
    isFestive: true,
  },
  {
    id: "rani-scallop",
    name: "Rani Pink Scalloped Anarkali",
    shortTitle: "RANI\nSCALLOP",
    subtitle: "Flared Anarkali with cutwork V-neck & stole",
    category: ["anarkali", "festive"],
    mood: "scalloped-anarkalis",
    price: 2899,
    originalPrice: 3299,
    discountTag: "-12%",
    fabric: "Pure Mulmul Cotton · Rani Magenta",
    embroidery: "Scalloped neckline & all-over tonal motif",
    frontImg: "/images/kurtis/rani-pink-front.jpg",
    backImg: "/images/kurtis/pastel-pink-back.jpg",
    rackImg: "/images/rack/rani-scallop.png",
    cardColor: "#C81859",
    titleColor: "#FFF6FA",
    sizes: ["36", "38", "40", "42", "44"],
    isFestive: true,
  },
  {
    id: "mustard-gold",
    name: "Sunlit Mustard Kurti & Palazzo",
    shortTitle: "SUNLIT\nMUSTARD",
    subtitle: "Haldi-ready kurta paired with ivory chikan pants",
    category: ["sets", "straight"],
    mood: "sunlit-cottons",
    price: 1899,
    fabric: "Breathable Cambric Cotton · Marigold",
    embroidery: "Classic phanda & keel kangan yoke",
    frontImg: "/images/kurtis/mustard-front.jpg",
    backImg: "/images/kurtis/mustard-back.jpg",
    rackImg: "/images/rack/mustard-gold.png",
    cardColor: "#E5A024",
    titleColor: "#1F140A",
    sizes: ["36", "38", "40", "42", "44"],
    isFestive: true,
  },
  {
    id: "rust-heritage",
    name: "Rust Maroon Dupatta Ensemble",
    shortTitle: "RUST\nHERITAGE",
    subtitle: "Three-piece kurta, palazzo & tasselled dupatta",
    category: ["sets", "dupatta", "festive"],
    mood: "festive-radiance",
    price: 2799,
    originalPrice: 3100,
    discountTag: "-10%",
    fabric: "Rayon Slub · Terracotta Maroon",
    embroidery: "Hand-embroidered kurta with lace-edged dupatta",
    frontImg: "/images/kurtis/rust-dupatta-front.jpg",
    backImg: "/images/kurtis/rust-dupatta-back.jpg",
    rackImg: "/images/rack/rust-heritage.png",
    cardColor: "#8C2D22",
    titleColor: "#FDF3EC",
    sizes: ["36", "38", "40", "42", "44"],
    isFestive: true,
  },
  {
    id: "lavender-mist",
    name: "Lavender Mist Dupatta Set",
    shortTitle: "LAVENDER\nMIST",
    subtitle: "Soft lilac three-piece Chikankari set",
    category: ["sets", "dupatta"],
    mood: "pastel-archive",
    price: 2599,
    fabric: "Soft Modal · Pastel Lilac",
    embroidery: "Delicate bootis & crochet-trim dupatta",
    frontImg: "/images/kurtis/lavender-dupatta-front.jpg",
    backImg: "/images/kurtis/violet-back.jpg",
    rackImg: "/images/rack/lavender-mist.png",
    cardColor: "#754AA3",
    titleColor: "#FAF5FF",
    sizes: ["36", "38", "40", "42", "44"],
    isFestive: true,
  },
  {
    id: "wine-anarkali",
    name: "Deep Wine Scalloped Anarkali",
    shortTitle: "WINE\nANARKALI",
    subtitle: "Floor-grazing cutwork hem & choker stole",
    category: ["anarkali", "festive"],
    mood: "scalloped-anarkalis",
    price: 2999,
    originalPrice: 3499,
    discountTag: "-14%",
    fabric: "Crushed Mul Cotton · Deep Maroon",
    embroidery: "Artisan scallop border & paisley Chikankari",
    frontImg: "/images/kurtis/wine-scallop-front.jpg",
    backImg: "/images/kurtis/crimson-sequin-back.jpg",
    rackImg: "/images/rack/wine-anarkali.png",
    cardColor: "#6B1220",
    titleColor: "#F9E9D0",
    sizes: ["36", "38", "40", "42", "44"],
    isFestive: true,
  },
  {
    id: "cobalt-artisan",
    name: "Royal Cobalt Chikankari Kurta",
    shortTitle: "ROYAL\nCOBALT",
    subtitle: "Rich indigo-blue hand-embroidered neckline",
    category: ["straight"],
    mood: "artisan-details",
    price: 1599,
    fabric: "Pure Soft Cotton · Cobalt Blue",
    embroidery: "Intricate tepchi & shadow-work panel",
    frontImg: "/images/kurtis/cobalt-detail.jpg",
    backImg: "/images/kurtis/black-detail.jpg",
    rackImg: "/images/rack/cobalt-artisan.png",
    cardColor: "#1B468C",
    titleColor: "#F2F7FF",
    sizes: ["36", "38", "40", "42", "44"],
  },
  {
    id: "meadow-lime",
    name: "Meadow Lime Chikankari Kurta",
    shortTitle: "MEADOW\nLIME",
    subtitle: "Fresh pistachio-green straight everyday kurta",
    category: ["straight"],
    mood: "sunlit-cottons",
    price: 1399,
    fabric: "Fine Cotton Voile · Pistachio Lime",
    embroidery: "Framed square yoke & sleeve cuffs",
    frontImg: "/images/kurtis/lime-kurta-front.jpg",
    backImg: "/images/kurtis/mustard-back.jpg",
    rackImg: "/images/rack/meadow-lime.png",
    cardColor: "#5C8A2F",
    titleColor: "#F8FFF2",
    sizes: ["36", "38", "40", "42", "44"],
  },
  {
    id: "blush-pastel",
    name: "Blush Rose Chikankari Set",
    shortTitle: "BLUSH\nROSE",
    subtitle: "Powder-pink embroidered kurta & straight pants",
    category: ["sets", "straight"],
    mood: "pastel-archive",
    price: 2199,
    fabric: "Featherlight Modal · Blush Pink",
    embroidery: "Back floral motif & embroidered trouser hems",
    frontImg: "/images/kurtis/pastel-pink-back.jpg",
    backImg: "/images/kurtis/lavender-dupatta-front.jpg",
    rackImg: "/images/rack/blush-pastel.png",
    cardColor: "#D6779E",
    titleColor: "#FFF5F9",
    sizes: ["36", "38", "40", "42", "44"],
  },
];

export const RACK_CATEGORIES: { key: CategoryKey; label: string }[] = [
  { key: "all", label: "All pieces" },
  { key: "sets", label: "Kurti Sets" },
  { key: "anarkali", label: "Anarkalis" },
  { key: "straight", label: "Everyday Kurtis" },
  { key: "dupatta", label: "Dupatta Sets" },
  { key: "festive", label: "Festive & Sequin" },
];

export interface MoodCard {
  id: string;
  label: string;
  img: string;
  filterKey: CategoryKey;
}

export const MOODS: MoodCard[] = [
  {
    id: "chikankari-icons",
    label: "CHIKANKARI ICONS",
    img: "/images/kurtis/black-front.jpg",
    filterKey: "sets",
  },
  {
    id: "festive-radiance",
    label: "FESTIVE RADIANCE",
    img: "/images/kurtis/crimson-sequin-front.jpg",
    filterKey: "festive",
  },
  {
    id: "scalloped-anarkalis",
    label: "SCALLOPED ANARKALIS",
    img: "/images/kurtis/rani-pink-front.jpg",
    filterKey: "anarkali",
  },
  {
    id: "sunlit-cottons",
    label: "SUNLIT COTTONS",
    img: "/images/kurtis/mustard-front.jpg",
    filterKey: "straight",
  },
  {
    id: "pastel-archive",
    label: "PASTEL ARCHIVE",
    img: "/images/kurtis/lavender-dupatta-front.jpg",
    filterKey: "dupatta",
  },
  {
    id: "artisan-details",
    label: "ARTISAN DETAILS",
    img: "/images/kurtis/cobalt-detail.jpg",
    filterKey: "all",
  },
];

export interface LookPiece {
  id: string;
  brandTag: string;
  name: string;
  price: number;
  img: string;
  size?: string;
}

export interface StyledLook {
  id: string;
  title: string;
  subtitle: string;
  modelImg: string;
  pieces: LookPiece[];
}

export const TRY_LOOKS: StyledLook[] = [
  {
    id: "look-crimson",
    title: "Crimson Sequin Soirée",
    subtitle: "Festive Chikankari kurta & palazzo set",
    modelImg: "/images/kurtis/crimson-sequin-front.jpg",
    pieces: [
      {
        id: "crimson-sequin-kurta",
        brandTag: "KURTI COLLECTION · KURTA",
        name: "Crimson Sequin Chikankari Kurta",
        price: 1899,
        img: "/images/kurtis/crimson-sequin-front.jpg",
        size: "38",
      },
      {
        id: "crimson-palazzo",
        brandTag: "KURTI COLLECTION · PALAZZO",
        name: "Crimson Embroidered Wide Palazzo",
        price: 899,
        img: "/images/kurtis/crimson-sequin-back.jpg",
        size: "38",
      },
      {
        id: "silver-jhumkas",
        brandTag: "STYLING · JHUMKAS",
        name: "Oxidised Temple Tiered Jhumkas",
        price: 499,
        img: "/images/kurtis/black-detail.jpg",
      },
      {
        id: "velvet-heels",
        brandTag: "STYLING · FOOTWEAR",
        name: "Midnight Minimal Block Sandals",
        price: 999,
        img: "/images/kurtis/crimson-sequin-back.jpg",
      },
    ],
  },
  {
    id: "look-black",
    title: "Midnight Potli Edit",
    subtitle: "Obsidian black Chikankari with tribal silver",
    modelImg: "/images/kurtis/black-front.jpg",
    pieces: [
      {
        id: "midnight-black-kurta",
        brandTag: "KURTI COLLECTION · KURTA",
        name: "Midnight Black Chikankari Kurta",
        price: 1699,
        img: "/images/kurtis/black-front.jpg",
        size: "38",
      },
      {
        id: "midnight-palazzo",
        brandTag: "KURTI COLLECTION · PALAZZO",
        name: "Black Embroidered Chikankari Palazzo",
        price: 799,
        img: "/images/kurtis/black-back.jpg",
        size: "38",
      },
      {
        id: "crimson-coin-clutch",
        brandTag: "STYLING · POTLI CLUTCH",
        name: "Maroon Zari Coin-Border Clutch",
        price: 749,
        img: "/images/kurtis/black-detail.jpg",
      },
      {
        id: "silver-choker",
        brandTag: "STYLING · CHOKER",
        name: "Antique Silver Beaded Hasli Choker",
        price: 599,
        img: "/images/kurtis/cobalt-detail.jpg",
      },
    ],
  },
  {
    id: "look-rust",
    title: "Terracotta Heritage Set",
    subtitle: "Three-piece kurta, palazzo & tasselled dupatta",
    modelImg: "/images/kurtis/rust-dupatta-front.jpg",
    pieces: [
      {
        id: "rust-kurta",
        brandTag: "KURTI COLLECTION · KURTA",
        name: "Rust Maroon Chikankari Kurta",
        price: 1799,
        img: "/images/kurtis/rust-dupatta-front.jpg",
        size: "38",
      },
      {
        id: "rust-dupatta",
        brandTag: "KURTI COLLECTION · DUPATTA",
        name: "Crochet-Tassel Chiffon Dupatta",
        price: 649,
        img: "/images/kurtis/rust-dupatta-back.jpg",
      },
      {
        id: "rust-palazzo",
        brandTag: "KURTI COLLECTION · PALAZZO",
        name: "Terracotta Embroidered Palazzo",
        price: 699,
        img: "/images/kurtis/rust-dupatta-back.jpg",
        size: "38",
      },
      {
        id: "oxidised-bangles",
        brandTag: "STYLING · BANGLES",
        name: "Silver Kada Stack (Set of 6)",
        price: 449,
        img: "/images/kurtis/black-detail.jpg",
      },
    ],
  },
  {
    id: "look-rani",
    title: "Rani Scallop Flare",
    subtitle: "Statement magenta Anarkali with cutwork stole",
    modelImg: "/images/kurtis/rani-pink-front.jpg",
    pieces: [
      {
        id: "rani-anarkali",
        brandTag: "KURTI COLLECTION · ANARKALI",
        name: "Rani Pink Scalloped Chikankari Anarkali",
        price: 2599,
        img: "/images/kurtis/rani-pink-front.jpg",
        size: "38",
      },
      {
        id: "rani-stole",
        brandTag: "KURTI COLLECTION · STOLE",
        name: "Matching Magenta Neck Stole",
        price: 399,
        img: "/images/kurtis/pastel-pink-back.jpg",
      },
      {
        id: "pearl-studs",
        brandTag: "STYLING · EARRINGS",
        name: "Minimal Kundan & Pearl Drops",
        price: 449,
        img: "/images/kurtis/cobalt-detail.jpg",
      },
    ],
  },
  {
    id: "look-mustard",
    title: "Sunlit Haldi Gold",
    subtitle: "Marigold cotton kurta with ivory Chikankari",
    modelImg: "/images/kurtis/mustard-front.jpg",
    pieces: [
      {
        id: "mustard-kurta",
        brandTag: "KURTI COLLECTION · KURTA",
        name: "Sunlit Mustard Chikankari Kurta",
        price: 1399,
        img: "/images/kurtis/mustard-front.jpg",
        size: "38",
      },
      {
        id: "ivory-chikan-palazzo",
        brandTag: "KURTI COLLECTION · PALAZZO",
        name: "Ivory Scalloped Chikankari Palazzo",
        price: 699,
        img: "/images/kurtis/mustard-back.jpg",
        size: "38",
      },
      {
        id: "gold-bangles",
        brandTag: "STYLING · BANGLES",
        name: "Brushed Gold Matte Kada Set",
        price: 499,
        img: "/images/kurtis/mustard-front.jpg",
      },
      {
        id: "mustard-juttis",
        brandTag: "STYLING · JUTTIS",
        name: "Embroidered Mustard Silk Juttis",
        price: 899,
        img: "/images/kurtis/mustard-front.jpg",
      },
    ],
  },
  {
    id: "look-lavender",
    title: "Lavender Courtyard",
    subtitle: "Pastel lilac three-piece with ivory lace edge",
    modelImg: "/images/kurtis/lavender-dupatta-front.jpg",
    pieces: [
      {
        id: "lavender-kurta",
        brandTag: "KURTI COLLECTION · KURTA",
        name: "Lavender Mist Chikankari Kurta",
        price: 1699,
        img: "/images/kurtis/lavender-dupatta-front.jpg",
        size: "38",
      },
      {
        id: "lavender-dupatta",
        brandTag: "KURTI COLLECTION · DUPATTA",
        name: "Ivory-Fringe Lilac Dupatta",
        price: 599,
        img: "/images/kurtis/violet-back.jpg",
      },
      {
        id: "lavender-palazzo",
        brandTag: "KURTI COLLECTION · PALAZZO",
        name: "Pastel Lilac Embroidered Palazzo",
        price: 699,
        img: "/images/kurtis/violet-back.jpg",
        size: "38",
      },
      {
        id: "silver-choker-2",
        brandTag: "STYLING · CHOKER",
        name: "Mirror-Work Tribal Choker",
        price: 549,
        img: "/images/kurtis/black-detail.jpg",
      },
    ],
  },
  {
    id: "look-wine",
    title: "Deep Wine Anarkali",
    subtitle: "Evening scalloped silhouette with tonal embroidery",
    modelImg: "/images/kurtis/wine-scallop-front.jpg",
    pieces: [
      {
        id: "wine-anarkali-piece",
        brandTag: "KURTI COLLECTION · ANARKALI",
        name: "Deep Wine Scalloped Anarkali",
        price: 2699,
        img: "/images/kurtis/wine-scallop-front.jpg",
        size: "38",
      },
      {
        id: "wine-stole",
        brandTag: "KURTI COLLECTION · STOLE",
        name: "Deep Maroon Choker Drape Stole",
        price: 399,
        img: "/images/kurtis/crimson-sequin-back.jpg",
      },
      {
        id: "antique-chandbalis",
        brandTag: "STYLING · EARRINGS",
        name: "Wine & Antique Gold Chandbalis",
        price: 599,
        img: "/images/kurtis/cobalt-detail.jpg",
      },
    ],
  },
];

export interface MuseReel {
  id: string;
  number: string;
  duration: string;
  fabric: string;
  title: string;
  location: string;
  video: string;
  poster: string;
  linkedKurtiId: string;
}

export const MUSE_REELS: MuseReel[] = [
  {
    id: "reel-01",
    number: "REEL 01",
    duration: "0:08",
    fabric: "MODAL SEQUIN",
    title: "Crimson Sequin",
    location: "Studio Edit · Festive",
    video: "/videos/reel-01.mp4",
    poster: "/images/kurtis/crimson-sequin-front.jpg",
    linkedKurtiId: "crimson-sequin",
  },
  {
    id: "reel-02",
    number: "REEL 02",
    duration: "0:08",
    fabric: "GEORGETTE CHIKANKARI",
    title: "Midnight Black",
    location: "Tonal Threadwork",
    video: "/videos/reel-02.mp4",
    poster: "/images/kurtis/black-front.jpg",
    linkedKurtiId: "midnight-black",
  },
  {
    id: "reel-03",
    number: "REEL 03",
    duration: "0:08",
    fabric: "MULMUL ANARKALI",
    title: "Rani & Wine Scallop",
    location: "Sunlit Courtyard",
    video: "/videos/reel-03.mp4",
    poster: "/images/kurtis/rani-pink-front.jpg",
    linkedKurtiId: "rani-scallop",
  },
  {
    id: "reel-04",
    number: "REEL 04",
    duration: "0:08",
    fabric: "CAMBRIC COTTON",
    title: "Sunlit Mustard",
    location: "Haldi Morning",
    video: "/videos/reel-04.mp4",
    poster: "/images/kurtis/mustard-front.jpg",
    linkedKurtiId: "mustard-gold",
  },
  {
    id: "reel-05",
    number: "REEL 05",
    duration: "0:08",
    fabric: "DUPATTA ENSEMBLE",
    title: "Lavender & Rust",
    location: "Heritage Studio",
    video: "/videos/reel-05.mp4",
    poster: "/images/kurtis/lavender-dupatta-front.jpg",
    linkedKurtiId: "lavender-mist",
  },
];

export const FILM_LEFT_IMAGES = [
  "/images/kurtis/crimson-sequin-front.jpg",
  "/images/kurtis/black-detail.jpg",
  "/images/kurtis/mustard-front.jpg",
  "/images/kurtis/pastel-pink-back.jpg",
  "/images/kurtis/lime-kurta-front.jpg",
];

export const FILM_RIGHT_IMAGES = [
  "/images/kurtis/rani-pink-front.jpg",
  "/images/kurtis/cobalt-detail.jpg",
  "/images/kurtis/lavender-dupatta-front.jpg",
  "/images/kurtis/rust-dupatta-front.jpg",
  "/images/kurtis/wine-scallop-front.jpg",
];
