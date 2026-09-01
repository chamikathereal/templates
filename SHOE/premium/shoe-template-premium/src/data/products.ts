export interface Product {
  id: string;
  name: string;          // e.g. "Aurora Runner", "Cloudwalk Slip-On"
  brand: string;         // e.g. "Solstice", "Northline", "Petal & Co."
  category: "Running" | "Casual" | "Sandals" | "Boots" | "Kids";
  price: number;
  originalPrice?: number;// for "on sale" badge
  colors: string[];
  sizes: number[];
  images: string[];      // High quality curated shoe photography
  rating: number;
  reviewsCount: number;
  isNew?: boolean;
  isBestSeller?: boolean;
  description: string;
  features?: string[];
}

export const PRODUCTS: Product[] = [
  {
    id: "sol-001",
    name: "Aurora Foam Runner",
    brand: "Solstice",
    category: "Running",
    price: 138,
    originalPrice: 165,
    colors: ["Terracotta", "Oatmeal", "Sage", "Charcoal"],
    sizes: [37, 38, 39, 40, 41, 42, 43, 44],
    images: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?auto=format&fit=crop&w=1000&q=80"
    ],
    rating: 4.9,
    reviewsCount: 142,
    isNew: true,
    isBestSeller: true,
    description: "Engineered with responsive cloud-foam cushioning and breathable bio-knit yarn, the Aurora Foam Runner is crafted for both morning runs and effortless all-day stride.",
    features: [
      "Proprietary Bio-Foam™ rebound sole",
      "Zero-friction knit upper made with organic fibers",
      "Reinforced heel collar with memory foam cushioning",
      "Ultra-lightweight build: only 210g"
    ]
  },
  {
    id: "sol-002",
    name: "Cloudwalk Linen Slip-On",
    brand: "Petal & Co.",
    category: "Casual",
    price: 94,
    colors: ["Warm Sand", "Clay Rose", "Olive Dust"],
    sizes: [36, 37, 38, 39, 40, 41, 42],
    images: [
      "https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=1000&q=80"
    ],
    rating: 4.8,
    reviewsCount: 89,
    isBestSeller: true,
    description: "An effortless slip-on made of softened organic linen and cushioned cork footbeds that mold naturally to your feet over time.",
    features: [
      "Natural cork and latex shock-absorbing insole",
      "Breathable washed flax linen upper",
      "Elastic lateral gussets for simple slide-in fit",
      "Grippy recycled rubber tread"
    ]
  },
  {
    id: "sol-003",
    name: "Solstice Coastline Slide",
    brand: "Solstice",
    category: "Sandals",
    price: 68,
    originalPrice: 85,
    colors: ["Terracotta", "Espresso", "Bone"],
    sizes: [36, 37, 38, 39, 40, 41, 42, 43],
    images: [
      "https://images.unsplash.com/photo-1603808033192-082d6919d3e1?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=1000&q=80"
    ],
    rating: 4.7,
    reviewsCount: 63,
    isNew: false,
    isBestSeller: true,
    description: "A minimalist contoured leather slide with double-strap buckle details, bringing breezy coastal charm to city strolls.",
    features: [
      "Hand-burnished vegetable-tanned leather straps",
      "Anatomical arch support contouring",
      "Rust-proof brass buckle hardware",
      "Non-slip wave patterned sole"
    ]
  },
  {
    id: "sol-004",
    name: "Ridgeport Heritage Boot",
    brand: "Northline",
    category: "Boots",
    price: 185,
    originalPrice: 220,
    colors: ["Mocha Amber", "Charcoal Slate", "Raw Tan"],
    sizes: [39, 40, 41, 42, 43, 44, 45],
    images: [
      "https://images.unsplash.com/photo-1520639888713-7851133b1ed0?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?auto=format&fit=crop&w=1000&q=80"
    ],
    rating: 4.9,
    reviewsCount: 110,
    isBestSeller: true,
    description: "Rugged durability meets timeless elegance. Handcrafted full-grain oiled nubuck boot built with Goodyear welt construction.",
    features: [
      "Goodyear welt construction for lifetime resoleability",
      "Water-resistant oiled full-grain leather",
      "Vibram® lug outsole for steady traction in all weather",
      "Antimicrobial moisture-wicking wool lining"
    ]
  },
  {
    id: "sol-005",
    name: "Little Wanderer Junior",
    brand: "Petal & Co.",
    category: "Kids",
    price: 52,
    colors: ["Peach Sherbet", "Sky Blue", "Honey Yellow"],
    sizes: [28, 29, 30, 31, 32, 33, 34, 35],
    images: [
      "https://images.unsplash.com/photo-1514989940723-e8e51635b782?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1507464098880-e367bc5d2c08?auto=format&fit=crop&w=1000&q=80"
    ],
    rating: 4.8,
    reviewsCount: 45,
    isNew: true,
    description: "Playproof, ultra-comfy kicks made for young explorers with easy velcro straps, rounded toe protection, and non-marking soles.",
    features: [
      "Double velcro strap for independence and snug fit",
      "Reinforced protective rubber toe bumper",
      "Washable cushioned footbed",
      "Reflective heel tab for evening visibility"
    ]
  },
  {
    id: "sol-006",
    name: "AeroPulse Tempo Trainer",
    brand: "Solstice",
    category: "Running",
    price: 155,
    colors: ["Citrus Glow", "Frost White", "Midnight Slate"],
    sizes: [38, 39, 40, 41, 42, 43, 44, 45],
    images: [
      "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?auto=format&fit=crop&w=1000&q=80"
    ],
    rating: 4.9,
    reviewsCount: 98,
    isNew: true,
    description: "High-cadence performance runner with carbon-infused propulsion plate and breathable aerated monomesh.",
    features: [
      "Dual-density energy return midsole",
      "Embedded carbon propulsion plate",
      "Grip-compound engineered road outsole",
      "Glove-like anatomical collar"
    ]
  },
  {
    id: "sol-007",
    name: "Haven Suede Loafer",
    brand: "Solstice",
    category: "Casual",
    price: 128,
    originalPrice: 150,
    colors: ["Warm Tan", "Forest Green", "Espresso"],
    sizes: [38, 39, 40, 41, 42, 43, 44],
    images: [
      "https://images.unsplash.com/photo-1533867617858-e7b97e060509?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?auto=format&fit=crop&w=1000&q=80"
    ],
    rating: 4.6,
    reviewsCount: 54,
    description: "Italian water-resistant split suede loafer with flexible rubber driving sole. Seamlessly dresses up or relaxes down.",
    features: [
      "Water-repellent velvety split suede",
      "Padded leather insole with memory arch pad",
      "Segmented driving shoe rubber pods",
      "Hand-stitched moccasin toe seam"
    ]
  },
  {
    id: "sol-008",
    name: "Tidepool Cork Sandal",
    brand: "Northline",
    category: "Sandals",
    price: 82,
    colors: ["Olive", "Toffee", "Stone Grey"],
    sizes: [37, 38, 39, 40, 41, 42, 43, 44],
    images: [
      "https://images.unsplash.com/photo-1596704017254-9b121068fb31?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1603808033192-082d6919d3e1?auto=format&fit=crop&w=1000&q=80"
    ],
    rating: 4.8,
    reviewsCount: 77,
    description: "Everyday dual-strap comfort sandal featuring natural cork footbed lined with plush suede and adjustable oiled nubuck straps.",
    features: [
      "100% genuine cork footbed with deep heel cup",
      "Soft brushed microfiber lining",
      "Lightweight shock absorbing EVA sole",
      "Dual corrosion-resistant buckles"
    ]
  },
  {
    id: "sol-009",
    name: "Kinsale Chelsea Boot",
    brand: "Northline",
    category: "Boots",
    price: 195,
    colors: ["Chestnut", "Pitch Black"],
    sizes: [39, 40, 41, 42, 43, 44, 45],
    images: [
      "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1520639888713-7851133b1ed0?auto=format&fit=crop&w=1000&q=80"
    ],
    rating: 4.9,
    reviewsCount: 132,
    isBestSeller: true,
    description: "An iconic Chelsea silhouette crafted with weatherproof pull-up leather, twin stretch elastic panels, and leather pull tabs.",
    features: [
      "Weather-treated full grain leather",
      "Heavy-duty elastic goring for easy on-and-off",
      "Flexible Goodyear welt with storm welt detail",
      "Ortholite® eco-comfort footbed"
    ]
  },
  {
    id: "sol-010",
    name: "Mini Dash Sprout Sneaker",
    brand: "Petal & Co.",
    category: "Kids",
    price: 48,
    originalPrice: 60,
    colors: ["Lavender Cream", "Mint Green", "Sunny Amber"],
    sizes: [26, 27, 28, 29, 30, 31, 32],
    images: [
      "https://images.unsplash.com/photo-1507464098880-e367bc5d2c08?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1514989940723-e8e51635b782?auto=format&fit=crop&w=1000&q=80"
    ],
    rating: 4.7,
    reviewsCount: 38,
    isNew: true,
    description: "Flexible featherlight kids runner designed to nurture natural foot development with roomy toe boxes and non-slip traction.",
    features: [
      "Natural foot-shape toe box",
      "Machine-washable mesh upper",
      "No-tie elastic bungee laces with top strap",
      "Featherlight foam outsole"
    ]
  },
  {
    id: "sol-011",
    name: "Serena Platform Mule",
    brand: "Petal & Co.",
    category: "Casual",
    price: 115,
    colors: ["Buttercream", "Burnt Sienna", "Onyx"],
    sizes: [36, 37, 38, 39, 40, 41],
    images: [
      "https://images.unsplash.com/photo-1595341888016-a392ef81b7de?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&w=1000&q=80"
    ],
    rating: 4.8,
    reviewsCount: 51,
    isNew: true,
    description: "Modern architectural mule with a sculpted wooden platform wedge, cushioned leather upper, and soft squared toe.",
    features: [
      "Solid beechwood platform with rubber sole pad",
      "Padded leather upper with subtle artisanal stitching",
      "2-inch gentle elevation with ergonomic pitch",
      "Supple lambskin lining"
    ]
  },
  {
    id: "sol-012",
    name: "Sierra Trekker Trail Boot",
    brand: "Northline",
    category: "Boots",
    price: 210,
    originalPrice: 245,
    colors: ["Moss Earth", "Granite Charcoal"],
    sizes: [40, 41, 42, 43, 44, 45, 46],
    images: [
      "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1520639888713-7851133b1ed0?auto=format&fit=crop&w=1000&q=80"
    ],
    rating: 4.9,
    reviewsCount: 84,
    description: "All-terrain waterproof hiking boot built with Cordura® ballistics, nubuck leather overlays, and multi-directional grip lugs.",
    features: [
      "HydroGuard® waterproof breathable membrane",
      "Vibram Megagrip rubber compound",
      "TPU shank for torsion stability on rocky terrain",
      "Padded tongue with gusset seal against debris"
    ]
  },
  {
    id: "sol-013",
    name: "Zenith Flow Minimalist",
    brand: "Solstice",
    category: "Running",
    price: 125,
    colors: ["Pure Sand", "Dusk Rose", "Carbon"],
    sizes: [37, 38, 39, 40, 41, 42, 43, 44],
    images: [
      "https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1000&q=80"
    ],
    rating: 4.8,
    reviewsCount: 92,
    isBestSeller: false,
    description: "Zero-drop barefoot-inspired training sneaker providing natural grounding, flexible mobility, and balanced posture.",
    features: [
      "Zero-drop sole profile for natural alignment",
      "Wide foot-shaped toe box",
      "Puncture-resistant flexible sole (4mm thickness)",
      "Recycled ocean plastic knit construction"
    ]
  },
  {
    id: "sol-014",
    name: "Sunseeker Strappy Espadrille",
    brand: "Petal & Co.",
    category: "Sandals",
    price: 88,
    colors: ["Warm Terracotta", "Natural Jute", "Midnight"],
    sizes: [36, 37, 38, 39, 40, 41],
    images: [
      "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1603808033192-082d6919d3e1?auto=format&fit=crop&w=1000&q=80"
    ],
    rating: 4.7,
    reviewsCount: 42,
    isNew: true,
    description: "Authentic Spanish jute wedge espadrille with soft crossover cotton canvas ankle ribbons and padded footbed.",
    features: [
      "Traditional hand-braided natural jute rope",
      "Woven heel counter with tie-up ribbon ribbons",
      "Latex padded insole under canvas lining",
      "Durable vulcanized natural rubber bottom"
    ]
  }
];

