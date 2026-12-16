export interface ContactTopic {
  /** Matches /contact?topic=… links across the site. */
  value: string;
  label: string;
  company: string;
  icon: string;
  /** Message placeholder: what the team needs to know to answer well. */
  prompt: string;
}

export const contactTopics: ContactTopic[] = [
  {
    value: "quote",
    label: "Material Quote",
    company: "Rajendra & Company",
    icon: "Package",
    prompt: "Which materials do you need, how much, and where should they go?",
  },
  {
    value: "logistics",
    label: "Logistics & Fleet",
    company: "SGRG Infra Solutions",
    icon: "Truck",
    prompt: "What needs moving, from where to where, and how often?",
  },
  {
    value: "service",
    label: "Vehicle Service",
    company: "SGRG Automobiles",
    icon: "Wrench",
    prompt: "Which vehicles, how many, and what work do they need?",
  },
  {
    value: "staffing",
    label: "Staffing & Hiring",
    company: "SGRG Services",
    icon: "Users",
    prompt: "Which roles, how many people, and where will they work?",
  },
  {
    value: "payroll",
    label: "Payroll & Compliance",
    company: "SGRG Services",
    icon: "Receipt",
    prompt: "How many employees do you have, and what support do you need?",
  },
  {
    value: "partnership",
    label: "Partnership",
    company: "SGRG Group",
    icon: "Handshake",
    prompt: "Tell us about your brand or business and what you have in mind.",
  },
  {
    value: "careers",
    label: "Careers",
    company: "SGRG Group",
    icon: "Briefcase",
    prompt: "Which role interests you, and what experience do you have?",
  },
  {
    value: "general",
    label: "Something Else",
    company: "SGRG Group",
    icon: "MessageCircle",
    prompt: "How can we help?",
  },
];
