import type { Story } from "@/components/services/ScrollStory";
import {
  distributionBrands,
  distributionCoverage,
  distributionServices,
} from "@/data/distribution";
import { products } from "@/data/products";
import { workforceServices } from "@/data/services";

/**
 * Content for the individual service pages at /services/[slug].
 * All five share one template: src/components/services/ServiceDetail.tsx.
 *
 * ⚠️ To confirm with SGRG before launch: the workshop claims on the vehicle
 * page (diagnostics, genuine parts, AMC), the sectors listed on the materials
 * page (water, real estate), and the Distribution copy.
 */

interface IconLabel {
  icon: string;
  label: string;
}

export interface ServiceOffering {
  title: string;
  description?: string;
  image: string;
  /** Shown until `image` exists in /public. */
  fallback?: string;
  /** CSS object-position. */
  position?: string;
  icon: string;
  href?: string;
}

export interface ServiceDetail {
  slug: string;
  /** Short name for menus, breadcrumbs and cross-links. */
  navLabel: string;
  company: string;
  companyHref: string;
  title: string;
  intro: string;
  metaTitle: string;
  metaDescription: string;
  heroImage: string;
  heroPosition: string;
  /** Set when the artwork has signage that must stay clear of the headline. */
  heroNarrow?: boolean;
  primaryCta: { label: string; href: string };
  facts: {
    icon: string;
    /** Counts up from zero when it scrolls into view. */
    count?: number;
    suffix?: string;
    value?: string;
    label: string;
  }[];
  offerings: {
    heading: string;
    description: string;
    /** "tile" puts the label under the photo, "overlay" over it. */
    variant: "tile" | "overlay";
    items: ServiceOffering[];
    link?: { label: string; href: string };
  };
  band: {
    eyebrow: string;
    heading: string;
    description: string;
    image: string;
    imageAlt: string;
    items: IconLabel[];
  };
  process: { heading: string; steps: IconLabel[] };
  reasons: { heading: string; items: IconLabel[] };
  /** Full service list with descriptions. */
  included?: {
    heading: string;
    description: string;
    items: { icon: string; title: string; description: string }[];
  };
  brands?: { name: string; category: string }[];
  /** Scroll-played video section, shown after the offerings. */
  story?: Story;
  /** Shows FieldTrack Pro, the system the field team works on. */
  fieldSystem?: boolean;
  coverage?: { label: string; detail: string }[];
  sectors?: {
    heading: string;
    description: string;
    items: {
      icon: string;
      label: string;
      image: string;
      /** Shown until `image` exists in /public. */
      fallback?: string;
      position?: string;
    }[];
  };
  business?: {
    heading: string;
    description: string;
    image: string;
    imageAlt: string;
    points: string[];
  };
  closing: { heading: string; description: string; label: string; href: string };
}

const materialIcons: Record<string, string> = {
  "stone-aggregates": "Mountain",
  "fly-ash": "Factory",
  sand: "Shovel",
  bitumen: "Cylinder",
  coal: "Flame",
  cement: "Package",
  "iron-steel": "Construction",
  paints: "PaintBucket",
};

