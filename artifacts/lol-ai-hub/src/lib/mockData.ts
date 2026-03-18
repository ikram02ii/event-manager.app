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

export const showDesignerOptions = {
  cities: ["Kuala Lumpur", "Singapore", "Jakarta", "Bangkok"],
  audienceTypes: ["Gen Z comedy fans", "Corporate professionals", "Premium entertainment audience", "Mixed mainstream crowd", "Young couples & friend groups"],
  eventThemes: ["Stand-up Comedy", "Musical Comedy", "Creator-Led Live Experience", "Comedy + Music Hybrid", "Premium International Showcase"],
  ticketPriceRanges: ["RM80–120", "RM120–180", "RM180–300", "RM300+"],
  venueSizes: ["Intimate (300–500)", "Mid-size (800–1500)", "Large venue (2000+)"],
  formatTypes: ["Stand-up only", "Crowd work format", "Variety show", "Music + comedy", "Premium mixed lineup"]
};

export const showDesignerOutputs = [
  {
    concept: "Interactive Comedy + Music Night for Urban Gen Z",
    lineupType: "Mix of one regional headliner, one rising local act, and one highly interactive opener",
    pricingStrategy: "Core pricing at RM149 with VIP at RM249 to maximize accessibility while maintaining premium positioning",
    demandPrediction: { level: "High", confidence: 87 },
    revenuePotential: { level: "Strong", description: "Projected 85-92% sell-through based on comparable events in this market" },
    audienceFit: "This concept works well for socially driven audiences who value energy, shareable moments, and group experiences.",
    riskFactors: [
      { title: "Lineup Dependency", description: "Heavy reliance on headliner draw — ensure backup promotion plan", severity: "Medium" },
      { title: "Price Sensitivity", description: "Gen Z segment may hesitate at RM149+ without early-bird incentive", severity: "Low" },
      { title: "Venue Mismatch Risk", description: "Intimate format needs tight venue-audience ratio to maintain energy", severity: "Low" }
    ],
    summary: "This show concept has strong social traction potential in Kuala Lumpur, especially among Gen Z and group-based audiences. The strongest conversion angle is interactive entertainment with premium but accessible pricing. Recommend launching pre-sale via TikTok and Instagram with group-discount hooks."
  },
  {
    concept: "Premium International Showcase for Corporate Tastemakers",
    lineupType: "Two international headliners with one premium local MC and curated intermission experience",
    pricingStrategy: "Tiered at RM280 standard, RM450 VIP, RM680 platinum with lounge access",
    demandPrediction: { level: "Medium", confidence: 72 },
    revenuePotential: { level: "Premium upside", description: "Higher per-ticket value offsets smaller audience pool — strong sponsor revenue potential" },
    audienceFit: "Best suited for corporate entertainment buyers, premium lifestyle audiences, and repeat LOL VIP customers seeking exclusive experiences.",
    riskFactors: [
      { title: "Smaller Target Pool", description: "Premium audience is niche — requires precise marketing targeting", severity: "Medium" },
      { title: "International Talent Logistics", description: "Cross-border talent booking adds complexity and cost", severity: "High" },
      { title: "Sponsor Expectations", description: "Premium sponsors expect measurable ROI data from activations", severity: "Low" }
    ],
    summary: "A high-margin concept with strong sponsor appeal. Best positioned for Singapore or KL's premium entertainment corridor. Recommend email-first launch targeting existing VIP database and LinkedIn corporate entertainment buyers."
  },
  {
    concept: "Creator-Led Comedy Experience for Digital Natives",
    lineupType: "Three social media creators transitioning to live performance, plus one established comedian as anchor",
    pricingStrategy: "Core at RM99 with RM179 fan-meet tier to drive volume through creator audiences",
    demandPrediction: { level: "Emerging", confidence: 65 },
    revenuePotential: { level: "Moderate", description: "Volume-driven model with strong merch and content monetization upside" },
    audienceFit: "Ideal for 18-26 digital-first audiences who follow creators but haven't attended live entertainment — conversion from online to offline.",
    riskFactors: [
      { title: "Live Performance Risk", description: "Creator audiences may not translate to live comedy fans — format needs careful curation", severity: "High" },
      { title: "Content Cannibalization", description: "Fans may expect free content and resist paid tickets", severity: "Medium" },
      { title: "Brand Perception", description: "Core comedy audience may view creator shows as less premium", severity: "Low" }
    ],
    summary: "A growth-oriented concept that taps into the creator-to-live pipeline. Best for Jakarta or Bangkok where creator culture is strongest. Recommend TikTok-first promotion with creator co-posting and early-bird group bundles."
  }
];

