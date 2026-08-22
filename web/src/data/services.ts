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

export const serviceProcess = [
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
      "Our procurement team sources materials from verified manufacturers while our 1000+ truck network plans optimal delivery routes.",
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
    description: "Distribution, demand generation, and product marketing across UP & Uttarakhand.",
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
