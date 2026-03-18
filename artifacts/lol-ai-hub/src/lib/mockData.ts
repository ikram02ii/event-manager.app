export const upcomingEvents = [
  {
    id: 1,
    title: "Big LOL Show Anniversary Night",
    category: "Comedy",
    venue: "Zepp Kuala Lumpur",
    date: "Oct 15, 2024",
    priceRange: "RM150 - RM350",
    tags: ["Trending", "VIP Available"],
    imageColor: "from-purple-500/20 to-pink-500/20"
  },
  {
    id: 2,
    title: "Morgan Jay Live in Kuala Lumpur",
    category: "Musical Comedy",
    venue: "The Bee, Publika",
    date: "Nov 02, 2024",
    priceRange: "RM120 - RM250",
    tags: ["Almost Sold Out"],
    imageColor: "from-blue-500/20 to-cyan-500/20"
  },
  {
    id: 3,
    title: "International Comedy Weekend",
    category: "Festival",
    venue: "PICC",
    date: "Dec 10-12, 2024",
    priceRange: "RM200 - RM500",
    tags: ["Early Bird"],
    imageColor: "from-orange-500/20 to-red-500/20"
  },
  {
    id: 4,
    title: "LOL Music Sessions",
    category: "Live Music",
    venue: "RexKL",
    date: "Jan 05, 2025",
    priceRange: "RM80 - RM150",
    tags: ["New"],
    imageColor: "from-green-500/20 to-emerald-500/20"
  }
];

export const aiRecommendations = {
  prompt: "I like comedy, not too vulgar, budget under RM180, and I want a fun night out with friends.",
  matches: [
    {
      eventId: 2,
      title: "Morgan Jay Live",
      matchScore: 96,
      chips: ["Interactive crowd work", "Great for groups", "Budget friendly", "High audience energy"]
    },
    {
      eventId: 1,
      title: "Big LOL Show (Standard Tier)",
      matchScore: 88,
      chips: ["Clean sets available", "Iconic venue", "Group discounts"]
    }
  ]
};

export const chatMessages = [
  { role: 'user', content: "Is there parking at the venue?" },
  { role: 'ai', content: "Yes! The Bee at Publika has multi-level basement parking (RM3/hour). On show nights it fills up fast though, so I'd recommend arriving by 6:45 PM. There's also overflow parking at Solaris Dutamas next door." },
  { role: 'user', content: "What time should we arrive for the Morgan Jay show if we want good seats?" },
  { role: 'ai', content: "Doors open at 7:00 PM! Since it's free seating for standard tickets, I recommend arriving by 7:30 PM to grab a good spot together with your friends. The crowd usually builds up fast!" },
  { role: 'user', content: "Is this show suitable for first-time comedy fans?" },
  { role: 'ai', content: "Absolutely! Morgan Jay is perfect for first-timers. His musical comedy style is super accessible — think catchy songs, crowd sing-alongs, and light-hearted humor. No inside jokes or niche references. Your friends will love it even if they've never been to a comedy show." },
  { role: 'user', content: "Are VIP tickets worth it?" },
  { role: 'ai', content: "VIP makes sense if you want faster entry and better seating. You'll skip the main queue and get access to the reserved front-row section, plus a complimentary drink. Perfect if you don't want to rush!" }
];

export const upsells = [
  {
    title: "VIP Lounge Upgrade",
    explanation: "Skip the line and get front-row access.",
    reason: "You mentioned going with friends — this guarantees you all sit together without arriving early.",
    price: "+RM80"
  },
  {
    title: "Meet & Greet Add-on",
    explanation: "Post-show photo ops with the artists.",
    reason: "High engagement score detected for Morgan Jay on your profile.",
    price: "+RM100"
  },
  {
    title: "Merchandise Bundle",
    explanation: "Exclusive event tee + signed poster combo.",
    reason: "First-time attendees who grab merch have 3x higher return rates.",
    price: "+RM65"
  },
  {
    title: "Group Booking Package",
    explanation: "Book 4+ tickets and get reserved seating together.",
    reason: "You're planning a group outing — lock in the best seats for everyone.",
    price: "10% off"
  }
];

export const sponsorCategories = ["Beverage", "Telco", "Lifestyle", "Auto", "Retail"];