export const serviceDetails: ServiceDetail[] = [
  {
    slug: "materials-supply",
    navLabel: "Materials & Supply",
    company: "Rajendra & Company",
    companyHref: "/companies/rajendra-company",
    title: "Infrastructure Materials & Supply",
    intro:
      "Reliable sourcing, quality materials and timely delivery for large-scale infrastructure and construction projects.",
    metaTitle: "Infrastructure Materials & Supply | Rajendra & Company",
    metaDescription:
      "Stone aggregates, fly ash, sand, bitumen, coal, cement, steel and paints, supplied to infrastructure projects by Rajendra & Company on an owned fleet of 500+ trucks and tippers.",
    heroImage: "/images/detail-materials-hero.webp",
    heroPosition: "62% 60%",
    primaryCta: { label: "Enquire Now", href: "/contact?topic=quote" },
    facts: [
      { icon: "Truck", count: 500, suffix: "+", label: "Owned trucks & tippers" },
      { icon: "Layers", count: products.length, label: "Material categories" },
      { icon: "CalendarCheck", value: "1997", label: "Trading since" },
      { icon: "MapPin", count: 5, label: "Hubs across UP" },
    ],
    offerings: {
      heading: "A Complete Range of Construction Materials",
      description:
        "Sourced from verified quarries and manufacturers, with a focus on consistent quality and availability.",
      variant: "tile",
      items: products.map((product) => ({
        title: product.name,
        image:
          product.id === "fly-ash"
            ? "/images/detail-materials-flyash.webp"
            : product.image,
        icon: materialIcons[product.id] ?? "Package",
        href: "/products",
      })),
      link: { label: "See material details", href: "/products" },
    },
    band: {
      eyebrow: "Our Capabilities",
      heading: "From Quarry to Project Site",
      description:
        "End-to-end material supply with a strong vendor network, owned logistics and on-ground coordination.",
      image: "/images/detail-materials-band.webp",
      imageAlt: "Stone crushing plant with conveyors and aggregate stockpiles",
      items: [
        { icon: "Mountain", label: "Sourcing & Procurement" },
        { icon: "Truck", label: "Bulk Transportation" },
        { icon: "ShieldCheck", label: "Quality Assurance" },
        { icon: "CalendarCheck", label: "Supply Planning & Coordination" },
      ],
    },
    process: {
      heading: "Our Process",
      steps: [
        { icon: "ClipboardList", label: "Requirement & Planning" },
        { icon: "SearchCheck", label: "Sourcing & Quality Check" },
        { icon: "Truck", label: "Transportation & Delivery" },
        { icon: "HardHat", label: "On-Site Support" },
      ],
    },
    reasons: {
      heading: "Why Choose Us",
      items: [
        { icon: "ShieldCheck", label: "Consistent Quality" },
        { icon: "Zap", label: "Timely Delivery" },
        { icon: "Layers", label: "Large Supply Capacity" },
        { icon: "Network", label: "Reliable Vendor Network" },
        { icon: "Users", label: "Experienced On-Ground Team" },
      ],
    },
    sectors: {
      heading: "Industries & Projects",
      description:
        "Supplying materials for diverse infrastructure and construction requirements.",
      items: [
        {
          icon: "TrafficCone",
          label: "Highways & Expressways",
          image: "/images/client-apco-infratech.jpg",
          position: "50% 62%",
        },
        {
          icon: "Building2",
          label: "Commercial & Industrial Construction",
          image: "/images/rajendra-photo-3.jpg",
        },
        {
          icon: "Droplets",
          label: "Irrigation & Water Projects",
          image: "/images/detail-sector-water.webp",
        },
        {
          icon: "Landmark",
          label: "Real Estate & Urban Infrastructure",
          image: "/images/detail-sector-realestate.webp",
        },
      ],
    },
    closing: {
      heading: "Let's Build Together",
      description:
        "Discuss your material requirements, project timelines and supply plans with our team.",
      label: "Request a Quote",
      href: "/contact?topic=quote",
    },
  },
  {
    slug: "logistics-transportation",
    navLabel: "Logistics & Transportation",
    company: "SGRG Infra Solutions",
    companyHref: "/companies/sgrg-infra-solutions",
    title: "Infrastructure Logistics & Transportation",
    intro:
      "End-to-end logistics, fleet operations and transporter support for infrastructure, highway and construction projects.",
    metaTitle: "Infrastructure Logistics & Transportation | SGRG Infra Solutions",
    metaDescription:
      "Aggregate and fly ash transportation, fleet operations and transporter support from SGRG Infra Solutions, with a network of 1000+ affiliated trucks.",
    heroImage: "/images/detail-logistics-hero.webp",
    heroPosition: "30% 60%",
    primaryCta: { label: "Enquire Now", href: "/contact?topic=logistics" },
    facts: [
      { icon: "Truck", count: 1000, suffix: "+", label: "Affiliated trucks" },
      { icon: "Waypoints", value: "North India", label: "UP and beyond" },
      { icon: "TrafficCone", value: "Highways", label: "And project logistics" },
      { icon: "Mountain", value: "Bulk", label: "Aggregate & fly ash" },
    ],
    offerings: {
      heading: "Our Logistics Services",
      description:
        "Reliable, scalable and project-ready transportation for bulk materials and infrastructure requirements.",
      variant: "overlay",
      items: [
        {
          title: "Aggregate Transportation",
          description: "Quarry to site, matched to your construction schedule.",
          image: "/images/service-materials.webp",
          icon: "Mountain",
        },
        {
          title: "Fly Ash Logistics",
          description: "Bulk movement from power plants to point of use.",
          image: "/images/detail-logistics-flyash.webp",
          icon: "Factory",
        },
        {
          title: "Transporter Support & Management",
          description: "Driver training, health camps and real-time load matching.",
          image: "/images/detail-logistics-transporter.webp",
          icon: "Truck",
        },
      ],
    },
    band: {
      eyebrow: "Our Capabilities",
      heading: "Built for Large-Scale Infra Projects",
      description:
        "A strong fleet, operational control and on-ground coordination for timely, safe material movement.",
      image: "/images/detail-logistics-band.webp",
      imageAlt: "Expressway curving through farmland at sunrise",
      items: [
        { icon: "Truck", label: "Fleet Operations" },
        { icon: "MapPin", label: "Route & Movement Planning" },
        { icon: "ShieldCheck", label: "Fleet Monitoring" },
        { icon: "ChartColumn", label: "Project-Wise Logistics Support" },
      ],
    },
    process: {
      heading: "How We Work",
      steps: [
        { icon: "ClipboardList", label: "Requirement Brief" },
        { icon: "Waypoints", label: "Planning & Allocation" },
        { icon: "Truck", label: "Material Transportation" },
        { icon: "ShieldCheck", label: "Real-Time Coordination" },
        { icon: "FileCheck", label: "Delivery & Reporting" },
      ],
    },
    reasons: {
      heading: "Why Partner With Us",
      items: [
        { icon: "Zap", label: "High Fleet Availability" },
        { icon: "Layers", label: "Project-Ready Operations" },
        { icon: "ShieldCheck", label: "Timely & Reliable Delivery" },
        { icon: "Users", label: "Experienced Operations Team" },
        { icon: "Cog", label: "Flexible & Scalable Support" },
      ],
    },
    sectors: {
      heading: "Industries & Projects We Serve",
      description:
        "Logistics support for infrastructure, construction and bulk material supply.",
      items: [
        {
          icon: "TrafficCone",
          label: "Highways & Expressways",
          image: "/images/client-mahakaleshwar.jpg",
          position: "50% 70%",
        },
        {
          icon: "Waypoints",
          label: "Bridges & Infrastructure",
          image: "/images/detail-sector-bridges.webp",
        },
        {
          icon: "HardHat",
          label: "Construction Projects",
          image: "/images/rajendra-photo-2.jpg",
          position: "50% 78%",
        },
        {
          icon: "Factory",
          label: "Cement & Industrial Projects",
          image: "/images/detail-sector-cement.webp",
        },
      ],
    },
    closing: {
      heading: "Let's Move Your Project Forward",
      description:
        "Get a custom logistics plan for your infrastructure or construction requirement.",
      label: "Request a Quote",
      href: "/contact?topic=logistics",
    },
  },
  {
    slug: "commercial-vehicle-services",
    navLabel: "Commercial Vehicle Services",
    company: "SGRG Automobiles",
    companyHref: "/companies/sgrg-automobiles",
    title: "Commercial Vehicle Services",
    intro:
      "Authorised Tata Motors service partner for commercial vehicles, offering maintenance, repairs and fleet support.",
    metaTitle: "Commercial Vehicle Services | SGRG Automobiles",
    metaDescription:
      "Authorised Tata Motors commercial vehicle workshop in Uttar Pradesh: preventive maintenance, repairs, spares and fleet service plans from SGRG Automobiles.",
    heroImage: "/images/detail-vehicles-hero.webp",
    heroPosition: "0% 60%",
    heroNarrow: true,
    primaryCta: { label: "Book a Service", href: "/contact?topic=service" },
    facts: [
      { icon: "ShieldCheck", value: "Authorised", label: "Tata Motors partner" },
      { icon: "Wrench", value: "End-to-End", label: "Vehicle servicing" },
      { icon: "Truck", value: "Fleet", label: "Maintenance contracts" },
      { icon: "MapPin", value: "Uttar Pradesh", label: "Workshop location" },
    ],
    offerings: {
      heading: "Our Services",
      description:
        "Service and maintenance that keeps your commercial vehicles road-ready and productive.",
      variant: "overlay",
      items: [
        {
          title: "Preventive Maintenance",
          description: "Scheduled servicing that catches faults early.",
          image: "/images/division-workforce.jpg",
          icon: "Wrench",
        },
        {
          title: "Repairs & Overhaul",
          description: "From minor repairs to major engine work.",
          image: "/images/detail-vehicles-repairs.webp",
          icon: "Cog",
        },
        {
          title: "Tyre, Battery & Spares",
          description: "Replacement parts fitted at the workshop.",
          image: "/images/detail-vehicles-tyres.webp",
          icon: "CircleDot",
        },
        {
          title: "Fleet Service Plans",
          description: "Planned maintenance across all your vehicles.",
          image: "/images/detail-vehicles-fleet.webp",
          icon: "Truck",
        },
      ],
    },
    band: {
      eyebrow: "Our Facility",
      heading: "Built for Uptime & Reliability",
      description:
        "A well-equipped service facility for commercial vehicles, from routine service to major repairs.",
      image: "/images/detail-vehicles-band.webp",
      imageAlt: "Truck with its bonnet open in a commercial vehicle workshop",
      items: [
        { icon: "Warehouse", label: "Modern Workshop" },
        { icon: "MonitorCheck", label: "Advanced Diagnostics" },
        { icon: "Cog", label: "Genuine Tata Motors Parts" },
        { icon: "Users", label: "Trained Technicians" },
      ],
    },
    process: {
      heading: "Our Service Process",
      steps: [
        { icon: "CalendarCheck", label: "Book a Service" },
        { icon: "ClipboardList", label: "Vehicle Assessment" },
        { icon: "Wrench", label: "Service & Repair" },
        { icon: "ShieldCheck", label: "Quality Check" },
        { icon: "Truck", label: "Vehicle Handover" },
      ],
    },
    reasons: {
      heading: "Why Choose SGRG Automobiles",
      items: [
        { icon: "Award", label: "Authorised Service Partner" },
        { icon: "Zap", label: "Skilled Technicians" },
        { icon: "Layers", label: "Genuine Parts" },
        { icon: "Clock", label: "Minimised Downtime" },
        { icon: "Handshake", label: "Fleet-Friendly Solutions" },
      ],
    },
    business: {
      heading: "Fleet & Business Solutions",
      description:
        "Dedicated service and maintenance support for transporters, infrastructure companies and large fleet operators.",
      image: "/images/detail-vehicles-business.webp",
      imageAlt: "Row of commercial trucks parked at dusk",
      points: [
        "Annual Maintenance Contracts (AMC)",
        "Dedicated Fleet Support",
        "Priority Service & Turnaround",
        "Service Records & Reports",
      ],
    },
    closing: {
      heading: "Keep Your Fleet Always On the Move",
      description:
        "Book a service, discuss a fleet plan, or get support for your commercial vehicles.",
      label: "Book a Service Now",
      href: "/contact?topic=service",
    },
  },
  {
    slug: "staffing",
    navLabel: "Staffing & Workforce",
    company: "SGRG Services",
    companyHref: "/companies/sgrg-services",
    title: "Staffing & Workforce Solutions",
    intro:
      "Recruitment, staffing and HR services for corporates, hospitals, IT companies and every other industry, anywhere in India.",
    metaTitle: "Staffing & Workforce Solutions | SGRG Services",
    metaDescription:
      "SGRG Workforce Solutions: Pan India recruitment, permanent and contract staffing, healthcare and IT hiring, RPO, payroll and labour law compliance.",
    heroImage: "/images/staffing-hero.webp",
    heroPosition: "90% 50%",
    heroNarrow: true,
    story: {
      heading: "White-collar hiring, up close",
      description: "Scroll to step into the workplaces we hire for.",
      chapters: [
        {
          video: "/videos/staffing-corporate.mp4",
          poster: "/videos/staffing-corporate.jpg",
          tag: "Corporate",
          title: "Leadership, finance, HR and administration",
          text: "Office, specialist and leadership positions, with role-mapped sourcing and structured screening.",
        },
        {
          video: "/videos/staffing-healthcare.mp4",
          poster: "/videos/staffing-healthcare.jpg",
          tag: "Healthcare",
          title: "Doctors, nurses and paramedics",
          text: "Clinical and allied professionals, with identity, education and employment checks before they join.",
        },
        {
          video: "/videos/staffing-it.mp4",
          poster: "/videos/staffing-it.jpg",
          tag: "Technology",
          title: "IT teams on C2H and C2C",
          text: "Contract-to-Hire, Contract-to-Contract and project-based IT staffing.",
        },
      ],
    },
    primaryCta: { label: "Hire Workforce", href: "/contact?topic=staffing" },
    facts: [
      { icon: "UserCheck", value: "End-to-End", label: "Manpower solutions" },
      { icon: "ShieldCheck", value: "Verified", label: "Compliant workforce" },
      { icon: "Zap", value: "Scalable", label: "Flexible deployment" },
      { icon: "MapPin", value: "Pan India", label: "Service coverage" },
    ],
    offerings: {
      heading: "Our Staffing Solutions",
      description:
        "Workforce solutions matched to your business and operational requirements.",
      variant: "tile",
      items: [
        {
          title: "Permanent Staffing",
          image: "/images/industry-corporate.webp",
          icon: "UserCheck",
        },
        {
          title: "Healthcare Staffing",
          image: "/images/industry-healthcare.webp",
          icon: "HeartPulse",
        },
        {
          title: "IT - C2H / C2C",
          image: "/images/industry-it.webp",
          icon: "MonitorCheck",
        },
        {
          title: "Bulk Hiring",
          image: "/images/staffing-bulk.webp",
          icon: "Users",
        },
      ],
      link: { label: "See everything we handle", href: "#included" },
    },
    band: {
      eyebrow: "Our Capabilities",
      heading: "Workforce for Every Business Need",
      description:
        "From corporate and specialist roles to operational teams, we find, verify and manage the people you need.",
      image: "/images/industry-bfsi.webp",
      imageAlt: "Bank officer taking a couple through their documents",
      items: [
        { icon: "Users", label: "Recruitment & Sourcing" },
        { icon: "FileSearch", label: "Background Verification" },
        { icon: "CalendarCheck", label: "Onboarding & Deployment" },
        { icon: "Receipt", label: "Payroll & Compliance" },
        { icon: "Headset", label: "Ongoing Support" },
      ],
    },
    process: {
      heading: "Our Process",
      steps: [
        { icon: "ClipboardList", label: "Requirement Understanding" },
        { icon: "Search", label: "Sourcing & Shortlisting" },
        { icon: "IdCard", label: "Verification & Screening" },
        { icon: "UserPlus", label: "Onboarding & Deployment" },
        { icon: "Headset", label: "Ongoing Support" },
      ],
    },
    reasons: {
      heading: "Why Choose SGRG Services",
      items: [
        { icon: "ShieldCheck", label: "Verified & Reliable Talent" },
        { icon: "Zap", label: "Faster Turnaround" },
        { icon: "Layers", label: "Flexible Engagement Models" },
        { icon: "Award", label: "Compliant With Labour Regulations" },
        { icon: "Users", label: "Experienced Operations Team" },
      ],
    },
    included: {
      heading: "Everything We Handle",
      description:
        "Fourteen more services, from healthcare and IT hiring to payroll, training and HR advisory.",
      items: workforceServices,
    },
    sectors: {
      heading: "Industries We Serve",
      description:
        "White-collar and blue-collar talent, covering all industries Pan India.",
      // Photos named industry-*.webp are planned; until a file exists the page
      // shows `fallback`, or an icon panel. See IMAGE-PROMPTS-STAFFING.md.
      items: [
        {
          icon: "HeartPulse",
          label: "Healthcare & Pharmaceuticals",
          image: "/images/industry-healthcare.webp",
        },
        {
          icon: "MonitorCheck",
          label: "IT & ITES",
          image: "/images/industry-it.webp",
        },
        {
          icon: "Landmark",
          label: "Banking, Financial Services & Insurance",
          image: "/images/industry-bfsi.webp",
        },
        {
          icon: "Building2",
          label: "Corporate & Facility Operations",
          image: "/images/industry-corporate.webp",
          fallback: "/images/detail-sector-corporate.webp",
        },
        {
          icon: "GraduationCap",
          label: "Education & Training",
          image: "/images/industry-education.webp",
        },
        {
          icon: "ConciergeBell",
          label: "Hospitality & Tourism",
          image: "/images/industry-hospitality.webp",
        },
        {
          icon: "RadioTower",
          label: "Telecom & Technology",
          image: "/images/industry-telecom.webp",
        },
        {
          icon: "ShoppingCart",
          label: "E-commerce & FMCG",
          image: "/images/industry-ecommerce.webp",
        },
        {
          icon: "Store",
          label: "Retail & Distribution",
          image: "/images/industry-retail.webp",
          fallback: "/images/detail-distribution-aisle.webp",
        },
        {
          icon: "Plane",
          label: "Aviation & Automobile",
          image: "/images/industry-aviation.webp",
        },
        {
          icon: "Truck",
          label: "Logistics & Transportation",
          image: "/images/industry-logistics.webp",
          fallback: "/images/detail-sector-logistics.webp",
        },
        {
          icon: "Factory",
          label: "Manufacturing & Industrial",
          image: "/images/industry-manufacturing.webp",
          fallback: "/images/detail-sector-manufacturing.webp",
        },
        {
          icon: "HardHat",
          label: "Construction & Infrastructure",
          image: "/images/industry-infrastructure.webp",
          fallback: "/images/workforce-hero.jpg",
        },
        {
          icon: "Fuel",
          label: "Oil, Gas & Energy",
          image: "/images/industry-energy.webp",
        },
        {
          icon: "Wheat",
          label: "Agriculture & Food Processing",
          image: "/images/industry-agriculture.webp",
        },
      ],
    },
    closing: {
      heading: "Build Your Workforce With Us",
      description:
        "Discuss your manpower needs and get a workforce plan for your business.",
      label: "Request a Proposal",
      href: "/contact?topic=staffing",
    },
  },
  {
    slug: "distribution",
    navLabel: "Distribution & Retail",
    company: "SGRG Services",
    companyHref: "/companies/sgrg-services",
    title: "White Goods & Mobile Distribution",
    intro:
      "From the brand's warehouse to the retail counter: stocking, demand generation, merchandising and last-mile delivery as one managed service.",
    metaTitle: "White Goods & Mobile Distribution | SGRG Services",
    metaDescription:
      "SGRG Distribution is a white goods and mobile distribution house covering Uttar Pradesh and Uttarakhand for Oppo, Philips, Usha, VU, Zebronics and RR Kabel.",
    heroImage: "/images/division-distribution.jpg",
    heroPosition: "50% 45%",
    primaryCta: { label: "Partner With Us", href: "/contact?topic=partnership" },
    facts: [
      {
        icon: "Handshake",
        count: distributionBrands.length,
        label: "Brands distributed",
      },
      { icon: "Boxes", value: "End-to-End", label: "Managed distribution" },
      { icon: "Truck", value: "In-House", label: "Fleet & field teams" },
      { icon: "MapPin", value: "UP", label: "& Uttarakhand" },
    ],
    offerings: {
      heading: "Our Distribution Services",
      description:
        "Everything a brand needs to reach retail counters across the territory.",
      variant: "overlay",
      items: [
        {
          title: "Warehousing & Stock Control",
          description: "Secure storage, stock rotation and damage control.",
          image: "/images/detail-distribution-aisle.webp",
          icon: "Warehouse",
        },
        {
          title: "Retail Channel Development",
          description: "New counters opened and dealers onboarded.",
          image: "/images/detail-distribution-retail.webp",
          icon: "Store",
        },
        {
          title: "Last-Mile Logistics",
          description: "Route-planned delivery to every retail counter.",
          image: "/images/detail-sector-logistics.webp",
          icon: "Truck",
        },
        {
          title: "Sales & Inventory Data",
          description: "See what is selling, and where.",
          image: "/images/svc-inventory-data.jpg",
          icon: "ChartColumn",
        },
      ],
      link: { label: "See all eight services", href: "#included" },
    },
    brands: distributionBrands,
    band: {
      eyebrow: "Our Capabilities",
      heading: "From Brand Warehouse to Retail Counter",
      description:
        "Our own fleet moves the stock and our own staffing division runs the field team, so nothing waits on a third party.",
      image: "/images/svc-wf-retail-promoters.jpg",
      imageAlt: "Shopkeeper showing a kitchen appliance to a customer",
      items: [
        { icon: "Boxes", label: "Channel Distribution" },
        { icon: "Megaphone", label: "Demand Generation" },
        { icon: "ClipboardList", label: "Merchandising & Display" },
        { icon: "Headset", label: "After-Sales Coordination" },
      ],
    },
    process: {
      heading: "Our Process",
      steps: [
        { icon: "MapPin", label: "Territory Planning" },
        { icon: "Warehouse", label: "Stocking & Placement" },
        { icon: "Megaphone", label: "Sell-Out Activity" },
        { icon: "Truck", label: "Route Replenishment" },
        { icon: "ChartColumn", label: "Sales Reporting" },
      ],
    },
    reasons: {
      heading: "Why Brands Work With Us",
      items: [
        { icon: "Truck", label: "Our Own Logistics" },
        { icon: "Network", label: "Territory Depth" },
        { icon: "Users", label: "In-House Field Staff" },
        { icon: "Gauge", label: "Visible Sell-Out" },
        { icon: "ShieldCheck", label: "Stock Accountability" },
      ],
    },
    included: {
      heading: "Everything We Handle",
      description:
        "Eight services covering the full route to retail, and the sales data that comes back.",
      items: distributionServices,
    },
    fieldSystem: true,
    coverage: distributionCoverage,
    closing: {
      heading: "Put Your Brand on More Counters",
      description:
        "A brand looking for coverage, or a retailer wanting to stock our lines? Tell us what you need.",
      label: "Start a Conversation",
      href: "/contact?topic=partnership",
    },
  },
];

export function getServiceDetail(slug: string): ServiceDetail | undefined {
  return serviceDetails.find((service) => service.slug === slug);
}
