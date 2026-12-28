/* ══════════════════════════════════════════════════════════════
   CASE STUDIES: everything the /case-studies/ page shows.

   1. `featured`  = the carousel. Edit this list to hand-pick what shows
                    at the top of the page, in this order.
   2. `cases`     = the full library, in the order it is listed.
   3. `industries` / `skills` = the filter buttons.
   ══════════════════════════════════════════════════════════════ */

export const industries = {
  music: "Music",
  sports: "Sports",
  gaming: "Gaming & Betting",
  streaming: "Streaming",
  creators: "Creator Economy",
} as const;

export const skills = {
  growth: "Growth Marketing",
  content: "Content",
  lifecycle: "Lifecycle & Retention",
  gtm: "Go-to-Market",
  brand: "Brand Strategy",
  partnerships: "Partnerships",
  live: "Live Events",
  ai: "AI",
} as const;

export interface CaseStudy {
  /** Page address: /case-studies/<slug>/ */
  slug: string;
  company: string;
  title: string;
  desc: string;
  industries: (keyof typeof industries)[];
  skills: (keyof typeof skills)[];
  /** Extra words people may search for. Never shown on the page. */
  keywords: string;
  icon: string;
}

export interface FeaturedCase {
  /** Must match a slug in `cases` below. */
  slug: string;
  /** Up to two headline results, copied from the case study page. */
  stats: { num: string; label: string }[];
  /** Still image, 16:9 works best. A file in /public or a full URL. */
  image?: string;
  imageAlt?: string;
  /** Which part to keep when the image is cropped, e.g. "top". Default: center. */
  imagePosition?: string;
  /** Short silent .mp4 that loops while the slide is showing. */
  loop?: string;
  /** YouTube video ID. Shows a play button over `image`. */
  youtube?: string;
}

const wix = (id: string) =>
  `https://static.wixstatic.com/media/${id}~mv2.png/v1/fill/w_1052,h_592,al_c,q_85/f.jpg`;

/* ── THE CAROUSEL: reorder, add or remove entries here ── */
export const featured: FeaturedCase[] = [
  {
    slug: "twitch-sells-out",
    image: "https://static0.polygonimages.com/wordpress/wp-content/uploads/chorus/uploads/chorus_asset/file/16683784/Twitch_Sells_Out.jpg?w=1400&h=788&fit=crop",
    imageAlt: "Two hosts presenting an Amazon gift card on the Twitch Sells Out set",
    stats: [
      { num: "$24M", label: "Incremental Prime Day revenue" },
      { num: "89K", label: "Prime trial sign-ups" },
    ],
  },
  {
    slug: "montreality",
    image: "/case-studies/montreality-hero.jpg",
    imageAlt: "LAYERS episode artwork featuring Pen & Pixel album covers",
    imagePosition: "top",
    youtube: "tVz2IAAxttE",
    stats: [
      { num: "6 Figures", label: "Partnership with Adobe" },
      { num: "15", label: "Years of audience, monetized" },
    ],
  },
  {
    slug: "thursday-night-football",
    image: wix("d84514_01cfbac252c841b193b4fbcf0491dff0"),
    imageAlt: "Thursday Night Football creator co-streams on Twitch, with GeekWire coverage",
    stats: [
      { num: "3.3M", label: "Hours watched" },
      { num: "+73%", label: "YoY viewership growth" },
    ],
  },
  {
    slug: "pandora",
    image: wix("d84514_8700860cdef84f04a9a1d923bbd91ac7"),
    imageAlt: "Pandora banner on the New York Stock Exchange beside the Pandora app",
    stats: [
      { num: "80M+", label: "Monthly active users" },
      { num: "+21%", label: "Week-2 retention lift" },
    ],
  },
  {
    slug: "maestro",
    image: "/case-studies/maestro-poster.jpg",
    loop: "https://video.wixstatic.com/video/d84514_9ec5ca21a368465bb5979996bef0ac35/720p/mp4/file.mp4",
    stats: [
      { num: "1st", label: "AI product by Amazon Entertainment" },
      { num: "50+", label: "Media placements" },
    ],
  },
  {
    slug: "hard-rock-bet",
    image: wix("d84514_dbb68c529f1145b08893fe4cbfa525e2"),
    imageAlt: "Hard Rock Bet app screens and a Florida, Game On billboard",
    stats: [
      { num: "6 States", label: "Markets launched" },
      { num: "1st", label: "Legal sportsbook in Florida" },
    ],
  },
];

