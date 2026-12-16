export interface Partner {
  name: string;
  /**
   * Omit when no usable logo file exists — the grid renders a typographic
   * wordmark instead. Never point this at a file that is not a real image.
   */
  logo?: string;
}

export const partners: Partner[] = [
  { name: "PNC Infratech", logo: "/images/partner-pnc-infratech.png" },
  { name: "Apco Infratech", logo: "/images/partner-apco.png" },
  { name: "KEC International", logo: "/images/partner-kec.png" },
  { name: "Ajay Builders", logo: "/images/partner-ajay.png" },
  { name: "Surya Construction", logo: "/images/partner-surya.png" },
  { name: "Vishal Infrastructure", logo: "/images/partner-vishal.jpg" },
  { name: "Vridhhi", logo: "/images/partner-vridhhi.jpg" },
  // partner-oppo.svg / partner-philips.svg in the old site were saved HTML
  // error pages, not images. Supply real artwork and add `logo` back.
  { name: "OPPO" },
  { name: "Philips" },
  { name: "Usha", logo: "/images/partner-usha.png" },
  { name: "VU", logo: "/images/partner-vu.jpg" },
  { name: "Zebronics", logo: "/images/partner-zebronics.webp" },
  // No artwork supplied yet — renders as a wordmark.
  { name: "RR Kabel" },
];
