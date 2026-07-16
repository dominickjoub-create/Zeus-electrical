/**
 * Central business configuration.
 * Everything a non-developer might need to change lives here.
 */

export const site = {
  name: "Zeus Electrical Pty Ltd",
  shortName: "Zeus Electrical",
  tagline: "Powering homes. Energising businesses. Lighting the way.",
  description:
    "Qualified, certified & compliant electrician in Roodepoort, open 24 hours. Wiring, lighting, DB boards & panels, EV car chargers, solar & inverters, generators, home automation, alarms and electric fencing. Rated 5.0 on Google.",

  // Change this to the live domain when it goes live.
  url: "https://zeuselectrical.co.za",

  // Contact — used for tel:, mailto: and WhatsApp deep links.
  phoneDisplay: "060 790 2941",
  phoneE164: "+27607902941",
  whatsapp: "27607902941", // wa.me format (no +, no spaces)
  email: "dominickjoub@gmail.com",
  facebook: "https://www.facebook.com/",

  // Physical address — shown in the contact section and used for local SEO.
  address: {
    street: "20 Tielman Roos Ave",
    suburb: "Florida Park",
    city: "Roodepoort",
    postalCode: "1709",
    display: "20 Tielman Roos Ave, Florida Park, Roodepoort",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Zeus+Electrical+20+Tielman+Roos+Ave+Florida+Park+Roodepoort+1709",
  },

  // Google Business profile rating.
  rating: {
    value: "5.0",
    count: 15,
  },

  // Trading area — helps local SEO. Adjust as needed.
  areaServed: "Roodepoort & West Rand, Gauteng",
  region: "ZA",

  hours: {
    label: "Open 24 hours",
    note: "Emergency call-outs any time",
  },

  offer: {
    badge: "New customers",
    headline: "10% off your first service",
    note: "Mention this offer when you send your request.",
  },
} as const;

export type ServiceId =
  | "wiring"
  | "lighting"
  | "panels"
  | "ev"
  | "solar"
  | "security"
  | "fencing"
  | "general";

export interface Service {
  id: ServiceId;
  title: string;
  short: string;
  blurb: string;
  points: string[];
  /**
   * Optional follow-up question shown in the quote form when this service is
   * selected (e.g. how many metres of fencing). Its answer is added to the
   * WhatsApp message.
   */
  ask?: { label: string; placeholder: string };
}

export const services: Service[] = [
  {
    id: "wiring",
    title: "Wiring, Outlets & Switches",
    short: "Power done right",
    blurb:
      "Electrical wiring installed and repaired properly, from a single plug point or switch to a full rewire.",
    points: [
      "Outlet & switch install, relocation & repair",
      "Wiring installation & repair",
      "Ground wire installation",
    ],
  },
  {
    id: "lighting",
    title: "Lighting & Fans",
    short: "Inside & out",
    blurb:
      "Light fixtures, outdoor and security lighting, and ceiling fans installed or repaired, neat and safe.",
    points: [
      "Light fixture installation & repair",
      "Outdoor lighting installation",
      "Fan installation & repair",
    ],
  },
  {
    id: "panels",
    title: "DB Boards, Panels & Inspections",
    short: "Safe & compliant",
    blurb:
      "Electrical panels repaired, replaced or upgraded, plus fuses, heat resistors and full inspections.",
    points: [
      "Panel repair, replacement & upgrades",
      "Fuse & heat resistor changing",
      "Electrical inspections",
    ],
  },
  {
    id: "ev",
    title: "EV Car Charger Installation",
    short: "Charge at home",
    blurb:
      "Electric car chargers installed safely at your home or business, sized correctly for your vehicle and supply.",
    points: [
      "Home & business charger installs",
      "Load assessment & dedicated circuits",
      "Safe, compliant installation",
    ],
    ask: {
      label: "Which vehicle or charger?",
      placeholder: "e.g. BYD, Volvo EX30, wallbox",
    },
  },
  {
    id: "solar",
    title: "Solar, Inverters & Generators",
    short: "Beat load-shedding",
    blurb:
      "Backup power sized to your needs, solar, inverters, batteries and generator installs, so life keeps running.",
    points: [
      "Solar PV & battery systems",
      "Inverter & backup installs",
      "Generator installations",
    ],
  },
  {
    id: "security",
    title: "Alarms, Security & Automation",
    short: "Peace of mind",
    blurb:
      "Alarm and security system installations plus smart home automation that puts your property in your pocket.",
    points: [
      "General alarm installation",
      "Security system installation",
      "Home automation",
    ],
  },
  {
    id: "fencing",
    title: "Electric Fencing",
    short: "Secure the perimeter",
    blurb:
      "New electric fence installs, energiser repairs and compliance certificates to keep your property secure.",
    points: [
      "New installs & extensions",
      "Energiser & fault repairs",
      "Electric fence CoC",
    ],
    ask: {
      label: "Roughly how many metres?",
      placeholder: "e.g. 60 m",
    },
  },
  {
    id: "general",
    title: "General Repairs & Construction",
    short: "The full package",
    blurb:
      "General electrical repairs, construction and remodeling work handled by one team, start to finish.",
    points: [
      "General repairs & maintenance",
      "General construction",
      "Remodeling & installations",
    ],
  },
];

export const whyChooseUs: { title: string; body: string }[] = [
  {
    title: "Qualified & Experienced",
    body: "Certified, compliant work you can rely on, done by hands-on electricians, not a call centre.",
  },
  {
    title: "Open 24 Hours",
    body: "Day or night, we answer. Emergencies don't keep office hours and neither do we.",
  },
  {
    title: "High-Quality Workmanship",
    body: "Neat, safe installations built to last and to pass inspection the first time.",
  },
  {
    title: "Rated 5.0 on Google",
    body: "A perfect 5.0-star rating from 15 Google reviews, earned one happy customer at a time.",
  },
];

export type PropertyType = "Home" | "Business" | "Industrial";

export const propertyTypes: PropertyType[] = ["Home", "Business", "Industrial"];
