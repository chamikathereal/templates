export interface Testimonial {
  id: string;
  name: string;
  location: string;
  avatar: string;
  rating: number;
  quote: string;
  shoePurchased: string;
  date: string;
  highlight?: boolean;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t-1",
    name: "Elena Vance",
    location: "Seattle, WA",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80",
    rating: 5,
    quote: "I walk roughly 12,000 steps a day as an architect. The Aurora Foam Runners are by far the most breathable, foot-hugging sneakers I've ever owned. Zero blister break-in period.",
    shoePurchased: "Aurora Foam Runner (Oatmeal)",
    date: "2 weeks ago",
    highlight: true
  },
  {
    id: "t-2",
    name: "Marcus Thorne",
    location: "Austin, TX",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80",
    rating: 5,
    quote: "The ordering via WhatsApp was surprisingly refreshing and personal. The SoleCharm team helped me pick the right Chelsea boot size. Outstanding craft and leather scent!",
    shoePurchased: "Kinsale Chelsea Boot (Chestnut)",
    date: "1 month ago",
    highlight: false
  },
  {
    id: "t-3",
    name: "Clara Beauchamp",
    location: "Montreal, Canada",
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=300&q=80",
    rating: 5,
    quote: "The Cloudwalk Slip-Ons feel like gentle hugs for tired feet. I adore the natural linen aesthetic and warm earth tones. Going to get another pair in Clay Rose.",
    shoePurchased: "Cloudwalk Linen Slip-On (Warm Sand)",
    date: "3 weeks ago",
    highlight: false
  },
  {
    id: "t-4",
    name: "David Kim",
    location: "San Francisco, CA",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80",
    rating: 5,
    quote: "Sierra Trekkers conquered a rainy 14-mile trek in the Cascades with zero dampness or slippage on mossy rocks. Quality that puts luxury outdoor brands to shame.",
    shoePurchased: "Sierra Trekker Trail Boot",
    date: "A month ago",
    highlight: true
  },
  {
    id: "t-5",
    name: "Siobhan Murphy",
    location: "Dublin, Ireland",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&q=80",
    rating: 5,
    quote: "My 6-year-old usually refuses to wear anything stiff, but he puts on the Little Wanderer sneakers all by himself every single morning. Sturdy and cute.",
    shoePurchased: "Little Wanderer Junior (Peach Sherbet)",
    date: "Just now",
    highlight: false
  },
  {
    id: "t-6",
    name: "Julian Alvarez",
    location: "Barcelona, Spain",
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=300&q=80",
    rating: 5,
    quote: "Charming silhouette, velvety soft suede, and a very flexible sole. The Haven Loafers transitioned effortlessly from casual meetings to seaside dinners.",
    shoePurchased: "Haven Suede Loafer (Warm Tan)",
    date: "2 months ago",
    highlight: false
  }
];
