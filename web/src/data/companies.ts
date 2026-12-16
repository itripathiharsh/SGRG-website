export interface CompanyDivision {
  id: string;
  icon: string;
  name: string;
  tagline: string;
  description: string;
  points: string[];
  href: string;
  /** Falls back to the icon treatment until the file exists in /public. */
  image?: string;
}

export interface Company {
  slug: string;
  name: string;
  legal: string;
  tagline: string;
  description: string;
  heroImage: string;
  logoImage?: string;
  websiteUrl?: string;
  /** Live app store listings, shown as download buttons. */
  appLinks?: { appStore?: string; playStore?: string };
  focus: string[];
  highlights: { label: string; value: string }[];
  extras?: string[];
  extrasLabel?: string;
  /** The matching page under /services, linked from the hero. */
  servicePage?: { label: string; href: string };
  divisions?: CompanyDivision[];
  /** Overrides the default infrastructure CTA at the foot of the page. */
  cta?: {
    eyebrow: string;
    title: string;
    description: string;
    ctaLabel?: string;
    ctaHref?: string;
    email?: string;
  };
}

export const companies: Company[] = [
  {
    slug: "rajendra-company",
    name: "Rajendra & Company",
    legal: "Rajendra & Company",
    tagline: "Construction Materials Trading & Supply Since 1997",
    description:
      "Established as the founding venture of SGRG Group, Rajendra & Company is one of India's trusted names in construction materials trading and supply. With a fleet of 500+ trucks and tippers, we ensure timely delivery of aggregates, fly ash, sand, bitumen, coal, cement, iron & steel, and paints to mega infrastructure projects across India.",
    heroImage: "/images/rajendra-banner.jpg",
    servicePage: {
      label: "Explore Materials & Supply",
      href: "/services/materials-supply",
    },
    focus: [
      "Building materials procurement & supply",
      "Fleet logistics with 500+ trucks/tippers",
      "Long-term infrastructure project partnerships",
      "Verified quarry & manufacturer sourcing network",
    ],
    highlights: [
      { label: "Fleet Size", value: "500+ Trucks & Tippers" },
      { label: "Experience", value: "25+ Years" },
      { label: "Materials", value: "8 Product Categories" },
    ],
    cta: {
      eyebrow: "Materials & Supply",
      title: "Need Materials Delivered to Site?",
      description:
        "Tell us the grade, the quantity and the delivery window. We quote from verified quarries and move it on our own fleet.",
      ctaLabel: "Request a Quote",
      ctaHref: "/contact?topic=quote",
    },
  },
  {
    slug: "sgrg-infra-solutions",
    name: "SGRG Infra Solutions",
    legal: "SGRG Infra Solutions Pvt. Ltd.",
    tagline: "Aggregate & Fly Ash Transportation at Scale",
    description:
      "SGRG Infra Solutions specializes in large-scale logistics for aggregate and fly ash transportation, serving India's most demanding infrastructure projects. With a network of 1000+ affiliated trucks and deep operational expertise, we move the raw materials that build India's highways, bridges, and urban developments.",
    heroImage: "/images/infra-photo-1.jpg",
    servicePage: {
      label: "Explore Logistics Services",
      href: "/services/logistics-transportation",
    },
    focus: [
      "Aggregate transportation & logistics",
      "Fly ash supply chain management",
      "Highway & infrastructure project logistics",
      "1000+ affiliated truck network",
    ],
    highlights: [
      { label: "Affiliated Trucks", value: "1000+" },
      { label: "Speciality", value: "Aggregate & Fly Ash" },
      { label: "Reach", value: "Uttar Pradesh & North India" },
    ],
    cta: {
      eyebrow: "Fleet & Freight",
      title: "Need Fleet Capacity for Your Project?",
      description:
        "Share the route, the tonnage and the schedule. We mobilise tippers and trailers for aggregate and fly ash movement at scale.",
      ctaLabel: "Discuss Your Route",
      ctaHref: "/contact?topic=logistics",
    },
  },
  {
    slug: "sgrg-automobiles",
    name: "SGRG Automobiles",
    legal: "SGRG Automobiles Pvt. Ltd.",
    tagline: "Authorized Tata Motors Commercial Vehicle Workshop",
    description:
      "SGRG Automobiles operates as an authorized Tata Motors commercial vehicle service station — one of the largest in Uttar Pradesh. We provide comprehensive maintenance, repair, and servicing for commercial vehicle fleets, ensuring maximum uptime and operational efficiency for transporters across the region.",
    heroImage: "/images/automobiles-photo.jpg",
    servicePage: {
      label: "Explore Vehicle Services",
      href: "/services/commercial-vehicle-services",
    },
    focus: [
      "Tata Motors authorized service station",
      "Commercial vehicle maintenance & repair",
      "Fleet uptime optimization",
      "Largest service station in UP",
    ],
    highlights: [
      { label: "Partner", value: "Tata Motors Authorized" },
      { label: "Scale", value: "Largest in UP" },
      { label: "Focus", value: "Commercial Vehicles" },
    ],
    cta: {
      eyebrow: "Workshop & Service",
      title: "Book Your Commercial Vehicle In",
      description:
        "Authorised Tata Motors servicing, repairs and fleet maintenance contracts — built to get your vehicles back on the road fast.",
      ctaLabel: "Book a Service",
      ctaHref: "/contact?topic=service",
    },
  },
  {
    slug: "sgrg-services",
    name: "SGRG Services",
    legal: "SGRG Services Pvt. Ltd.",
    tagline: "Staffing Agency & White Goods Distribution House",
    description:
      "SGRG Services operates two divisions. Our Staffing division works Pan India: permanent and contract hiring, healthcare and IT staffing, industrial manpower, payroll, and labour law compliance. Our Distribution division is a white goods and mobile distribution house covering Uttar Pradesh and Uttarakhand, handling demand generation, product marketing, route management, inventory data, and last-mile logistics.",
    heroImage: "/images/services-photo.jpg",
    focus: [
      "Permanent, contract & industrial staffing",
      "Payroll, compliance & background verification",
      "White goods & mobile phone distribution",
      "Demand generation & retail channel development",
    ],
    highlights: [
      { label: "Divisions", value: "Staffing & Distribution" },
      { label: "Staffing Coverage", value: "Pan India" },
      { label: "Model", value: "End-to-End Managed" },
    ],
    cta: {
      eyebrow: "Work With SGRG Services",
      title: "Staffing or Distribution — Tell Us Which",
      description:
        "Hiring a team, or looking for a distributor in Uttar Pradesh? Tell us which division you need and we will come back with a plan.",
      ctaLabel: "Start a Conversation",
      ctaHref: "/contact",
      email: "info@sgrgservices.com",
    },
    extras: ["Oppo", "Philips", "Usha", "VU", "Zebronics", "RR Kabel"],
    extrasLabel: "White Goods & Mobile Brands",
    divisions: [
      {
        id: "workforce",
        icon: "Users",
        name: "SGRG Workforce Solutions",
        tagline: "Staffing Agency",
        description:
          "A Pan India staffing agency built on 25+ years of running fleets, workshops, and field teams, hiring and managing white-collar and blue-collar talent across all industries.",
        points: [
          "Corporate, healthcare, IT & executive hiring",
          "Permanent, contract & industrial staffing",
          "RPO, bulk, campus & overseas recruitment",
          "Payroll, labour law compliance & verification",
        ],
        href: "/services/staffing",
        image: "/images/industry-corporate.webp",
      },
      {
        id: "distribution",
        icon: "Boxes",
        name: "SGRG Distribution",
        tagline: "White Goods & Mobile Distribution House",
        description:
          "A distribution house for white goods and mobile phones across Uttar Pradesh and Uttarakhand, covering the full route from warehouse to retail counter.",
        points: [
          "White goods & mobile phone distribution",
          "Demand generation & product marketing",
          "Route management & last-mile logistics",
          "Inventory, sales data & retail channel development",
        ],
        href: "/services/distribution",
        image: "/images/division-distribution.jpg",
      },
    ],
  },
  {
    slug: "sgrg-technologies",
    name: "SGRG Technologies",
    legal: "SGRG Technologies Pvt. Ltd.",
    tagline: "Sentio Mind — Understand Yourself, At Your Own Pace",
    description:
      "SGRG Technologies is the innovation arm of the group and the team behind Sentio Mind — a personal wellbeing app now live on the App Store and Google Play. Sentio Mind helps people notice how they feel, understand their patterns and grow a little every day, combining AI, psychology and everyday habit science with real people when they are needed. It is private by design and compliant with the DPDP Act, 2023.",
    heroImage: "/images/hero-slider-2.jpg",
    logoImage: "/images/sentio-logo.png",
    websiteUrl: "https://www.sentiomind.in/",
    appLinks: {
      appStore: "https://apps.apple.com/in/app/sentio-mind/id6809874565",
      playStore: "https://play.google.com/store/apps/details?id=com.sentiomind",
    },
    focus: [
      "Sentio Mind — live on iOS and Android",
      "Daily check-ins, patterns and habit science",
      "AI and psychology, with real people when needed",
      "Private by design · DPDP Act 2023 compliant",
    ],
    highlights: [
      { label: "Product", value: "Sentio Mind" },
      { label: "Status", value: "Live on iOS & Android" },
      { label: "Privacy", value: "DPDP Act 2023 Compliant" },
    ],
    cta: {
      eyebrow: "Sentio Mind",
      title: "Understand Yourself, At Your Own Pace",
      description:
        "Sentio Mind is live on the App Store and Google Play. Notice how you feel, understand your patterns, and grow a little every day.",
    },
  },
];

export function getCompanyBySlug(slug: string): Company | undefined {
  return companies.find((c) => c.slug === slug);
}
