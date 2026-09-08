export const SITE_URL = "https://www.nivesahweddings.in";

// Shared by the visible service cards and the JSON-LD generated at build time.
export const SERVICE_DETAILS = [
  {
    id: "wedding-photography",
    title: "Wedding Photography",
    desc: "Editorial portraits, quiet moments and the frames in between.",
  },
  {
    id: "wedding-cinematic-shoot",
    title: "Wedding Cinematic Shoot",
    desc: "Feature-length films and ceremony reels, graded for the screen.",
  },
  {
    id: "pre-wedding-shoots",
    title: "Pre-Wedding Shoots",
    desc: "Intimate narratives across handpicked locations.",
  },
  {
    id: "destination-weddings",
    title: "Destination Weddings",
    desc: "Full-coverage production for ceremonies beyond city limits.",
  },
  {
    id: "corporate-photo-film",
    title: "Corporate Photo & Film",
    desc: "Executive portraits, event coverage and brand visual content.",
  },
  {
    id: "luxury-albums",
    title: "Luxury Albums",
    desc: "Hand-bound archival albums, printed for generations.",
  },
  {
    id: "curated-portrait-sessions",
    title: "Curated Portrait Sessions",
    desc: "Styled sessions for milestones that deserve their own frame.",
  },
  {
    id: "event-planning-direction",
    title: "Event Planning & Direction",
    desc: "On-ground coordination so the day runs as designed.",
  },
] as const;

// Keep the visible answers and the FAQPage markup in sync from one source.
export const FAQS = [
  {
    q: "What services do you provide?",
    a: "We provide wedding photography, candid wedding photography, wedding cinematography, pre-wedding shoots, bridal portraits, couple portraits, cinematic wedding films, luxury wedding albums, professional photo editing, and complete wedding event planning.",
  },
  {
    q: "Do you cover destination weddings?",
    a: "Yes, we cover destination wedding photography and destination wedding cinematography across India and for international celebrations. Travel, stay, and production logistics are shared clearly in your custom wedding package.",
  },
  {
    q: "Can we customize packages?",
    a: "Yes. Our custom wedding photography packages are tailored to your guest count, rituals, venues, coverage style, wedding film needs, album preferences, and overall creative vision.",
  },
  {
    q: "How early should we book?",
    a: "We recommend booking your wedding photographer and wedding cinematographer 6 to 9 months in advance. Premium wedding dates in peak season and popular destination wedding weekends are usually reserved even earlier.",
  },
  {
    q: "Do you provide albums and wedding films?",
    a: "Yes, we deliver luxury wedding albums, hand-bound archival photo books, cinematic wedding films, wedding teaser reels, highlight trailers, and full ceremony edits designed for timeless storytelling.",
  },
] as const;
