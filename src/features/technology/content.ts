export const HERO = {
  label: "Technology",
  aside: "Zfx Inhouse5x · First in Ethiopia",
  lead: "Diagnosis, digital planning, CAD/CAM manufacturing and 3D printing are connected inside one clinic — so the plan, the surgery and the final restoration are made by one team.",
  facts: [
    { value: "1st", label: "Zfx Inhouse5x in Ethiopia" },
    { value: "200+", label: "prosthetic units in a full production day" },
    { value: "5-axis", label: "simultaneous wet and dry milling" },
    { value: "1,000+", label: "implant procedures supported" },
  ],
} as const;

export const ECOSYSTEM = {
  label: "One connected system",
  heading: "From the first scan to the final fit.",
  paragraphs: [
    "Dr. Emebet Clinic has built a fully integrated technological ecosystem connecting diagnosis, treatment planning, digital design, prosthetic manufacturing, three-dimensional printing and restorative dentistry within one institution.",
    "At the center of this system is our Zfx Inhouse5x CAD/CAM platform, introduced by the clinic as the first of its kind in Ethiopia. CBCT imaging, intraoral scanning, virtual planning and in-house production keep control of the entire pathway from diagnosis to final restoration.",
  ],
} as const;

export const CHAIN = [
  {
    index: "01",
    title: "Image",
    text: "CBCT and digital radiography show the teeth, jaws, bone, sinuses, impacted teeth and potential implant sites in three dimensions.",
  },
  {
    index: "02",
    title: "Scan",
    text: "Intraoral scanners capture detailed digital representations of the teeth and oral structures, without many conventional impressions.",
  },
  {
    index: "03",
    title: "Plan",
    text: "Software supports implant planning, smile design, prosthetic design, orthodontic planning and aligner development.",
  },
  {
    index: "04",
    title: "Make",
    text: "Zfx milling and NextDent printing produce restorations, models and ED Aligner components inside our own laboratory.",
  },
] as const;

export type TechSystem = {
  id: string;
  index: string;
  label: string;
  title: string;
  note: string;
  text: string;
  facts: readonly string[];
  images: readonly { src: string; alt: string }[];
};

const IMG = "/img";

export const SYSTEMS: readonly TechSystem[] = [
  {
    id: "zfx",
    index: "01",
    label: "In-house laboratory",
    title: "Zfx Inhouse5x",
    note: "First in Ethiopia",
    text: "German-engineered simultaneous five-axis milling with both wet and dry processing. The platform lets our laboratory manufacture sophisticated restorations with precision and efficiency, close to the clinicians who designed them.",
    facts: [
      "More than 200 prosthetic units during a full production day",
      "Zirconia crowns and bridges, PMMA restorations and veneers",
      "Inlays, onlays, post and core, implant prostheses and complex frameworks",
    ],
    images: [
      {
        src: `${IMG}/photo_9_2026-12-02_10-08-29.jpg`,
        alt: "Zfx Inhouse5x five-axis CAD/CAM milling machine with milled restorations",
      },
      {
        src: `${IMG}/photo_8_2026-12-02_10-08-29.jpg`,
        alt: "Zfx CAD/CAM milling unit with dental models and a zirconia disc",
      },
    ],
  },
  {
    id: "cbct",
    index: "02",
    label: "Advanced imaging",
    title: "CBCT and digital diagnosis",
    note: "Three-dimensional assessment",
    text: "Accurate treatment begins with accurate diagnosis. Our cone beam computed tomography system provides detailed three-dimensional visualization of the teeth, jaws, bone architecture, maxillary sinuses, impacted teeth, anatomical structures and potential implant sites.",
    facts: [
      "Used in implant, surgical, endodontic, orthodontic and reconstructive planning",
      "Supports assessment of anatomy, pathology and available bone",
      "Digital radiography completes the diagnostic picture",
    ],
    images: [
      {
        src: `${IMG}/photo_3_2026-12-02_10-08-29.jpg`,
        alt: "CBCT imaging system used for three-dimensional dental diagnosis",
      },
    ],
  },
  {
    id: "nextdent",
    index: "03",
    label: "Three-dimensional printing",
    title: "NextDent and ED Aligners",
    note: "Designed and produced in-house",
    text: "Our NextDent three-dimensional printing system extends the digital workflow into orthodontics, prosthodontics, surgery and laboratory production. We manufacture highly accurate dental models, including the models required for our proprietary ED Aligners.",
    facts: [
      "ED Aligners are planned by our orthodontic team and produced in our facility",
      "In-house design and production give control over accuracy and turnaround",
      "The same workflow supports models for restorative and surgical planning",
    ],
    images: [
      {
        src: `${IMG}/photo_6_2026-12-02_10-08-29.jpg`,
        alt: "NextDent 3D printer with a full build platform of dental models",
      },
    ],
  },
  {
    id: "planning",
    index: "04",
    label: "Digital planning",
    title: "Scanning and virtual design",
    note: "One digital record",
    text: "Intraoral scans integrate directly into our restorative, orthodontic, implant and laboratory workflows. Our specialists use advanced software for implant planning, smile design, prosthetic design, orthodontic planning, aligner development and complex oral rehabilitation.",
    facts: [
      "Comfortable digital scanning in place of many conventional impressions",
      "Implant position planned against the final prosthetic result",
      "Design data moves directly into milling and printing",
    ],
    images: [
      {
        src: `${IMG}/photo_7_2026-12-02_10-08-29.jpg`,
        alt: "Digital dental planning software showing an implant-supported restoration",
      },
    ],
  },
];