export const fanPersonas = [
  {
    name: "Sarah",
    age: 27,
    profileType: "Group Social Attendee",
    avatar: "S",
    color: "from-pink-500 to-purple-500",
    preferences: [
      "Loves interactive comedy",
      "Enjoys music-infused performances",
      "Usually attends with friends",
      "Budget: RM150–220",
      "Prefers weekend evening events",
      "Shares event content on Instagram and TikTok"
    ],
    eventMatches: [
      { title: "Morgan Jay Live in Kuala Lumpur", score: 92 },
      { title: "International Comedy Weekend", score: 86 },
      { title: "LOL Music Sessions", score: 78 }
    ],
    recommendedAddOns: [
      { title: "VIP fast-lane entry", reason: "Avoids queue stress when arriving with groups", likelihood: 78, timing: "At checkout" },
      { title: "Group booking package", reason: "Always books for 4+ friends", likelihood: 91, timing: "During browsing" },
      { title: "Limited merch bundle", reason: "Shares merch photos on socials — social proof driver", likelihood: 65, timing: "Post-purchase email" },
      { title: "Meet & greet upgrade", reason: "High engagement with Morgan Jay content online", likelihood: 54, timing: "3 days before event" }
    ],
    bestChannels: [
      { channel: "TikTok", effectiveness: 94 },
      { channel: "Instagram Stories", effectiveness: 87 },
      { channel: "WhatsApp invite flow", effectiveness: 72 },
      { channel: "Email follow-up", effectiveness: 45 }
    ],
    contentPreference: "This fan segment responds best to high-energy, socially shareable, short-form event content with personality-driven hooks.",
    loyaltyLevel: "Repeatable Fan",
    loyaltyPotential: "High-value VIP potential",
    segmentSummary: "This audience persona is highly responsive to friend-group messaging, creator-led content, and VIP convenience bundles. Best conversion moment is 3–5 days before the event."
  },
  {
    name: "Daniel",
    age: 34,
    profileType: "Premium VIP Buyer",
    avatar: "D",
    color: "from-amber-500 to-orange-500",
    preferences: [
      "Prefers premium, curated experiences",
      "Values exclusivity and comfort",
      "Attends with partner or colleagues",
      "Budget: RM300–500",
      "Available weekday and weekend evenings",
      "Shares selectively on LinkedIn and IG"
    ],
    eventMatches: [
      { title: "Big LOL Show Anniversary Night", score: 95 },
      { title: "International Comedy Weekend", score: 88 },
      { title: "Morgan Jay Live in Kuala Lumpur", score: 72 }
    ],
    recommendedAddOns: [
      { title: "Platinum lounge access", reason: "Consistently selects premium tiers", likelihood: 92, timing: "At checkout" },
      { title: "Private meet & greet", reason: "Values exclusive face-time with performers", likelihood: 85, timing: "During browsing" },
      { title: "Premium parking package", reason: "Convenience is a top priority", likelihood: 78, timing: "Post-purchase" },
      { title: "Sponsor VIP gift bag", reason: "Appreciates curated lifestyle products", likelihood: 68, timing: "On arrival" }
    ],
    bestChannels: [
      { channel: "Email", effectiveness: 91 },
      { channel: "LinkedIn", effectiveness: 76 },
      { channel: "Instagram Stories", effectiveness: 62 },
      { channel: "SMS", effectiveness: 55 }
    ],
    contentPreference: "Responds to polished, lifestyle-quality content. Prefers event previews, behind-the-scenes exclusives, and premium positioning messaging.",
    loyaltyLevel: "High-value VIP",
    loyaltyPotential: "Brand ambassador potential",
    segmentSummary: "A high-ARPU persona who values exclusivity and convenience. Responds best to personalized email invitations and early-access offers. Peak conversion window is 7–10 days before event."
  },
  {
    name: "Aisha",
    age: 22,
    profileType: "First-Time Comedy Fan",
    avatar: "A",
    color: "from-cyan-500 to-blue-500",
    preferences: [
      "Never attended a live comedy show",
      "Discovered comedy through TikTok and YouTube",
      "Interested in accessible, fun experiences",
      "Budget: RM80–150",
      "Prefers weekend events",
      "Heavily influenced by friend recommendations"
    ],
    eventMatches: [
      { title: "LOL Music Sessions", score: 90 },
      { title: "Morgan Jay Live in Kuala Lumpur", score: 84 },
      { title: "Big LOL Show Anniversary Night", score: 68 }
    ],
    recommendedAddOns: [
      { title: "First-timer welcome pack", reason: "Reduces anxiety about new experience", likelihood: 82, timing: "Post-purchase" },
      { title: "Bring-a-friend discount", reason: "Won't attend alone — needs social proof", likelihood: 88, timing: "During browsing" },
      { title: "Merch starter bundle", reason: "First merch creates emotional event memory", likelihood: 60, timing: "At venue" },
      { title: "Post-show highlight reel", reason: "Will share experience online — drives FOMO for next event", likelihood: 75, timing: "Day after event" }
    ],
    bestChannels: [
      { channel: "TikTok", effectiveness: 96 },
      { channel: "Instagram Reels", effectiveness: 88 },
      { channel: "WhatsApp (friend referral)", effectiveness: 80 },
      { channel: "YouTube pre-roll", effectiveness: 52 }
    ],
    contentPreference: "Responds to relatable, low-pressure content that demystifies live comedy. Best formats: 'What to expect at your first show' style reels and friend-group testimonial clips.",
    loyaltyLevel: "First-time buyer",
    loyaltyPotential: "Repeatable fan",
    segmentSummary: "A high-growth persona who needs gentle onboarding. Key driver is friend influence and FOMO. Convert through group discounts and accessible entry-level pricing. Best window is 5-7 days before event."
  },
  {
    name: "Marcus",
    age: 31,
    profileType: "Repeat LOL Follower",
    avatar: "M",
    color: "from-green-500 to-emerald-500",
    preferences: [
      "Has attended 6+ LOL events",
      "Follows LOL Asia on all platforms",
      "Enjoys discovering new comedians",
      "Budget: RM120–250",
      "Flexible schedule — attends weekday and weekend",
      "Active in Telegram community group"
    ],
    eventMatches: [
      { title: "International Comedy Weekend", score: 94 },
      { title: "Big LOL Show Anniversary Night", score: 91 },
      { title: "Morgan Jay Live in Kuala Lumpur", score: 89 }
    ],
    recommendedAddOns: [
      { title: "Season pass", reason: "Attendance frequency justifies subscription model", likelihood: 85, timing: "Post-event follow-up" },
      { title: "Exclusive community perks", reason: "Values insider status and early access", likelihood: 90, timing: "Always active" },
      { title: "Refer-a-friend rewards", reason: "Active evangelist — monetize word-of-mouth", likelihood: 78, timing: "Post-event" },
      { title: "Behind-the-scenes access", reason: "Deeper connection with comedy scene", likelihood: 72, timing: "Pre-event" }
    ],
    bestChannels: [
      { channel: "Telegram Community", effectiveness: 95 },
      { channel: "Email newsletter", effectiveness: 82 },
      { channel: "Instagram", effectiveness: 70 },
      { channel: "Push notifications", effectiveness: 65 }
    ],
    contentPreference: "Engages with insider content — lineup reveals, backstage stories, and community polls. Values being 'in the know' before general audience.",
    loyaltyLevel: "Brand loyalist",
    loyaltyPotential: "Brand ambassador potential",
    segmentSummary: "The most valuable long-term persona. Already converted — focus on retention, community building, and referral program activation. Responds best to exclusive early access and community recognition."
  }
];

