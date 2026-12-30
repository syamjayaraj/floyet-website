export type ProductAccent = "purple" | "orange" | "gold" | "green" | "rose" | "blue";

export interface ProductMedia {
  /** Main product screenshot (16:9) - replace in /public/placeholders/ */
  showcase: string;
  /** Optional secondary shot for sub-apps */
  manager?: string;
  fit?: string;
}

export interface ProductItem {
  id: string;
  name: string;
  href: string;
  description: string;
  tagline: string;
  logo: string;
  accent: ProductAccent;
  flagship?: boolean;
  /** Short line shown as a highlighted pill, e.g. pricing notes */
  note?: string;
  /** Companion apps shown as small logo pills */
  apps?: { name: string; logo: string }[];
  highlights: string[];
  media: ProductMedia;
}

export const products: ProductItem[] = [
  {
    id: "gymtie",
    name: "GymTie",
    href: "https://gymtie.com",
    description:
      "Gym management software for owners (GymTie Manager), plus a member app for gym enthusiasts (GymTie Fit)",
    tagline: "Fitness ecosystem",
    note: "GymTie Fit is free with GymTie Manager",
    logo: "/assets/logo/gymtie.png",
    accent: "purple",
    flagship: true,
    highlights: ["Billing & attendance", "WhatsApp automation", "Member app"],
    media: {
      showcase: "/assets/gymtie/manager.png",
      manager: "/assets/gymtie/manager.png",
      fit: "/assets/gymtie/fit.png",
    },
  },
  {
    id: "classtie",
    name: "ClassTie",
    href: "https://classtie.com",
    description: "Education and institute management for coaching centres, schools, and tutors",
    tagline: "Education platform",
    logo: "/assets/logo/classtie.png",
    apps: [
      { name: "ClassTie Manager", logo: "/assets/logo/classtie-manager.png" },
      { name: "ClassTie Student", logo: "/assets/logo/classtie-student.png" },
    ],
    accent: "blue",
    highlights: ["Admissions & attendance", "WhatsApp fee receipts", "Student & parent portal"],
    media: { showcase: "/assets/classtie/classtie.png" },
  },
  {
    id: "livonomi",
    name: "Livonomi",
    href: "https://livonomi.com",
    description: "Finance-first life management for personal and business",
    tagline: "Life management OS",
    logo: "/assets/logo/livonomi.png",
    accent: "green",
    highlights: ["Wealth tracking", "AI insights", "Dual workspaces"],
    media: { showcase: "/assets/livonomi/livonomi.png" },
  },
  {
    id: "youngmenu",
    name: "YoungMenu",
    href: "https://youngmenu.com",
    description: "POS, digital menus, and online reach for food businesses",
    tagline: "Restaurant operations",
    logo: "/assets/logo/youngmenu.png",
    accent: "orange",
    highlights: ["POS billing", "QR menus", "Discovery app"],
    media: { showcase: "/assets/youngmenu/youngmenu.png" },
  },
  {
    id: "devapatha",
    name: "DevaPatha",
    href: "https://devapatha.com",
    description: "Temple operations and devotee engagement",
    tagline: "Temple platform",
    logo: "/assets/logo/devapatha.png",
    accent: "gold",
    highlights: ["Temple manager", "Devotee app", "Donations & events"],
    media: { showcase: "/assets/devapatha/devapatha.png" },
  },
  {
    id: "servtie",
    name: "ServTie",
    href: "https://servtie.com",
    description:
      "Bookings, jobs, staff, GST bills, and payments for car washes, cleaning, AC service, and other service businesses",
    tagline: "Service business software",
    logo: "/assets/logo/servtie.png",
    accent: "blue",
    highlights: ["Bookings & jobs", "Staff app", "GST bills & payments"],
    media: { showcase: "/assets/servtie/servtie.png" },
  },
  {
    id: "curetie",
    name: "CureTie",
    href: "https://curetie.com",
    description: "One app to run a clinic, lab, pharmacy, or hospital, from the first token to the final bill",
    tagline: "Healthcare platform",
    logo: "/assets/logo/curetie.png",
    accent: "green",
    highlights: ["Appointments & live tokens", "Prescriptions & lab reports", "Stock & billing"],
    media: { showcase: "/assets/curetie/curetie.png" },
  },
  {
    id: "onebest",
    name: "Onebest",
    href: "https://onebest.in",
    description: "Online gift store with curated picks for every occasion",
    tagline: "Online gift store",
    logo: "/assets/logo/onebest.png",
    accent: "rose",
    highlights: [
      "Curated online store catalog",
      "Special occasions",
      "India-wide delivery",
    ],
    media: { showcase: "/assets/onebest/onebest.png" },
  },
];

/** About / trust section visual */
export const FLOYET_ECOSYSTEM_MEDIA = "/placeholders/floyet-ecosystem.svg";

export const flagshipProduct = products.find((p) => p.flagship)!;
export const companionProducts = products.filter((p) => !p.flagship);

export const PRODUCT_NAMES =
  "GymTie, ClassTie, Livonomi, YoungMenu, DevaPatha, ServTie, CureTie, and Onebest";

export const BETA_PRODUCT_IDS = new Set(["youngmenu", "servtie", "curetie"]);

export const isBetaProduct = (id: string) => BETA_PRODUCT_IDS.has(id);
