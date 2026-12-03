export type NavItem = { href: string; label: string; current?: boolean };

export type Service = {
  title: string;
  href: string;
  text: string;
  photo: string;
  photoAlt: string;
  photoW: number;
  photoH: number;
  icon: string;
  iconW: number;
  iconH: number;
  tags: [string, string];
  animateReveal?: boolean;
  delay: number;
};

export type Doctor = {
  name: string;
  photo: string;
  badge: string | null;
  icon: string;
  iconW: number;
  iconH: number;
  facts: string[];
  delay: number;
};

export type FaqItem = { question: string; answer: string };

export type ClinicLocation = {
  name: string;
  address: string;
  hours: string;
  delay: number;
  pin: { left: string; top: string };
};

export const NAV: NavItem[] = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About us" },
  { href: "/services", label: "Services" },
  { href: "/technology", label: "Technology" },
  { href: "/contact", label: "Contact" },
];

export const HERO = {
  hiddenTitle: "Dr. Emebet Special Dental Clinic — Addis Ababa.",
  title: [
    { text: "A tradition of value", strong: false },
    { text: "A promise of ", strong: true },
  ],
  heroEm: "excellence",
  heroTail: ".",
  lead: "More than three decades of advanced dental and oral care, under one roof in Addis Ababa.",
  text: "From implant surgery and full-mouth rehabilitation to laser oral medicine and our own ED Aligners, our specialists, clinicians and in-house laboratory work as one coordinated team.",
};

export const ABOUT_TITLE = {
  before: "Thirty years of raising the standard. Here are the ",
  em: "numbers",
};

export const STATS = [
  { value: 30, suffix: "+", label: ["years shaping advanced", "dental care in Ethiopia"] },
  { value: 70, suffix: "+", label: ["specialists, clinicians", "and support staff"] },
  { value: 15, suffix: "+", label: ["areas of clinical", "specialization"] },
  { value: 1000, suffix: "+", label: ["implant procedures", "successfully completed"] },
];

export const SERVICES: Service[] = [
  {
    photo: "https://res.cloudinary.com/dkceowz64/image/upload/f_auto,q_auto/v1796193620/dremebet/img/dental-photo.png",
    photoAlt: "Dental implant model and a healthy smile",
    photoW: 515,
    photoH: 267,
    icon: "https://res.cloudinary.com/dkceowz64/image/upload/f_auto,q_auto/v1796193619/dremebet/img/dental-icon.png",
    iconW: 54,
    iconH: 54,
    title: "Implantology & Oral Rehabilitation",
    href: "/services/implantology-oral-rehabilitation",
    text: "From single implants to full-arch reconstruction and advanced bone grafting",
    tags: ["Surgical", "Digital planning"],
    animateReveal: true,
    delay: 0,
  },
  {
    photo: "https://res.cloudinary.com/dkceowz64/image/upload/f_auto,q_auto/v1796193612/dremebet/img/Restorative-photo.png",
    photoAlt: "Zirconia crown and bridge restoration",
    photoW: 515,
    photoH: 267,
    icon: "https://res.cloudinary.com/dkceowz64/image/upload/f_auto,q_auto/v1796193626/dremebet/img/restorative-icon.png",
    iconW: 54,
    iconH: 54,
    title: "Prosthodontics",
    href: "/services/prosthodontics",
    text: "Zirconia crowns, bridges, veneers, dentures and full-mouth rehabilitation",
    tags: ["In-house lab", "CAD/CAM"],
    animateReveal: true,
    delay: 0.1,
  },
  {
    photo: "https://res.cloudinary.com/dkceowz64/image/upload/f_auto,q_auto/v1796193610/dremebet/img/Orthodontics-photo.png",
    photoAlt: "Clear aligner and orthodontic model",
    photoW: 513,
    photoH: 268,
    icon: "https://res.cloudinary.com/dkceowz64/image/upload/f_auto,q_auto/v1796193610/dremebet/img/Orthodontics-icon.png",
    iconW: 93,
    iconH: 93,
    title: "Orthodontics & ED Aligners",
    href: "/services/orthodontics-ed-aligners",
    text: "Fixed braces, aesthetic systems and our own digitally produced clear aligners",
    tags: ["Braces", "ED Aligners"],
    animateReveal: true,
    delay: 0.2,
  },
  {
    photo: "https://res.cloudinary.com/dkceowz64/image/upload/f_auto,q_auto/v1796193611/dremebet/img/Periodontal-photo.png",
    photoAlt: "Laser oral medicine and soft tissue care",
    photoW: 515,
    photoH: 267,
    icon: "https://res.cloudinary.com/dkceowz64/image/upload/f_auto,q_auto/v1796193611/dremebet/img/Periodontal-icon.png",
    iconW: 54,
    iconH: 54,
    title: "Laser Oral Medicine",
    href: "/services/laser-oral-medicine",
    text: "Surgical laser care, photobiomodulation and management of orofacial pain",
    tags: ["Laser surgery", "Neurosensory"],
    delay: 0,
  },
  {
    photo: "https://res.cloudinary.com/dkceowz64/image/upload/f_auto,q_auto/v1796193609/dremebet/img/Endodontics-photo.png",
    photoAlt: "Root canal and restorative treatment model",
    photoW: 515,
    photoH: 267,
    icon: "https://res.cloudinary.com/dkceowz64/image/upload/f_auto,q_auto/v1796193608/dremebet/img/Endodontics-icon.png",
    iconW: 65,
    iconH: 65,
    title: "Endodontics & Restorative",
    href: "/services/endodontics",
    text: "Root canal therapy, retreatment, composite restorations and tooth preservation",
    tags: ["Microscope", "Laser assisted"],
    delay: 0,
  },
  {
    photo: "https://res.cloudinary.com/dkceowz64/image/upload/f_auto,q_auto/v1796193624/dremebet/img/general-photo.png",
    photoAlt: "Preventive dental checkup tools",
    photoW: 513,
    photoH: 266,
    icon: "https://res.cloudinary.com/dkceowz64/image/upload/f_auto,q_auto/v1796193624/dremebet/img/general-icon.png",
    iconW: 54,
    iconH: 54,
    title: "Preventive & Family Care",
    href: "/services/general-preventive-dentistry",
    text: "Check-ups, hygiene, pediatric and geriatric dentistry, and special care",
    tags: ["All ages", "Prevention"],
    delay: 0,
  },
];