export const postEventData: Record<string, {
  recap: string;
  highlights: Array<{ title: string; description: string; timestamp: string; icon: string }>;
  socialContent: Array<{ platform: string; content: string }>;
  sponsorReport: {
    impressions: string;
    engagementRate: string;
    brandedInteractions: string;
    recallScore: string;
    summary: string;
  };
  followUp: Array<{ title: string; description: string; priority: string }>;
  nextEventRecommendation: string;
}> = {
  "Big LOL Show Anniversary Night": {
    recap: "A high-energy anniversary celebration with standout crowd interaction, record social sharing moments, and excellent response to the headline act. Overall audience satisfaction scored 4.7/5 with particularly strong performance in the VIP experience segment.",
    highlights: [
      { title: "Biggest Laugh Moment", description: "Headliner's callback to a front-row audience member during the encore — 94dB peak laughter", timestamp: "9:42 PM", icon: "laugh" },
      { title: "Most Cheered Performer", description: "Rising local act received unexpected standing ovation — 23% louder than headliner intro", timestamp: "8:15 PM", icon: "star" },
      { title: "Audience Surprise Moment", description: "Unannounced guest appearance by regional comedy star — social mentions spiked 340%", timestamp: "9:55 PM", icon: "surprise" },
      { title: "Best Visual/Social Moment", description: "Anniversary confetti drop with branded lighting — captured in 1,200+ Instagram stories", timestamp: "10:05 PM", icon: "camera" },
      { title: "Strongest Sponsor Exposure", description: "Interactive photo booth generated 800+ branded UGC posts during intermission", timestamp: "8:45 PM", icon: "sponsor" }
    ],
    socialContent: [
      { platform: "Instagram Recap", content: "What a night! 🎤✨ The Big LOL Show Anniversary was everything and more. From standing ovations to surprise guests, KL showed up LOUD. Thank you to 2,000+ fans who made this one for the books. See you at the next one! #LOLAsia #BigLOLShow" },
      { platform: "TikTok Hook", content: "POV: The comedian just roasted the entire front row and everyone stood up to clap... Anniversary shows hit different 🔥 #LOLAsia #ComedyNight" },
      { platform: "LinkedIn Summary", content: "LOL Asia's Anniversary Night delivered record engagement: 2,000+ attendees, 4.7/5 satisfaction, and 340% social spike from our surprise guest strategy. Live entertainment continues to prove its value as a high-engagement brand activation channel." },
      { platform: "Fan Thank-You", content: "To everyone who came out for the Anniversary Night — you ARE the show. Your energy, your laughs, your IG stories. We don't just perform for you, we perform WITH you. Next one's going to be even bigger. 💜" },
      { platform: "Press Release", content: "LOL Asia's flagship Big LOL Show Anniversary Night drew over 2,000 attendees to Zepp Kuala Lumpur, marking a 35% increase in ticket demand year-over-year. The event featured regional and international comedy talent with innovative audience interaction formats." }
    ],
    sponsorReport: {
      impressions: "2.4M",
      engagementRate: "14.2%",
      brandedInteractions: "3,800+",
      recallScore: "82/100",
      summary: "The sponsor received strongest visibility during interactive crowd segments and the branded photo booth activation. Social UGC from the booth alone generated an estimated 1.8M organic impressions across Instagram and TikTok."
    },
    followUp: [
      { title: "Send priority pre-sale access", description: "Target all Anniversary Night attendees with early access to next LOL event", priority: "High" },
      { title: "Promote similar upcoming shows", description: "Queue Morgan Jay and International Comedy Weekend recommendations", priority: "High" },
      { title: "Offer merch follow-up", description: "Send limited-edition Anniversary merch to VIP attendees and waitlisted fans", priority: "Medium" },
      { title: "Trigger loyalty campaign", description: "Enroll repeat attendees into LOL Insider program with cumulative perks", priority: "Medium" }
    ],
    nextEventRecommendation: "Based on audience reaction, the next high-fit concept is a hybrid crowd-work and music-format experience for returning social attendees. The surprise guest strategy drove the strongest engagement spike — consider making it a signature format element."
  },
  "Morgan Jay Live in Kuala Lumpur": {
    recap: "Morgan Jay's KL debut exceeded expectations with a nearly sold-out venue and extraordinary audience participation. Musical comedy format proved highly shareable — social content from the event generated 2x the typical engagement rate for LOL shows.",
    highlights: [
      { title: "Biggest Laugh Moment", description: "Improvised song about an audience member's dating app bio — crowd couldn't stop laughing for 40 seconds", timestamp: "9:12 PM", icon: "laugh" },
      { title: "Most Cheered Performer", description: "Morgan Jay's guitar finale medley had the entire venue singing along", timestamp: "10:00 PM", icon: "star" },
      { title: "Audience Surprise Moment", description: "Brought a fan on stage for a freestyle duet — video went viral with 850K views", timestamp: "9:30 PM", icon: "surprise" },
      { title: "Best Visual/Social Moment", description: "Crowd phone-light moment during acoustic segment — 900+ stories posted simultaneously", timestamp: "9:45 PM", icon: "camera" },
      { title: "Strongest Sponsor Exposure", description: "Beverage partner integration during crowd toast segment — 95% participation rate", timestamp: "8:30 PM", icon: "sponsor" }
    ],
    socialContent: [
      { platform: "Instagram Recap", content: "KL, you were INCREDIBLE! 🎸🔥 @morganjay brought the house down at The Bee. Musical comedy + this crowd = pure magic. Tickets for the next one? You'll want to be quick. #MorganJayKL #LOLAsia" },
      { platform: "TikTok Hook", content: "He asked the audience for a topic, someone yelled 'NASI LEMAK', and what happened next broke the internet... 🍛🎵 #MorganJay #ComedyKL" },
      { platform: "LinkedIn Summary", content: "Morgan Jay's Kuala Lumpur debut achieved 96% sell-through and generated 850K+ organic video views from a single audience interaction segment. This validates the growing demand for musical comedy formats in Southeast Asian markets." },
      { platform: "Fan Thank-You", content: "KL — you didn't just watch, you PERFORMED. Every sing-along, every shout-out topic, every laugh. This was YOUR show. Can't wait to come back! — Morgan Jay 🎸" },
      { platform: "Press Release", content: "International musical comedian Morgan Jay performed to a near-capacity crowd at The Bee, Publika in Kuala Lumpur. The show generated significant social media traction, with audience-created content reaching over 2 million combined views within 48 hours." }
    ],
    sponsorReport: {
      impressions: "3.1M",
      engagementRate: "18.7%",
      brandedInteractions: "2,200+",
      recallScore: "88/100",
      summary: "The beverage sponsor's crowd-toast integration during the show was the highest-engagement branded moment. The format naturally wove the sponsor into the entertainment experience, resulting in 95% audience participation and widespread social sharing."
    },
    followUp: [
      { title: "Send priority pre-sale access", description: "Notify attendees first when Morgan Jay announces return dates", priority: "High" },
      { title: "Promote similar upcoming shows", description: "Push musical comedy and interactive format shows to this audience", priority: "High" },
      { title: "Offer merch follow-up", description: "Limited Morgan Jay KL exclusive merch drop for attendees", priority: "Medium" },
      { title: "Trigger loyalty campaign", description: "Convert first-time Morgan Jay attendees into LOL regulars with next-show discount", priority: "High" }
    ],
    nextEventRecommendation: "Based on the exceptional engagement with musical comedy and audience participation, recommend booking a return date with expanded capacity. Consider a 'Morgan Jay & Friends' format mixing established acts with crowd-work segments."
  },
  "International Comedy Weekend": {
    recap: "A three-day festival that positioned LOL Asia as a regional comedy destination. International lineup attracted cross-border audiences with 22% of attendees traveling from outside Malaysia. Premium ticket tiers outperformed expectations by 40%.",
    highlights: [
      { title: "Biggest Laugh Moment", description: "Cross-cultural comedy segment where three comedians roasted each other's countries — universal hit", timestamp: "Day 2, 9:30 PM", icon: "laugh" },
      { title: "Most Cheered Performer", description: "Southeast Asian breakout star received longest ovation of the entire festival", timestamp: "Day 3, 8:45 PM", icon: "star" },
      { title: "Audience Surprise Moment", description: "Unannounced late-night jam session with all performers — intimate venue within venue", timestamp: "Day 2, 11:30 PM", icon: "surprise" },
      { title: "Best Visual/Social Moment", description: "Festival-wide group photo with all 3,000 attendees — became the most shared LOL image ever", timestamp: "Day 3, 10:15 PM", icon: "camera" },
      { title: "Strongest Sponsor Exposure", description: "Auto sponsor's lounge became the unofficial VIP hangout — 500+ test-drive bookings", timestamp: "All 3 days", icon: "sponsor" }
    ],
    socialContent: [
      { platform: "Instagram Recap", content: "3 days. 12 comedians. 5 countries. 1 unforgettable weekend. 🌏🎤 The International Comedy Weekend just set a new standard for live entertainment in Asia. If you were there, you know. If you weren't... next year. #LOLAsia #ComedyWeekend" },
      { platform: "TikTok Hook", content: "When comedians from 5 different countries try to roast each other's food... the Singapore comedian did NOT hold back 💀🍜 #ComedyWeekend #LOLAsia" },
      { platform: "LinkedIn Summary", content: "LOL Asia's International Comedy Weekend attracted 3,000+ attendees across three days, with 22% cross-border attendance. Premium tiers exceeded projections by 40%, validating the demand for festival-format live entertainment in Southeast Asia." },
      { platform: "Fan Thank-You", content: "You traveled from Singapore, Jakarta, Bangkok, and beyond. You laughed in five languages. You made this the biggest comedy weekend Southeast Asia has ever seen. THANK YOU. This is just the beginning. 🌏💜" },
      { platform: "Press Release", content: "LOL Asia's inaugural International Comedy Weekend welcomed 3,000+ attendees to PICC Kuala Lumpur, featuring 12 comedians from five countries. The three-day festival generated RM2.1M in total revenue and established a new benchmark for regional comedy events." }
    ],
    sponsorReport: {
      impressions: "5.8M",
      engagementRate: "11.4%",
      brandedInteractions: "6,500+",
      recallScore: "79/100",
      summary: "Multi-day format gave sponsors extended exposure windows. The auto sponsor's experiential lounge generated the highest-value leads (500+ test-drive bookings). Festival-format sponsorship proves most effective when brands create destinations, not just signage."
    },
    followUp: [
      { title: "Send priority pre-sale access", description: "Early-bird access for next year's International Comedy Weekend", priority: "High" },
      { title: "Promote similar upcoming shows", description: "Cross-sell individual LOL shows to festival attendees", priority: "High" },
      { title: "Offer merch follow-up", description: "Festival-exclusive merch collection available online for 72 hours", priority: "Medium" },
      { title: "Trigger loyalty campaign", description: "Festival attendees get automatic LOL Gold status for 12 months", priority: "High" }
    ],
    nextEventRecommendation: "The festival format validated cross-border demand. Recommend locking in next year's dates immediately and expanding to a 4-day format with dedicated 'Discovery Stage' for emerging regional talent. Consider Singapore as a satellite location."
  }
};
