/**
 * SGRG Services — Distribution division (white goods & mobile distribution house).
 *
 * ⚠️ Brand list is confirmed. Figures are NOT: anything numeric here needs
 * sign-off from SGRG before this page is published.
 */

export interface DistributionService {
  id: string;
  icon: string;
  title: string;
  description: string;
}

export const distributionIntro = {
  name: "SGRG Distribution",
  tagline: "White Goods & Mobile Distribution House",
  description:
    "The distribution division of SGRG Services. We take white goods, consumer appliances, electricals and mobile phones from the brand's warehouse to the retail counter across Uttar Pradesh and Uttarakhand — handling stocking, demand generation, merchandising and last-mile delivery as a single managed service.",
};

/** Confirmed brand relationships. RR Kabel added 13 Dec 2026. */
export const distributionBrands: { name: string; category: string }[] = [
  { name: "Oppo", category: "Mobile Phones" },
  { name: "Philips", category: "Consumer Appliances" },
  { name: "Usha", category: "White Goods" },
  { name: "VU", category: "Televisions" },
  { name: "Zebronics", category: "Consumer Electronics" },
  { name: "RR Kabel", category: "Wires & Electricals" },
];

export const distributionServices: DistributionService[] = [
  {
    id: "channel-distribution",
    icon: "Boxes",
    title: "Channel Distribution",
    description:
      "Stock movement from brand depots to dealers, multi-brand outlets and modern retail, with coverage planned by territory rather than left to demand.",
  },
  {
    id: "demand-generation",
    icon: "Megaphone",
    title: "Demand Generation",
    description:
      "In-market activity that moves stock off the shelf — promoter deployment, in-store visibility, local campaigns and seasonal push.",
  },
  {
    id: "retail-development",
    icon: "Store",
    title: "Retail Channel Development",
    description:
      "Opening and servicing new counters, onboarding dealers, and widening a brand's reach into tier-2 and tier-3 towns across the territory.",
  },
  {
    id: "merchandising",
    icon: "ClipboardList",
    title: "Merchandising & Display",
    description:
      "Shelf presence, branding material, display compliance and planogram execution, checked on the ground rather than reported from a desk.",
  },
  {
    id: "warehousing",
    icon: "Warehouse",
    title: "Warehousing & Stock Control",
    description:
      "Secure storage, batch handling, stock rotation and damage control, with inventory visibility back to the brand.",
  },
  {
    id: "last-mile",
    icon: "Route",
    title: "Last-Mile Logistics",
    description:
      "Route-planned delivery to retail counters using the group's own fleet capability, so replenishment does not wait on third-party transport.",
  },
  {
    id: "sales-data",
    icon: "Gauge",
    title: "Sales & Inventory Data",
    description:
      "Secondary sales reporting, stock-at-counter visibility and territory performance data, so brands can see what is actually selling where.",
  },
  {
    id: "after-sales",
    icon: "Headset",
    title: "After-Sales Coordination",
    description:
      "Coordination between dealers, service partners and the brand on replacements, warranty claims and defective stock.",
  },
];

export const distributionProcess = [
  {
    step: 1,
    title: "Territory Planning",
    description:
      "We map the brand's target geography against existing counters, gaps and competitor presence before a single unit ships.",
  },
  {
    step: 2,
    title: "Stocking & Placement",
    description:
      "Stock is warehoused, allocated by territory, and placed with dealers against agreed coverage and credit terms.",
  },
  {
    step: 3,
    title: "Sell-Out Activity",
    description:
      "Promoters, merchandising and local demand generation convert placement into actual sales at the counter.",
  },
  {
    step: 4,
    title: "Replenish & Report",
    description:
      "Route-planned replenishment keeps counters stocked, with secondary sales and inventory data reported back to the brand.",
  },
];

export const distributionAdvantages = [
  {
    icon: "Truck",
    title: "Our Own Logistics",
    description:
      "Replenishment runs on group fleet capability, not on whoever is available that week.",
  },
  {
    icon: "Network",
    title: "Territory Depth",
    description:
      "Established counter relationships across Uttar Pradesh and Uttarakhand, including tier-2 and tier-3 towns.",
  },
  {
    icon: "Users",
    title: "Staffed In-House",
    description:
      "Promoters and field teams come from our own staffing division, so headcount scales without a third party in the middle.",
  },
  {
    icon: "Gauge",
    title: "Visible Sell-Out",
    description:
      "Brands see secondary sales and stock position, not just what left the depot.",
  },
  {
    icon: "ShieldCheck",
    title: "Stock Accountability",
    description:
      "Controlled warehousing, batch handling and damage reporting, with a clear chain of custody.",
  },
  {
    icon: "Store",
    title: "One Managed Service",
    description:
      "Warehousing, field force, logistics and reporting under a single commercial arrangement.",
  },
];

export const distributionCoverage: { label: string; detail: string }[] = [
  { label: "Kanpur", detail: "Head office & primary distribution base" },
  { label: "Lucknow", detail: "Corporate office & regional hub" },
  { label: "Unnao", detail: "Operational hub" },
  { label: "Varanasi", detail: "Operational hub" },
  { label: "Gorakhpur", detail: "Operational hub" },
  { label: "Uttarakhand", detail: "Extended distribution territory" },
];