export const sponsorIdeas: Record<string, Array<{ title: string; desc: string; benefit: string; impact: string; level: string }>> = {
  "Beverage": [
    { title: "AI Photo Booth Experience", desc: "Fans take a photo, AI turns them into a comedy poster holding the sponsor's drink.", benefit: "High social sharing & UGC", impact: "Massive organic reach", level: "High" },
    { title: "Laugh Meter Challenge", desc: "Decibel meter branded by sponsor measures crowd laughs, unlocks drink discounts if a threshold is hit.", benefit: "Brand association with joy", impact: "In-venue viral moments", level: "Extreme" }
  ],
  "Telco": [
    { title: "5G Fast Lane Entry", desc: "Sponsor subscribers get a dedicated fast-track entry and exclusive WiFi network.", benefit: "Direct subscriber utility", impact: "Customer retention boost", level: "Medium" },
    { title: "Interactive Fan Content Wall", desc: "Live social media wall powered by 5G, with AI moderation filtering content instantly.", benefit: "Showcases network speed", impact: "High audience engagement", level: "High" }
  ],
  "Lifestyle": [
    { title: "QR Giveaway Game", desc: "Scannable codes on screens during intermission for instant digital lifestyle vouchers.", benefit: "Lead generation at scale", impact: "High conversion rates", level: "High" },
    { title: "Branded Post-Show Recap Clips", desc: "AI-generated highlight reels with sponsor branding sent to attendees within 2 hours.", benefit: "Extended brand exposure", impact: "Post-event social sharing", level: "Medium" }
  ],
  "Auto": [
    { title: "Arrival Experience Zone", desc: "Premium branded valet area with EV test-drive booking station for attendees.", benefit: "Qualified lead capture", impact: "Premium brand positioning", level: "High" },
    { title: "AI Comedy Road Trip Planner", desc: "Interactive kiosk that plans a comedy tour road trip using the sponsor's car models.", benefit: "Product feature showcase", impact: "Fun engagement", level: "Medium" }
  ],
  "Retail": [
    { title: "Fan Merch Co-Lab Drop", desc: "Limited-edition co-branded merchandise exclusively available at the event.", benefit: "Revenue sharing model", impact: "Scarcity-driven demand", level: "Extreme" },
    { title: "Smart Checkout Lounge", desc: "Self-checkout pop-up shop powered by the retail partner's app for seamless buying.", benefit: "App install growth", impact: "Frictionless commerce", level: "High" }
  ]
};

export const marketingOutputs = {
  instagram: "Kuala Lumpur, are you ready to be serenaded AND roasted? @morganjay is bringing his viral musical comedy to The Bee! Grab your crew, grab a drink, and try not to become part of the act (or do, we won't judge). Tickets flying fast! #MorganJayKL #LOLAsia",
  tiktok: "POV: You're at The Bee and @morganjay just pulled your friend on stage for a freestyle song about their dating life... This is happening Nov 2nd, KL. Don't miss it.",
  emailSubjects: [
    "The guy from your FYP is actually coming to KL",
    "Warning: May contain highly catchy comedy songs",
    "Almost Sold Out: Morgan Jay Live at The Bee"
  ],
  sponsorPitch: "Partner with LOL Asia to integrate your brand into the fastest-growing live entertainment format in Southeast Asia. Morgan Jay's KL show offers 2,000+ high-intent, socially active attendees aged 22-35. Custom activations available.",
  multilingualPromo: "Jom tengok Morgan Jay live! Korang akan gelak sampai nangis. Musical comedy macam tak pernah ada kat KL. Tiket dah nak habis — grab sekarang! Come watch Morgan Jay live — laugh until you cry. Musical comedy like KL has never seen. Tickets almost gone!"
};

export const kpiData = [
  { name: 'Week 1', engagement: 4000, conversion: 2400 },
  { name: 'Week 2', engagement: 3000, conversion: 1398 },
  { name: 'Week 3', engagement: 6200, conversion: 3800 },
  { name: 'Week 4', engagement: 7800, conversion: 5908 },
  { name: 'Week 5', engagement: 8900, conversion: 6800 },
  { name: 'Week 6', engagement: 9390, conversion: 7200 },
  { name: 'Week 7', engagement: 12490, conversion: 8300 },
];

export const sentimentData = {
  positive: 78,
  neutral: 15,
  negative: 7
};

export const reactionThemes = [
  { theme: "Loved the lineup", count: 450, type: "positive" },
  { theme: "Great crowd energy", count: 320, type: "positive" },
  { theme: "Smooth entry process", count: 210, type: "positive" },
  { theme: "Parking confusion", count: 85, type: "negative" },
  { theme: "Wanted longer merch hours", count: 60, type: "neutral" },
];

export const audienceSegments = [
  { name: "First-Time Comedy Fans", percent: 35, channels: "TikTok, Instagram Reels" },
  { name: "Premium VIP Buyers", percent: 15, channels: "Email, LinkedIn" },
  { name: "Group Social Attendees", percent: 30, channels: "WhatsApp sharing, IG Stories" },
  { name: "Repeat LOL Followers", percent: 20, channels: "Telegram Community, Email" },
];
