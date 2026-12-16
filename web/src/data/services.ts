export interface ServiceOffering {
  title: string;
  image: string;
}

export interface ServiceAudience {
  id: string;
  label: string;
  description: string;
  services: ServiceOffering[];
}

export interface ProcessStep {
  step: number;
  title: string;
  description: string;
}

export interface WorkforceService {
  id: string;
  icon: string;
  title: string;
  description: string;
}

export interface WorkforceAdvantage {
  icon: string;
  title: string;
  description: string;
}

/* ─────────────────────────────────────────────
   DIVISION 1 — Infrastructure, Materials & Distribution
   ───────────────────────────────────────────── */

export const serviceProcess: ProcessStep[] = [
  {
    step: 1,
    title: "Requirement Analysis",
    description:
      "We understand your project scope, material requirements, timelines, and delivery expectations through detailed consultations.",
  },
  {
    step: 2,
    title: "Sourcing & Logistics",
    description:
      "Our procurement team sources materials from verified quarries and manufacturers while our fleet network plans optimal delivery routes.",
  },
  {
    step: 3,
    title: "Delivery & Support",
    description:
      "Timely delivery with real-time tracking, quality checks at every stage, and dedicated account management for ongoing projects.",
  },
];

export const serviceAudiences: ServiceAudience[] = [
  {
    id: "constructors",
    label: "For Constructors",
    description: "End-to-end material supply and logistics for infrastructure mega-projects.",
    services: [
      { title: "Quality Control", image: "/images/svc-quality-control.jpg" },
      { title: "Vendor Management", image: "/images/svc-vendor-management.jpg" },
      { title: "Route Management", image: "/images/svc-route-management.jpg" },
      { title: "Driver Management", image: "/images/svc-driver-management.jpg" },
    ],
  },
  {
    id: "manufacturers",
    label: "For Manufacturers",
    description: "White goods & mobile distribution, demand generation, and product marketing across UP & Uttarakhand.",
    services: [
      { title: "Demand Generation", image: "/images/svc-demand-generation.jpg" },
      { title: "Product Marketing", image: "/images/svc-product-marketing.jpg" },
      { title: "Distribution & Logistics", image: "/images/svc-distribution-logistics.jpg" },
      { title: "Inventory & Data Management", image: "/images/svc-inventory-data.jpg" },
    ],
  },
  {
    id: "transporters",
    label: "For Transporters",
    description: "Fleet management, driver training, and operational support for transport operators.",
    services: [
      { title: "Driver Training", image: "/images/svc-driver-training.jpg" },
      { title: "Health Camps", image: "/images/svc-health-camps.jpg" },
      { title: "Idle Machinery Utilisation", image: "/images/svc-idle-machinery.jpg" },
      { title: "Real-Time Demand Matching", image: "/images/svc-realtime-demand.jpg" },
    ],
  },
];

/* ─────────────────────────────────────────────
   DIVISION 2 — SGRG Workforce Solutions (Staffing)
   ───────────────────────────────────────────── */

export const workforceIntro = {
  name: "SGRG Workforce Solutions",
  tagline: "People, Payroll & Compliance — Managed End to End",
  description:
    "The staffing division of SGRG Services. We help organisations hire faster, deploy compliant manpower, and run payroll without administrative overhead — backed by 25+ years of on-ground operational experience across infrastructure, automotive, and distribution.",
};

/**
 * ⚠️ PLACEHOLDER FIGURES — not yet confirmed by the SGRG HR team.
 * Replace every `value` below with audited numbers before this page
 * goes live. Kept here so the layout can be reviewed locally.
 */
export const workforceStats: {
  value: number;
  suffix: string;
  label: string;
}[] = [
  { value: 1500, suffix: "+", label: "Workforce Deployed" },
  { value: 100, suffix: "+", label: "Client Partnerships" },
  { value: 5000, suffix: "+", label: "Verified Talent Pool" },
  { value: 48, suffix: "Hrs", label: "Avg. Shortlist Turnaround" },
];

/**
 * ⚠️ PLACEHOLDER CREDENTIALS — confirm each registration with HR/legal
 * before publishing. Do not claim a registration the entity does not hold.
 */
export const workforceCredentials: string[] = [
  "EPFO Registered",
  "ESIC Registered",
  "Contract Labour Licence",
  "GST Compliant",
  "Documented BGV Trail",
];

