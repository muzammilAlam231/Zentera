export const contact = {
  phone: "0342 5449298",
  phoneE164: "+923425449298",
  email: "zenteradigitalofficial@gmail.com",
  instagram: "https://www.instagram.com/zenteraa",
  whatsapp: "https://wa.me/923425449298",
  address:
    "Office #21, Mezzanine Floor, Makkah Mobile Mall, Adiyala Rd, Munawar Colony, Rawalpindi 44000",
};

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Work", href: "#portfolio" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export const stats = [
  { value: "50+", label: "Brands launched" },
  { value: "200+", label: "Campaigns delivered" },
  { value: "1M+", label: "Content impressions" },
  { value: "24h", label: "Avg. response time" },
];

export const services = [
  {
    id: "tomorrowland",
    title: "Branding",
    year: "Strategy & Identity",
    description: "Logo design, brand guidelines, and visual systems that make you memorable.",
    matcap: "mat19" as const,
  },
  {
    id: "navy-pier",
    title: "Social Media",
    year: "Growth & Engagement",
    description: "Content calendars, reels, and campaigns built for Instagram and beyond.",
    matcap: "mat8" as const,
  },
  {
    id: "msi-chicago",
    title: "Photography",
    year: "Visual Storytelling",
    description: "Product, lifestyle, and brand photography that elevates your presence.",
    matcap: "mat9" as const,
  },
  {
    id: "phone",
    title: "Videography",
    year: "Motion & Film",
    description: "Short-form video, ads, and cinematic content for digital platforms.",
    matcap: "mat12" as const,
  },
  {
    id: "kikk",
    title: "Content Creation",
    year: "Creative Production",
    description: "Scroll-stopping posts, carousels, and copy tailored to your audience.",
    matcap: "mat10" as const,
  },
  {
    id: "kennedy",
    title: "Digital Marketing",
    year: "Performance",
    description: "Paid ads, analytics, and funnels that turn attention into customers.",
    matcap: "mat8" as const,
  },
  {
    id: "opera",
    title: "Event Management",
    year: "Experiences",
    description: "Launches, activations, and live events with full creative coverage.",
    matcap: "mat13" as const,
  },
];

export type ShowcaseItem = {
  id: string;
  title: string;
  image: string;
};

export const showcaseItems: ShowcaseItem[] = [
  { id: "1", title: "Nova Café — Branding", image: "/tomorrowland.jpeg" },
  { id: "2", title: "Pulse Fitness — Social Media", image: "/navy-pier.jpeg" },
  { id: "3", title: "Luxe Salon — Photography", image: "/msi-chicago.jpeg" },
  { id: "4", title: "TechStart PK — Videography", image: "/phone.jpeg" },
  { id: "5", title: "Urban Eats — Content", image: "/kikk.jpeg" },
  { id: "6", title: "Horizon Realty — Digital", image: "/kennedy.jpeg" },
  { id: "7", title: "Gala Nights — Events", image: "/opera.jpeg" },
  { id: "8", title: "Brand Identity", image: "/portfolio-1.jpeg" },
  { id: "9", title: "Social Campaign", image: "/portfolio-2.jpeg" },
  { id: "10", title: "Product Shoot", image: "/portfolio-3.jpeg" },
  { id: "11", title: "Reel Production", image: "/portfolio-4.jpeg" },
  { id: "12", title: "Launch Creative", image: "/portfolio-5.jpeg" },
];

export const highlights = [
  {
    title: "Strategy first",
    text: "Every campaign starts with clear goals, audience insight, and a plan that fits your budget.",
  },
  {
    title: "Full creative team",
    text: "Branding, photo, video, and social — all under one roof in Rawalpindi.",
  },
  {
    title: "Platform-ready",
    text: "Content designed for how people actually scroll, watch, and share today.",
  },
  {
    title: "Fast communication",
    text: "Reach us on WhatsApp for quick replies, revisions, and project updates.",
  },
];

export const budgetOptions = [
  "PKR 50k – 100k",
  "PKR 100k – 200k",
  "PKR 200k – 300k",
  "PKR 300k+",
];