export const DOCTORS: Doctor[] = [
  {
    name: "Zfx Inhouse5x CAD/CAM",
    photo: "https://res.cloudinary.com/dkceowz64/image/upload/f_auto,q_auto/v1796193620/dremebet/img/emebet/129F6667-B1F3-461D-96A3-15051791159D.jpg",
    badge: "First in Ethiopia",
    icon: "https://res.cloudinary.com/dkceowz64/image/upload/f_auto,q_auto/v1796193626/dremebet/img/restorative-icon.png",
    iconW: 54,
    iconH: 54,
    facts: [
      "Five-axis wet & dry milling",
      "200+ prosthetic units per day",
      "Zirconia, PMMA and veneers",
    ],
    delay: 0,
  },
  {
    name: "NextDent 3D Printing",
    photo: "https://res.cloudinary.com/dkceowz64/image/upload/f_auto,q_auto/v1796193621/dremebet/img/emebet/811A92BB-4688-43C3-B47D-6FC9FC41BB37.jpg",
    badge: "In-house production",
    icon: "https://res.cloudinary.com/dkceowz64/image/upload/f_auto,q_auto/v1796193610/dremebet/img/Orthodontics-icon.png",
    iconW: 93,
    iconH: 93,
    facts: [
      "ED Aligner model production",
      "Surgical and orthodontic models",
      "Rapid prosthetics and guides",
    ],
    delay: 0.12,
  },
  {
    name: "CBCT 3D Imaging",
    photo: "https://res.cloudinary.com/dkceowz64/image/upload/f_auto,q_auto/v1796193622/dremebet/img/emebet/F62A1FF7-FC2C-4C08-B3ED-452ABD40A3A7.jpg",
    badge: "Advanced diagnostics",
    icon: "https://res.cloudinary.com/dkceowz64/image/upload/f_auto,q_auto/v1796193608/dremebet/img/Endodontics-icon.png",
    iconW: 65,
    iconH: 65,
    facts: [
      "Three-dimensional bone mapping",
      "Implant and surgical planning",
      "Endodontic and airway assessment",
    ],
    delay: 0.24,
  },
  {
    name: "Intraoral Scanning",
    photo: "https://res.cloudinary.com/dkceowz64/image/upload/f_auto,q_auto/v1796193622/dremebet/img/emebet/C01FD3BE-E7A1-4362-9281-7B993AD4DC32.jpg",
    badge: "Digital workflow",
    icon: "https://res.cloudinary.com/dkceowz64/image/upload/f_auto,q_auto/v1796193624/dremebet/img/general-icon.png",
    iconW: 54,
    iconH: 54,
    facts: [
      "No conventional impression trays",
      "Virtual smile and prosthetic design",
      "Connected to our in-house lab",
    ],
    delay: 0,
  },
];