/** Everything We Handle. List and wording supplied by SGRG, 14 Dec 2026. */
export const workforceServices: WorkforceService[] = [
  {
    id: "healthcare",
    icon: "HeartPulse",
    title: "Healthcare Staffing & Recruitment",
    description:
      "Recruitment of doctors, nurses, medical officers, paramedics and healthcare professionals.",
  },
  {
    id: "it-staffing",
    icon: "MonitorCheck",
    title: "IT Staffing: C2C & C2H",
    description:
      "Contract-to-Contract, Contract-to-Hire and project-based IT staffing solutions.",
  },
  {
    id: "bgv",
    icon: "FileSearch",
    title: "Background Verification (BGV)",
    description:
      "Identity, address, education, employment and reference verification of candidates.",
  },
  {
    id: "executive-search",
    icon: "Award",
    title: "Executive Search & Leadership Hiring",
    description:
      "Recruitment for senior management, leadership and specialised positions.",
  },
  {
    id: "rpo",
    icon: "Network",
    title: "Recruitment Process Outsourcing (RPO)",
    description:
      "End-to-end recruitment support, from sourcing and screening to interview coordination and hiring.",
  },
  {
    id: "bulk-hiring",
    icon: "Users",
    title: "Bulk & Volume Hiring",
    description:
      "Large-scale recruitment across industries, functions and locations.",
  },
  {
    id: "overseas",
    icon: "Plane",
    title: "Overseas & International Recruitment",
    description:
      "International talent sourcing and overseas recruitment and placement services.",
  },
  {
    id: "campus",
    icon: "GraduationCap",
    title: "Campus & Fresher Recruitment",
    description:
      "Campus hiring, graduate recruitment and entry-level talent acquisition.",
  },
  {
    id: "apprenticeship",
    icon: "BadgeCheck",
    title: "Apprenticeship Management: NAPS & NATS",
    description:
      "Apprentice sourcing, onboarding and programme coordination.",
  },
  {
    id: "payroll",
    icon: "Receipt",
    title: "Payroll Management & HR Outsourcing",
    description:
      "Payroll processing, employee records, attendance and HR administration.",
  },
  {
    id: "compliance",
    icon: "Scale",
    title: "Statutory & Labour Law Compliance",
    description:
      "PF, ESIC, minimum wages and applicable labour law compliance support.",
  },
  {
    id: "training",
    icon: "Target",
    title: "Training & Skill Development",
    description:
      "Employee training, induction, soft skills and professional skill development.",
  },
  {
    id: "bpo",
    icon: "Headset",
    title: "BPO & Business Support Services",
    description:
      "Customer support, back-office operations and business process outsourcing.",
  },
  {
    id: "hr-consulting",
    icon: "ClipboardList",
    title: "HR Consulting & Advisory",
    description:
      "HR policies, manpower planning, organisational structuring and HR process improvement.",
  },
];

export const workforceProcess: ProcessStep[] = [
  {
    step: 1,
    title: "Requirement Mapping",
    description:
      "We document the role, skill level, headcount, location, and deployment timeline — plus the compliance model the engagement needs.",
  },
  {
    step: 2,
    title: "Sourcing & Screening",
    description:
      "Candidates are drawn from our regional talent pool and partner network, then filtered on skills, experience, and role fit.",
  },
  {
    step: 3,
    title: "Verification & Onboarding",
    description:
      "Background checks, document collection, and induction are completed before the candidate reports to site or office.",
  },
  {
    step: 4,
    title: "Payroll & Ongoing Support",
    description:
      "Attendance, payroll, statutory filings, replacements, and performance coordination are managed through a single point of contact.",
  },
];

export const workforceAdvantages: WorkforceAdvantage[] = [
  {
    icon: "Clock",
    title: "Faster Turnaround",
    description:
      "Focused sourcing and a pre-screened regional pool cut the time between requirement and deployment.",
  },
  {
    icon: "Target",
    title: "Right-Fit Talent",
    description:
      "Candidates are matched on skills, experience, and site realities — not just on a keyword match in a CV.",
  },
  {
    icon: "HardHat",
    title: "Operating Experience",
    description:
      "We have run fleets, workshops, and distribution teams ourselves, so we know the roles we are hiring for.",
  },
  {
    icon: "ShieldCheck",
    title: "Compliance First",
    description:
      "Documentation, statutory processes, and verification are built into onboarding to reduce operational risk.",
  },
  {
    icon: "Network",
    title: "Regional Depth",
    description:
      "Established presence across Uttar Pradesh and Uttarakhand, with reach along the corridors we already serve.",
  },
  {
    icon: "Headset",
    title: "Single Point of Contact",
    description:
      "One accountable coordinator from requirement through deployment, payroll, and replacement.",
  },
];

export const workforceSectors: { icon: string; label: string }[] = [
  { icon: "HardHat", label: "Infrastructure & Construction" },
  { icon: "Truck", label: "Logistics & Transport" },
  { icon: "Wrench", label: "Automotive & Workshops" },
  { icon: "Factory", label: "Manufacturing & Plants" },
  { icon: "ShoppingBag", label: "Retail & Distribution" },
  { icon: "Building2", label: "Corporate & Back Office" },
];
