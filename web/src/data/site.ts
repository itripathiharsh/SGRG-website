export interface NavItem {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
}

export const siteConfig = {
  name: "SGRG Group",
  tagline: "Building India's Infrastructure Backbone",
  description:
    "SGRG Group — Over 25 years of excellence in construction materials trading, infrastructure logistics, commercial vehicle services, consumer brand distribution, and AI-driven behavioural intelligence.",
  url: "https://sgrg.in",

  contact: {
    phone: "+91 9151012873",
    emailGeneral: "enquiry@sgrg.in",
    emailCareers: "hr@sgrg.in",
    linkedin: "https://linkedin.com/company/sgrg-group",
    instagram: "https://www.instagram.com/sgrg.group/",
  },

  offices: [
    {
      label: "Head Office",
      address: "128/1111, Y-Block, Kidwai Nagar, Kanpur, U.P. 208011",
      city: "Kanpur",
      mapUrl: "https://maps.google.com/?q=128/1111,+Y-Block,+Kidwai+Nagar,+Kanpur,+UP+208011",
    },
    {
      label: "Corporate Office",
      address:
        "Office No. 903–904, Shalimar Iridium, Vibhuti Khand, Gomti Nagar, Lucknow, U.P. 226010",
      city: "Lucknow",
      mapUrl:
        "https://maps.google.com/?q=Shalimar+Iridium,+Vibhuti+Khand,+Gomti+Nagar,+Lucknow",
    },
  ],

  stats: [
    { label: "Recurring Clients", value: "250", suffix: "+" },
    { label: "Vendors & Manufacturers", value: "50", suffix: "+" },
    { label: "Affiliated Trucks", value: "1000", suffix: "+" },
    { label: "Projects Completed", value: "2000", suffix: "+" },
    { label: "Years of Excellence", value: "25", suffix: "+" },
  ],

  nav: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    {
      label: "Companies",
      href: "#",
      children: [
        { label: "Rajendra & Company", href: "/companies/rajendra-company" },
        { label: "SGRG Infra Solutions", href: "/companies/sgrg-infra-solutions" },
        { label: "SGRG Automobiles", href: "/companies/sgrg-automobiles" },
        { label: "SGRG Services", href: "/companies/sgrg-services" },
        { label: "SGRG Technologies", href: "/companies/sgrg-technologies" },
      ],
    },
    { label: "Products", href: "/products" },
    { label: "Services", href: "/services" },
    { label: "Projects", href: "/projects" },
    { label: "Team", href: "/team" },
    { label: "Associates", href: "/associates" },
    { label: "Contact", href: "/contact" },
  ] as NavItem[],
};