/* ── THE FULL LIBRARY ── */
export const cases: CaseStudy[] = [
  {
    slug: "creator-platform-win-back",
    company: "Creator Platform",
    title: "Content Over Cash: A Win-Back Engine for a Creator Platform",
    desc: "A controlled test proved content beats cash credits for winning back lapsed customers, reactivating 21% at zero incentive cost.",
    industries: ["creators", "streaming"],
    skills: ["growth", "lifecycle", "content"],
    keywords: "win-back winback churn reactivation email subscription experiment test",
    icon: "🔁",
  },
  {
    slug: "montreality",
    company: "MONTREALITY",
    title: "A Business and Sponsorship Strategy for MONTREALITY",
    desc: "We turned a 15-year creator-led music media brand into a sponsorship business, landing its first six-figure partnership, with Adobe.",
    industries: ["music", "creators"],
    skills: ["brand", "partnerships"],
    keywords: "adobe sponsorship sponsor layers media brand deal video series album covers",
    icon: "🎤",
  },
  {
    slug: "arena-talent",
    company: "Arena Talent",
    title: "Building the Subscription Growth Engine at Arena Talent",
    desc: "We turned a beloved beta community into a self-sustaining subscription business, growing active subscriptions ~4x in 90 days with a conversion playbook, annual-first pricing, content framework, and referral program.",
    industries: ["creators"],
    skills: ["growth", "lifecycle", "content"],
    keywords: "subscription community referral pricing conversion funnel startup",
    icon: "🎬",
  },
  {
    slug: "streamu",
    company: "StreamU",
    title: "A National Launch Playbook for StreamU at the Final Four",
    desc: "We built the content and go-to-market plan that launched an athlete-led livestreaming startup nationally at the March Madness Final Four.",
    industries: ["sports", "creators", "streaming"],
    skills: ["gtm", "brand", "content"],
    keywords: "college athletes ncaa march madness final four basketball livestream startup launch",
    icon: "🏀",
  },
  {
    slug: "amazon-audience-development",
    company: "Amazon",
    title: "Audience Development at Amazon",
    desc: "Built and scaled audience development strategies across Amazon's entertainment portfolio, driving growth and acquisition at a global scale.",
    industries: ["music", "streaming"],
    skills: ["growth", "lifecycle", "content"],
    keywords: "prime video amazon music audible acquisition cac paid media onboarding churn",
    icon: "🎯",
  },
  {
    slug: "twitch-sells-out",
    company: "Amazon / Twitch",
    title: "Pioneering Creator Commerce: Twitch Sells Out",
    desc: "Four years before TikTok Shop, we created live creator commerce, a 36-hour QVC-style livestream that drove $24M in incremental Prime Day revenue and 89K Prime sign-ups.",
    industries: ["creators", "gaming", "streaming"],
    skills: ["content", "partnerships", "live"],
    keywords: "amazon prime day live shopping commerce ecommerce qvc tiktok shop livestream",
    icon: "🛒",
  },
  {
    slug: "maestro",
    company: "Amazon Music",
    title: "Launching Maestro, Amazon Entertainment's First Consumer-Facing AI Product",
    desc: "Led the go-to-market strategy for Amazon Music's first AI-powered playlist generator, positioning the brand as the category innovator.",
    industries: ["music", "streaming"],
    skills: ["gtm", "ai"],
    keywords: "amazon music artificial intelligence playlist product launch pr beta",
    icon: "🤖",
  },
  {
    slug: "twitch",
    company: "Twitch",
    title: "Expanding Twitch Beyond Gaming into Sports & Music",
    desc: "Led the strategic expansion that took Twitch from a gaming-only platform into sports and music, unlocking new audiences and content verticals.",
    industries: ["gaming", "sports", "music", "creators", "streaming"],
    skills: ["growth", "brand", "live"],
    keywords: "expansion allegiant stadium raiders esports concerts awareness lifecycle",
    icon: "🚀",
  },
  {
    slug: "thursday-night-football",
    company: "Amazon / Twitch",
    title: "Inventing Creator-Led Sports Broadcasting with Thursday Night Football",
    desc: "Pioneered the creator-led broadcast model for Thursday Night Football, merging live sports with interactive streaming culture.",
    industries: ["sports", "gaming", "creators", "streaming"],
    skills: ["content", "partnerships", "live"],
    keywords: "nfl amazon prime co-stream costream simulcast broadcast football tnf",
    icon: "🏈",
  },
  {
    slug: "pandora",
    company: "Pandora",
    title: "Growing Pandora to Over 80 Million Monthly Active Users",
    desc: "Led growth and lifecycle marketing that scaled Pandora's user base by 60%, building the full-funnel engine from acquisition through retention.",
    industries: ["music", "streaming"],
    skills: ["growth", "lifecycle"],
    keywords: "onboarding activation retention email push subscription app users mau radio",
    icon: "📈",
  },
  {
    slug: "hard-rock-bet",
    company: "Hard Rock Digital",
    title: "Launching Hard Rock Bet Across Six States",
    desc: "Orchestrated the multi-state brand launch and growth strategy for Hard Rock's digital sports betting platform across six regulated markets.",
    industries: ["sports", "gaming"],
    skills: ["gtm", "growth", "brand"],
    keywords: "sportsbook sports betting gambling casino igaming florida arizona new jersey state launch hard rock",
    icon: "🎰",
  },
  {
    slug: "amazon-music-live",
    company: "Amazon Music",
    title: "Architecting Amazon Music's Livestream Strategy",
    desc: "Designed and launched the livestream programming strategy that transformed Amazon Music from an audio platform into a live entertainment destination.",
    industries: ["music", "streaming"],
    skills: ["growth", "content", "live"],
    keywords: "livestream concert festival stagecoach events original programming",
    icon: "🎬",
  },
  {
    slug: "pandora-ticketfly",
    company: "Pandora / Ticketfly",
    title: "Connecting Listeners to Live Music at Pandora & Ticketfly",
    desc: "Drove the audience development strategy that connected Pandora's streaming listeners to live music experiences through the Ticketfly integration.",
    industries: ["music", "streaming"],
    skills: ["growth", "partnerships"],
    keywords: "tickets ticketing concerts live events artists labels promoters b2b industry marketing",
    icon: "🎵",
  }
];
