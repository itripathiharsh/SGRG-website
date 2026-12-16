export const PROJECT_SECTORS = [
  "Expressways & Highways",
  "Civil & Bridge",
  "Contracting Mega-Scope",
] as const;

export type ProjectSector = (typeof PROJECT_SECTORS)[number];

export interface Project {
  client: string;
  value: string;
  duration: string;
  image: string;
  sector: ProjectSector;
  /** Short line shown in the Quick View drawer. */
  scope: string;
}

export const projects: Project[] = [
  {
    client: "PNC Infratech",
    value: "22494 Cr",
    duration: "3 Years",
    image: "/images/client-pnc-infratech.jpg",
    sector: "Contracting Mega-Scope",
    scope:
      "Multi-corridor aggregate and fly ash supply with dedicated tipper fleet deployment across national highway packages.",
  },
  {
    client: "Vishal Infrastructure Ltd.",
    value: "2000 Cr",
    duration: "3 Years",
    image: "/images/client-vishal-infra.jpg",
    sector: "Contracting Mega-Scope",
    scope:
      "Bulk construction material supply and sustained heavy logistics support across concurrent project sites.",
  },
  {
    client: "Mahakaleshwar Construction",
    value: "1530 Cr",
    duration: "2 Years",
    image: "/images/client-mahakaleshwar.jpg",
    sector: "Expressways & Highways",
    scope:
      "Graded stone aggregate supply and route-optimised delivery scheduling for expressway sub-base and surfacing works.",
  },
  {
    client: "DPS Contractors Pvt Ltd.",
    value: "1300 Cr",
    duration: "1 Year",
    image: "/images/client-dps-contractors.jpg",
    sector: "Civil & Bridge",
    scope:
      "Cement, steel and aggregate supply for civil structures, with phased delivery aligned to casting schedules.",
  },
  {
    client: "Apco Infratech Pvt Ltd",
    value: "1268.60 Cr",
    duration: "3 Years",
    image: "/images/client-apco-infratech.jpg",
    sector: "Expressways & Highways",
    scope:
      "Long-run aggregate and bitumen logistics across highway packages, with fleet mobilisation at each new stretch.",
  },
  {
    client: "KEC International Ltd.",
    value: "317 Cr",
    duration: "2.5 Years",
    image: "/images/client-kec-international.jpg",
    sector: "Civil & Bridge",
    scope:
      "Material supply and site logistics for transmission and civil infrastructure works across multiple states.",
  },
  {
    client: "Surya Construction Company",
    value: "270.56 Cr",
    duration: "1.6 Years",
    image: "/images/client-surya-construction.jpg",
    sector: "Civil & Bridge",
    scope:
      "Aggregate, sand and cement supply for bridge and civil works, coordinated against pour-day requirements.",
  },
  {
    client: "Ajay Builders",
    value: "51.4 Cr",
    duration: "5 Years",
    image: "/images/client-ajay-builders.jpg",
    sector: "Expressways & Highways",
    scope:
      "Sustained multi-year material supply for road widening and resurfacing contracts across the region.",
  },
];
