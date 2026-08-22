export interface Company {
  slug: string;
  name: string;
  legal: string;
  tagline: string;
  description: string;
  heroImage: string;
  logoImage?: string;
  websiteUrl?: string;
  focus: string[];
  highlights: { label: string; value: string }[];
  extras?: string[];
}

export const companies: Company[] = [
  {
    slug: "rajendra-company",
    name: "Rajendra & Company",
    legal: "Rajendra & Company",
    tagline: "Construction Materials Trading & Supply Since 1997",
    description:
      "Established as the founding venture of SGRG Group, Rajendra & Company is one of India's trusted names in construction materials trading and supply. With a fleet of 500+ trucks and tippers, we ensure timely delivery of aggregates, fly ash, sand, bitumen, coal, cement, iron & steel, and paints to mega infrastructure projects across India.",
    heroImage: "/images/rajendra-banner.png",
    focus: [
      "Building materials procurement & supply",
      "Fleet logistics with 500+ trucks/tippers",
      "Long-term infrastructure project partnerships",
      "Pan-India material sourcing network",
    ],
    highlights: [
      { label: "Fleet Size", value: "500+ Trucks & Tippers" },
      { label: "Experience", value: "25+ Years" },
      { label: "Materials", value: "8 Product Categories" },
    ],
  },
  {
    slug: "sgrg-infra-solutions",
    name: "SGRG Infra Solutions",
    legal: "SGRG Infra Solutions Pvt. Ltd.",
    tagline: "Aggregate & Fly Ash Transportation at Scale",
    description:
      "SGRG Infra Solutions specializes in large-scale logistics for aggregate and fly ash transportation, serving India's most demanding infrastructure projects. With a network of 1000+ affiliated trucks and deep operational expertise, we move the raw materials that build India's highways, bridges, and urban developments.",
    heroImage: "/images/infra-photo-1.jpg",
    focus: [
      "Aggregate transportation & logistics",
      "Fly ash supply chain management",
      "Highway & infrastructure project logistics",
      "1000+ affiliated truck network",
    ],
    highlights: [
      { label: "Affiliated Trucks", value: "1000+" },
      { label: "Speciality", value: "Aggregate & Fly Ash" },
      { label: "Reach", value: "Pan-India" },
    ],
  },
  {
    slug: "sgrg-automobiles",
    name: "SGRG Automobiles",
    legal: "SGRG Automobiles Pvt. Ltd.",
    tagline: "Authorized Tata Motors Commercial Vehicle Workshop",
    description:
      "SGRG Automobiles operates as an authorized Tata Motors commercial vehicle service station — one of the largest in Uttar Pradesh. We provide comprehensive maintenance, repair, and servicing for commercial vehicle fleets, ensuring maximum uptime and operational efficiency for transporters across the region.",
    heroImage: "/images/automobiles-photo.jpg",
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
  },
  {
    slug: "sgrg-services",
    name: "SGRG Services",
    legal: "SGRG Services Pvt. Ltd.",
    tagline: "Consumer Brand Distribution Across UP & Uttarakhand",
    description:
      "SGRG Services manages end-to-end consumer brand distribution, covering demand generation, product marketing, route management, inventory data management, and distribution logistics across Uttar Pradesh and Uttarakhand. We are trusted distribution partners for leading consumer electronics and lifestyle brands.",
    heroImage: "/images/services-photo.jpg",
    focus: [
      "Consumer brand distribution",
      "Demand generation & product marketing",
      "Route management & logistics",
      "UP & Uttarakhand coverage",
    ],
    highlights: [
      { label: "Coverage", value: "UP & Uttarakhand" },
      { label: "Brands", value: "Leading Consumer Brands" },
      { label: "Services", value: "End-to-End Distribution" },
    ],
    extras: ["Oppo", "Philips", "Usha", "VU", "Zebronics"],
  },
  {
    slug: "sgrg-technologies",
    name: "SGRG Technologies",
    legal: "SGRG Technologies Pvt. Ltd.",
    tagline: "Sentio Mind — AI-Powered Behavioural Intelligence",
    description:
      "SGRG Technologies is the innovation arm of the group, developing Sentio Mind — an AI-powered behavioural intelligence platform. Sentio Mind leverages advanced artificial intelligence to deliver deep insights into human behaviour patterns, enabling data-driven decision making across industries.",
    heroImage: "/images/hero-slider-2.jpg",
    logoImage: "/images/sentio.png",
    websiteUrl: "https://www.sentiomind.in/",
    focus: [
      "Sentio Mind AI platform",
      "Behavioural intelligence analytics",
      "AI-driven decision making",
      "Cross-industry intelligence solutions",
    ],
    highlights: [
      { label: "Product", value: "Sentio Mind" },
      { label: "Domain", value: "Behavioural AI" },
      { label: "Approach", value: "Data-Driven Intelligence" },
    ],
  },
];

export function getCompanyBySlug(slug: string): Company | undefined {
  return companies.find((c) => c.slug === slug);
}
