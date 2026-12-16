export interface Product {
  id: string;
  name: string;
  description: string;
  image: string;
}

export const products: Product[] = [
  {
    id: "stone-aggregates",
    name: "Stone Aggregates",
    description:
      "Premium quality stone aggregates sourced from verified quarries, essential for road construction, concrete production, and infrastructure foundation work.",
    image: "/images/product-aggregates.jpg",
  },
  {
    id: "fly-ash",
    name: "Fly Ash",
    description:
      "Industrial-grade fly ash for use in cement manufacturing, road embankments, and construction fill — sourced from thermal power plants with consistent quality control.",
    image: "/images/product-flyash.jpg",
  },
  {
    id: "sand",
    name: "Sand",
    description:
      "Construction-grade sand for concrete mixing, plastering, and civil works. Rigorously graded and tested for consistency, fineness, and moisture content.",
    image: "/images/product-sand.jpg",
  },
  {
    id: "bitumen",
    name: "Bitumen",
    description:
      "High-performance bitumen for road surfacing, waterproofing, and asphalt production. Available in multiple grades to meet diverse project specifications.",
    image: "/images/product-bitumen.jpg",
  },
  {
    id: "coal",
    name: "Coal",
    description:
      "Industrial coal supply for power generation, manufacturing, and heating applications. Sourced from established mining operations with reliable logistics.",
    image: "/images/product-coal.jpg",
  },
  {
    id: "cement",
    name: "Cement",
    description:
      "Premium cement from trusted brands including Ultratech, Ambuja, Prism, and JK Cement — the backbone of every construction project we support.",
    image: "/images/product-cement.jpg",
  },
  {
    id: "iron-steel",
    name: "Iron & Steel",
    description:
      "Structural iron and steel products for reinforcement, fabrication, and heavy construction. Sourced from leading mills with certified quality standards.",
    image: "/images/product-iron-steel.jpg",
  },
  {
    id: "paints",
    name: "Paints",
    description:
      "Architectural and industrial paint products for finishing and protective coating applications across residential, commercial, and infrastructure projects.",
    image: "/images/product-paints.jpg",
  },
];
