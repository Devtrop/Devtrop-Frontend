export interface CaseStudySection {
  heading: string;
  body: string;
}

export interface ProofBuild {
  slug: string;
  category: string;
  title: string;
  outcome: string;
  stackTags: string[];
  image: string;
  imageAlt: string;
  liveUrl: string;
  featured: boolean;
  summary: string;
  sections: CaseStudySection[];
  deliverables: string[];
}

export const WORK_CONTENT = {
  sectionNumber: "03",
  sectionLabel: "WORK",
  headline: "WEBSITE BUILT TO BE EXAMINED",
  subhead:
    "Every claim below links to something live: a production app you can open in a new tab right now.",
  builds: [
    {
      slug: "careproffbd",
      category: "E-Commerce",
      title: "Careproff BD: Natural & Organic Food Store",
      outcome:
        "A live e-commerce store delivering pure ghee, natural honey, gur, cold-pressed oils, and organic staples sourced from across Bangladesh.",
      stackTags: [
        "Next.js",
        "React",
        "TypeScript",
        "Express",
        "PostgreSQL",
        "Redis + BullMQ",
        "bKash",
        "Tailwind CSS",
        "Cloudinary",
        "Zod",
      ],
      image: "/careproffbd.png",
      imageAlt:
        "Screenshot of the Careproff BD homepage showing the organic food product categories",
      liveUrl: "https://careproffbd.com",
      featured: true,
      summary:
        "Careproff BD is a Bangladeshi e-commerce store selling pure, natural food products sourced directly from regional producers. The catalogue covers handcrafted ghee, Sundarbans honey, khejur gur from Jessore, cold-pressed mustard oil, rice, dal, bori, dry fish, and combo packs — all positioned on the promise of quality at fair prices for every family.",
      sections: [
        {
          heading: "The Problem",
          body: "Consumers in Bangladesh who want pure ghee, raw honey, or unprocessed gur face a trust problem: the category is flooded with adulterated products, and there is no easy way to verify origin or quality when buying online. Careproff BD tackles this by sourcing from named, region-specific producers — Sirajganj for gawa ghee, Satkhira Sundarbans for kholisha honey, Jessore for khejur gur — and making the provenance part of the product listing.",
        },
        {
          heading: "Product Catalogue and Categories",
          body: "The store is organized around six core categories: pure ghee (khoyer jal and malai varieties), natural honey (Sundarbans kholisha, mixed, and sorisha), gur (patali, jhola, and nolen from Jessore), cold-pressed oils, staples (rice, dal, bori), and dry fish including balacha. Combo packs bundle high-demand items. Each product listing carries the region of origin, weight options, and price — keeping the experience honest and comparable.",
        },
        {
          heading: "Shopping Flow and Payments",
          body: "Customers browse by category or product, add to cart, and check out via bKash — the dominant mobile payment method in Bangladesh. The storefront is built for mobile-first use, since most Bangladeshi shoppers buy on Android. Order management on the backend tracks status from placement through dispatch, and customers receive confirmation of their order.",
        },
        {
          heading: "Platform Engineering",
          body: "The storefront is a Next.js App Router application, server-rendered so product and category pages index cleanly in Google Search. The API is an Express service on PostgreSQL. Redis and BullMQ handle background work such as order confirmation emails and scheduled stock updates, keeping the checkout path fast. Product images are served via Cloudinary with size optimization. Zod validates all forms and API payloads, and the admin panel lets the team update stock, prices, and listings without a developer.",
        },
        {
          heading: "Where It Stands",
          body: "Careproff BD is live at careproffbd.com with the full product catalogue and checkout in production.",
        },
      ],
      deliverables: [
        "Live production store at careproffbd.com",
        "Full product catalogue with six category verticals",
        "bKash checkout with mobile-first payment flow",
        "Admin panel for catalogue and order management",
      ],
    },
    {
      slug: "sohozogita",
      category: "Charity & Donation Platform",
      title: "Sohozogita: Donation & Charity Platform",
      outcome:
        "A live donation platform connecting generous people with those who need essential support — clothing, food, and emergency relief.",
      stackTags: [
        "Next.js",
        "React",
        "TypeScript",
        "Express",
        "PostgreSQL",
        "Tailwind CSS",
        "Cloudinary",
        "Zod",
      ],
      image: "/sohozogita.png",
      imageAlt:
        "Screenshot of the Sohozogita homepage showing the charity donation platform",
      liveUrl: "https://www.sohozogita.org",
      featured: true,
      summary:
        "Sohozogita is a Bangladeshi charity platform built to connect donors with people in need. The platform enables campaigns for essential goods — warm clothing, food, and emergency relief — with a transparent donation flow so contributors can see exactly where their support goes.",
      sections: [
        {
          heading: "The Problem",
          body: "In Bangladesh, charity efforts are often fragmented across Facebook groups and informal WhatsApp chains, with no accountability trail for donors. People who want to help cannot verify their contributions reach the intended recipients, and organizations running relief campaigns lack a trusted digital channel to collect and track donations. Sohozogita set out to give both sides a single, trustworthy platform.",
        },
        {
          heading: "Campaigns and Causes",
          body: "The platform hosts targeted campaigns — clothing drives, food relief, and emergency aid — each with a clear goal, a progress indicator, and a description of who benefits. Donors can browse active campaigns, read about the cause, and contribute in a few taps. Each campaign has its own page with real-time progress so donors see the impact accumulate rather than donating into a black box.",
        },
        {
          heading: "Donation Flow and Payments",
          body: "Donors contribute through a secure online donation flow. Each contribution is recorded against the campaign, so the platform can display honest aggregate totals and generate reports for campaign organizers. Donors receive a confirmation of their contribution.",
        },
        {
          heading: "Platform Engineering",
          body: "The frontend is a Next.js App Router application, server-rendered for SEO so campaigns surface in search results when people look for local charity options. The API is an Express service on PostgreSQL. Media uploads — campaign cover photos and evidence updates — go through Cloudinary. Form validation runs on Zod, and the PostgreSQL database stores campaigns, donors, and contribution records.",
        },
        {
          heading: "Where It Stands",
          body: "Sohozogita is live at sohozogita.org with active donation campaigns running in production.",
        },
      ],
      deliverables: [
        "Live production site at sohozogita.org",
        "Donation campaign management with real-time progress tracking",
        "Secure online donation flow with per-campaign contribution records",
      ],
    },
  ] satisfies ProofBuild[],
};
