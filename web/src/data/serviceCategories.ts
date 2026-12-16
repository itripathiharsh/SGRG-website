import { distributionServices } from "@/data/distribution";
import { products } from "@/data/products";

/**
 * The six service lines on /services. `id` doubles as the URL hash, so
 * /services#workforce opens the page with that filter already applied.
 */
export interface ServiceCategory {
  id: string;
  /** Short label for the filter. */
  label: string;
  company: string;
  title: string;
  description: string;
  /** Without one, the card shows the Sentio Mind logo panel. */
  image?: string;
  imageAlt?: string;
  /** CSS object-position, for photos whose subject is off-centre. */
  imagePosition?: string;
  /** Everything included, listed when the filter is selected. */
  services: string[];
  href: string;
  linkLabel: string;
  ctaHref: string;
  ctaLabel: string;
}

export const serviceCategories: ServiceCategory[] = [
  {
    id: "materials",
    label: "Materials & Supply",
    company: "Rajendra & Company",
    title: "Infrastructure Materials & Supply",
    description:
      "Construction materials sourced from verified quarries and manufacturers, delivered to site on our own fleet.",
    image: "/images/service-materials.webp",
    imageAlt: "Stone aggregate stockpile and conveyor at a quarry",
    services: [
      ...products.map((product) => product.name),
      "Quality Control",
      "Vendor Management",
    ],
    href: "/services/materials-supply",
    linkLabel: "View all materials",
    ctaHref: "/contact?topic=quote",
    ctaLabel: "Request a Quote",
  },
  {
    id: "logistics",
    label: "Logistics",
    company: "SGRG Infra Solutions",
    title: "Infrastructure Logistics & Transportation",
    description:
      "Aggregate and fly ash movement for highway and infrastructure projects, with a network of 1000+ affiliated trucks.",
    image: "/images/service-logistics.webp",
    imageAlt: "SGRG tipper truck on a highway",
    imagePosition: "28% 50%",
    services: [
      "Aggregate Transportation",
      "Fly Ash Supply Chain",
      "Highway Project Logistics",
      "Affiliated Truck Network",
      "Route Management",
      "Driver Management",
      "Driver Training",
      "Driver Health Camps",
      "Idle Machinery Utilisation",
      "Real-Time Demand Matching",
    ],
    href: "/services/logistics-transportation",
    linkLabel: "About SGRG Infra Solutions",
    ctaHref: "/contact?topic=logistics",
    ctaLabel: "Discuss Your Route",
  },
  {
    id: "vehicles",
    label: "Vehicle Services",
    company: "SGRG Automobiles",
    title: "Commercial Vehicle Services",
    description:
      "Authorised Tata Motors servicing, repairs and fleet maintenance for commercial vehicles.",
    image: "/images/service-vehicles.webp",
    imageAlt: "The SGRG Automobiles workshop building",
    services: [
      "Authorised Tata Motors Servicing",
      "Commercial Vehicle Maintenance",
      "Commercial Vehicle Repair",
      "Fleet Maintenance Contracts",
    ],
    href: "/services/commercial-vehicle-services",
    linkLabel: "About SGRG Automobiles",
    ctaHref: "/contact?topic=service",
    ctaLabel: "Book a Service",
  },
  {
    id: "distribution",
    label: "Distribution",
    company: "SGRG Services",
    title: "Distribution & Retail Execution",
    description:
      "White goods and mobile phones, moved from brand warehouse to retail counter across UP and Uttarakhand.",
    image: "/images/division-distribution.jpg",
    imageAlt: "Warehouse worker scanning cartons",
    imagePosition: "38% 50%",
    services: distributionServices.map((service) => service.title),
    href: "/services/distribution",
    linkLabel: "Explore Distribution",
    ctaHref: "/contact?topic=partnership",
    ctaLabel: "Partner With Us",
  },
  {
    id: "workforce",
    label: "Workforce",
    company: "SGRG Services",
    title: "Workforce & People Solutions",
    description:
      "Pan India recruitment, staffing, payroll and labour law compliance for every industry.",
    image: "/images/industry-corporate.webp",
    imageAlt: "Professionals talking in a corporate office lobby",
    imagePosition: "50% 50%",
    services: [
      "Permanent & Contract Staffing",
      "Healthcare Staffing",
      "IT Staffing",
      "Executive Search & RPO",
      "Industrial, Site & Driver Manpower",
      "Bulk, Campus & Overseas Hiring",
      "Background Verification",
      "Payroll & Labour Law Compliance",
    ],
    href: "/services/staffing",
    linkLabel: "Explore Workforce Solutions",
    ctaHref: "/contact?topic=staffing",
    ctaLabel: "Request Talent",
  },
  {
    id: "technology",
    label: "Technology",
    company: "SGRG Technologies",
    title: "Technology & Digital Products",
    description:
      "The group's innovation arm and the team behind Sentio Mind, a personal wellbeing app for iOS and Android.",
    services: [
      "Sentio Mind for iOS",
      "Sentio Mind for Android",
      "Daily Check-Ins",
      "Personal Pattern Insights",
      "Everyday Habit Science",
      "Support From Real People",
    ],
    href: "/companies/sgrg-technologies",
    linkLabel: "About SGRG Technologies",
    ctaHref: "https://www.sentiomind.in/",
    ctaLabel: "Visit Sentio Mind",
  },
];