export const CATEGORIES = [
  {
    name: "Running",
    slug: "Running",
    description: "Lightweight, responsive cushioning for your daily strides",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80",
    itemCount: "4 Models"
  },
  {
    name: "Casual",
    slug: "Casual",
    description: "Soft linens, everyday loafers & modern mules for effortless living",
    image: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&w=800&q=80",
    itemCount: "3 Models"
  },
  {
    name: "Sandals",
    slug: "Sandals",
    description: "Breezy leather slides & contoured cork sandals for sunlit days",
    image: "https://images.unsplash.com/photo-1603808033192-082d6919d3e1?auto=format&fit=crop&w=800&q=80",
    itemCount: "3 Models"
  },
  {
    name: "Boots",
    slug: "Boots",
    description: "Handcrafted heritage leather & all-weather trail companions",
    image: "https://images.unsplash.com/photo-1520639888713-7851133b1ed0?auto=format&fit=crop&w=800&q=80",
    itemCount: "3 Models"
  },
  {
    name: "Kids",
    slug: "Kids",
    description: "Playproof, featherlight favorites engineered for little wonders",
    image: "https://images.unsplash.com/photo-1514989940723-e8e51635b782?auto=format&fit=crop&w=800&q=80",
    itemCount: "2 Models"
  }
];

export const BRANDS = ["Solstice", "Northline", "Petal & Co."];