export const LOGOS = [
  {
    name: "Ethiopian Airlines",
    src: "https://res.cloudinary.com/dkceowz64/image/upload/f_auto,q_auto/v1796193625/dremebet/img/partners/ethiopian-airlines.png",
  },
  {
    name: "UNHCR",
    src: "https://res.cloudinary.com/dkceowz64/image/upload/f_auto,q_auto/v1796193626/dremebet/img/partners/unhcr.png",
  },
];

export const FAQ: FaqItem[] = [
  {
    question: "Do I need an appointment for my first visit?",
    answer:
      "No. All first visits are walk-ins. Arrive a few minutes early to complete your patient information forms and our team will guide you from there.",
  },
  {
    question: "Do you accept insurance or corporate coverage?",
    answer:
      "Yes. We work with a growing network of insurance providers, corporations and institutions, including Ethiopian Airlines and UNHCR. Contact us to confirm your cover before your visit.",
  },
  {
    question: "What technology do you use?",
    answer:
      "Our clinic integrates CBCT 3D imaging, intraoral scanning, virtual treatment planning, Zfx CAD/CAM milling and NextDent 3D printing. Much of this work is produced in our own in-house laboratory.",
  },
  {
    question: "Can implants still work if I have severe bone loss?",
    answer:
      "Often, yes. Our implant department performs guided bone regeneration, ridge augmentation, sinus lifts and advanced reconstructive procedures, and can also consider zygomatic or pterygoid implants in severely compromised cases.",
  },
  {
    question: "What are ED Aligners?",
    answer:
      "ED Aligners are our own clear aligner system. They are planned by our orthodontists and produced through our in-house digital workflow, from 3D scanning to model printing and fabrication.",
  },
  {
    question: "Do you treat children and older adults?",
    answer:
      "Yes. Pediatric dentistry covers infants, children and adolescents, while geriatric dentistry addresses the needs of older adults, including complex prosthetics, implant rehabilitation and patients with multiple medical conditions.",
  },
  {
    question: "Is laser treatment safe?",
    answer:
      "Laser procedures are carried out by trained clinicians and selected according to your clinical needs. We use surgical lasers for precise soft tissue work and photobiomodulation to support healing and manage pain and inflammation.",
  },
  {
    question: "Can you help with facial pain or nerve-related symptoms?",
    answer:
      "Yes. Our center for laser oral medicine and neurosensory care manages trigeminal neuralgia, neuropathic orofacial pain, altered sensation after surgery and selected nerve disturbances using photobiomodulation protocols.",
  },
  {
    question: "How do I arrange a corporate or insurance partnership?",
    answer:
      "Contact our team and we will develop a structured arrangement for your organisation or members, from coverage pathways to dedicated appointment access.",
  },
];

export const LOCATIONS: ClinicLocation[] = [
  {
    name: "Dr. Emebet Special Dental Clinic",
    address: "Menarol Building, 2nd floor, Addis Ababa",
    hours: "First visits are walk-ins · Call to confirm hours",
    delay: 0,
    pin: { left: "50%", top: "42%" },
  },
];

export const FOOTER_CLINIC = [
  { label: "About us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Technology", href: "/technology" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "/contact" },
];

export const FOOTER_SERVICES = [
  "Implantology",
  "Prosthodontics",
  "Orthodontics & ED Aligners",
  "Laser Oral Medicine",
  "Endodontics",
  "Periodontics",
  "Pediatric Dentistry",
  "Cosmetic Dentistry",
];

export const FOOTER_LEGAL = [
  "Privacy Policy",
  "Terms of Use",
  "Cookie Policy",
  "Patient Rights",
  "Medical Disclaimer",
];

export const CONTACT = {
  phone: "+251 116 18 13 57",
  phoneHref: "tel:+251116181357",
  emergency: "+251 911 40 49 17",
  emergencyHref: "tel:+251911404917",
  email: "info@dremebetclinic.com",
  emailHref: "mailto:info@dremebetclinic.com",
};

export const SOCIALS = [
  { label: "WhatsApp", href: "https://wa.me/251911404917" },
  { label: "Call", href: "tel:+251116181357" },
  { label: "Email", href: "mailto:info@dremebetclinic.com" },
  { label: "Directions", href: "https://www.google.com/maps/search/?api=1&query=Menarol+Building+Addis+Ababa" },
];