export const IMAGING = [
  {
    src: `${IMG}/photo_1_2026-12-02_10-08-29.jpg`,
    alt: "Digital radiograph showing endodontic root canal anatomy",
    label: "Endodontic imaging",
  },
  {
    src: `${IMG}/photo_2_2026-12-02_10-08-29.jpg`,
    alt: "Digital radiograph of completed root canal treatment",
    label: "Endodontic review",
  },
  {
    src: `${IMG}/photo_4_2026-12-02_10-08-29.jpg`,
    alt: "Panoramic radiograph showing full-arch implant rehabilitation",
    label: "Full-arch planning",
  },
  {
    src: `${IMG}/photo_5_2026-12-02_10-08-29.jpg`,
    alt: "Panoramic radiograph showing multiple dental implants",
    label: "Implant assessment",
  },
] as const;

export const MATERIALS = {
  label: "Materials and partners",
  heading: "Selected systems, not convenience.",
  text: "Implant systems and regenerative materials are chosen for the clinical situation, not simply for availability. Our work is supported by internationally established manufacturers and technology partners including Zfx, Ivoclar, bredent, Edenta, Aseptico, 3M, Alpha Dent Implants, ZimVie and other leading European and American dental companies.",
  implants: [
    {
      src: `${IMG}/photo_10_2026-12-02_10-08-29.jpg`,
      alt: "Alpha Dent implant system made in Germany",
      name: "Alpha Dent",
      note: "German-manufactured implant systems",
    },
    {
      src: `${IMG}/photo_11_2026-12-02_10-08-29.jpg`,
      alt: "ZimVie dental implant system made in Germany",
      name: "ZimVie",
      note: "Implant and regenerative systems",
    },
    {
      src: `${IMG}/photo_12_2026-12-02_10-08-29.jpg`,
      alt: "Range of dental implant designs",
      name: "Implant range",
      note: "Selected by anatomy and restorative plan",
    },
  ],
} as const;

export const CLOSING = {
  quote:
    "Technology does not replace clinical expertise. It allows our specialists to practice with greater information, consistency, efficiency and precision.",
  title: "Advanced diagnosis. Intelligent planning. Precision treatment.",
  lead: "If you would like to understand which imaging, planning or laboratory workflow applies to your treatment, start with a specialist examination.",
} as const;
