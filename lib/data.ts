export type Lang = "en" | "ne";

export type Bi = Record<Lang, string>;

export type BiList = Record<Lang, string[]>;

/** Shorthand for bilingual values: `bi("Projects", "परियojana")`. */
export const bi = (en: string, ne: string = en): Bi => ({ en, ne });

export type SectionId =
  | "home"
  | "experience"
  | "projects"
  | "research"
  | "notes"
  | "skills"
  | "education"
  | "activities"
  | "certifications"
  | "languages"
  | "contact";

export type SectionNavItem = {
  id: SectionId;
  label: Bi;
};

export type Profile = {
  name: string;
  initials: string;
  title: Bi;
  subtitle: Bi;
  /** Square head-and-shoulders portrait under /public. Leave unset for no photo. */
  photo?: string;
  location?: Bi;
  phone?: string;
  email?: string;
  github?: string;
  linkedin?: string;
  twitter?: string;
  website?: string;
  resumeUrl?: string;
};

export type ProjectBodyBlock =
  | { type: "h2"; content: Bi }
  | { type: "p"; content: Bi }
  | { type: "ul"; items: BiList }
  | { type: "ol"; items: BiList }
  | { type: "hr" };

/** A general-purpose labelled link on a project. */
export type ProjectLink = { label: Bi; href: string };

/** A citation for a research project. `href` is optional. */
export type ResearchReference = { label: Bi; href?: string };

/** Stage of a research or learning project. */
export type ResearchStatus = "idea" | "in-progress" | "completed";

export type Project = {
  id: string;
  name: string;
  date: string;
  description: Bi;
  /** Technologies used. Also drives the project filters and the modal chips. */
  tags: string[];
  /** The problem or need the project addresses. Optional. */
  problem?: Bi;
  /** Your role and contributions on the project. Optional. */
  role?: Bi;
  /** Important technical decisions or challenges. Optional. */
  challenges?: Bi;
  /** Verifiable outcomes only. Leave undefined if you cannot state them factually. */
  outcomes?: Bi;

  // --- Research / learning projects (all optional; rendered only when filled) ---
  /** Current stage. Shown as a badge on the card and in the modal. */
  status?: ResearchStatus;
  /** The research question or goal. */
  question?: Bi;
  /** Why this is worth exploring. */
  motivation?: Bi;
  /** How you went (or plan to go) about it. */
  approach?: Bi;
  /** Methods and tools, as a short bilingual list. */
  methods?: BiList;
  /** Datasets used or planned. */
  datasets?: Bi;
  /** How results are (or will be) evaluated. */
  evaluation?: Bi;
  /** Findings or lessons learned. */
  findings?: BiList;
  /** Known limitations and caveats. */
  limitations?: BiList;
  /**
   * Responsible-practice note. For security work, state that any testing was
   * done only in authorized environments. For AI/ML, clarify data and ethics.
   */
  ethics?: Bi;
  /** Citations / sources. */
  references?: ResearchReference[];
  /** Extra links (write-ups, demos, datasets, repositories). */
  links?: ProjectLink[];

  github?: string;
  link?: string;
  thumb?: string;
  tldr: Bi;
  body: ProjectBodyBlock[];
};

/** A topic of personal interest — clearly framed as curiosity, not expertise. */
export type ResearchInterest = {
  title: Bi;
  description: Bi;
  topics?: string[];
};

/** A short note about a paper, experiment, or technical topic. */
export type ReadingNote = {
  title: string;
  date: string;
  /** Your own brief summary — never paste the source's text. */
  summary: Bi;
  /** The original work this note is about (author, title, venue, year). */
  source?: Bi;
  /** Optional link to the original work. */
  href?: string;
  topics?: string[];
};

export type SkillGroup = {
  category: Bi;
  keywords: string[];
};

export type EducationItem = {
  institution: Bi;
  date: Bi;
  degree: Bi;
  location?: Bi;
  score?: Bi;
  coursework?: string[];
  highlights?: BiList;
};

/** An image shown as a thumbnail that opens in a lightbox. `src` is under /public. */
export type Photo = {
  src: string;
  caption: Bi;
};

export type AwardItem = {
  year: string;
  title: string;
  awarder: string;
  photos?: Photo[];
};

export type ActivityItem = {
  name: Bi;
  role?: Bi;
  location?: Bi;
  date: Bi;
  link?: { label: Bi; href: string };
  highlights?: BiList;
  photos?: Photo[];
};

export type LanguageItem = {
  name: Bi;
  level: Bi;
};

export type ContactItem = {
  label: Bi;
  href: string;
  icon: "mail" | "phone" | "github" | "linkedin" | "twitter" | "globe" | "resume";
};

export const profile: Profile = {
  name: "Harikrishna Gautam",
  initials: "HG",
  title: {
    en: "Software Developer",
    ne: "सफ्टवेयर डेभलपर",
  },
  subtitle: {
    en: "C# / ASP.NET Core • PHP / Laravel • SQL Server / MySQL",
    ne: "C# / ASP.NET Core • PHP / Laravel • SQL Server / MySQL",
  },
  // A tight crop of public/profile.jpeg. Swap in a plain-background portrait
  // when you have one, or delete this line to show no photo.
  photo: "/profile-portrait.jpg",
  // City level only: this file ships to the browser, so keep street addresses out.
  location: { en: "Kathmandu, Nepal", ne: "काठमाडौं, नेपाल" },
  email: "hrkshnagtm@gmail.com",
  phone: "+977 9809457601",
  github: "https://github.com/Harikrishna-HG",
  linkedin: "https://www.linkedin.com/in/harikrishna-hg/",
  twitter: "https://x.com/hrkshnagtm",
  website: "https://harikrishnagautam.com.np",
  resumeUrl: "/resume.pdf",
};

/** Heading and navigation label of every section. */
const sectionLabels: Record<SectionId, Bi> = {
  home: { en: "Home", ne: "गृहपृष्ठ" },
  experience: { en: "Experience", ne: "अनुभव" },
  projects: { en: "Projects", ne: "परियोजनाहरू" },
  skills: { en: "Skills", ne: "सीपहरू" },
  education: { en: "Education", ne: "शिक्षा" },
  certifications: {
    en: "Awards & Certifications",
    ne: "पुरस्कार र प्रमाणपत्रहरू",
  },
  activities: { en: "Activities", ne: "गतिविधिहरू" },
  research: { en: "Research", ne: "अनुसन्धान" },
  notes: { en: "Notes", ne: "टिप्पणीहरू" },
  languages: { en: "Languages", ne: "भाषाहरू" },
  contact: { en: "Contact", ne: "सम्पर्क" },
};

/**
 * Order of sections on the page and in the navigation, the single source of
 * truth for both. Ordered for a reviewer's scan: who → what you did → proof →
 * skills → credentials → extras → contact.
 */
const sectionOrder: SectionId[] = [
  "home",
  "experience",
  "projects",
  "skills",
  "education",
  "certifications",
  "activities",
  "research",
  "notes",
  "languages",
  "contact",
];

/** The heading / navigation label of a section. */
export const sectionLabel = (id: SectionId): Bi => sectionLabels[id];

type ContactKey =
  | "phone"
  | "email"
  | "github"
  | "linkedin"
  | "twitter"
  | "website"
  | "resume";

/** Every contact method derived from `profile`; missing fields stay undefined. */
function buildContacts(p: Profile): Record<ContactKey, ContactItem | undefined> {
  return {
    phone: p.phone
      ? {
          label: bi(p.phone),
          href: `tel:${p.phone.replace(/\s+/g, "")}`,
          icon: "phone",
        }
      : undefined,
    email: p.email
      ? { label: bi(p.email), href: `mailto:${p.email}`, icon: "mail" }
      : undefined,
    github: p.github
      ? { label: bi("GitHub"), href: p.github, icon: "github" }
      : undefined,
    linkedin: p.linkedin
      ? { label: bi("LinkedIn"), href: p.linkedin, icon: "linkedin" }
      : undefined,
    twitter: p.twitter
      ? { label: bi("Twitter"), href: p.twitter, icon: "twitter" }
      : undefined,
    website: p.website
      ? { label: { en: "Website", ne: "वेबसाइट" }, href: p.website, icon: "globe" }
      : undefined,
    resume: p.resumeUrl
      ? { label: { en: "Resume", ne: "रिजुमे" }, href: p.resumeUrl, icon: "resume" }
      : undefined,
  };
}

const profileContacts = buildContacts(profile);

const present = (items: (ContactItem | undefined)[]): ContactItem[] =>
  items.filter((item): item is ContactItem => item !== undefined);

/** Extra contact methods that are not part of `profile`. */
export const extraContacts: ContactItem[] = [];

/**
 * Secondary links under the hero: social profiles only, so they don't compete
 * with the two buttons. Email and the CV are those buttons; the phone number
 * and website live in the Contact section.
 */
export const homeContact: ContactItem[] = present([
  profileContacts.github,
  profileContacts.linkedin,
  profileContacts.twitter,
]);

/** File name the CV is saved under when downloaded. */
export const resumeFileName = `${profile.name.replace(/\s+/g, "-")}-CV.pdf`;

export const bio: BiList = {
  en: [
    "Software Developer with hands-on experience building, deploying, and maintaining production web applications in C#, ASP.NET Core, PHP/Laravel, SQL Server, and MySQL.",
    "Delivered two institutional platforms now live in production — a university-wide examination management system and a bilingual news portal — and tested and loaded university data into UGC Nepal's national HEMIS API. Strong in database design, role-based access control, API testing, and full-stack delivery.",
  ],
  ne: [
    "C#, ASP.NET Core, PHP/Laravel, SQL Server र MySQL मा उत्पादन वेब एप्लिकेसन निर्माण, डिप्लोय र मर्मत गर्ने व्यावहारिक अनुभव भएको सफ्टवेयर डेभलपर।",
    "विश्वविद्यालयव्यापी परीक्षा व्यवस्थापन प्रणाली र द्विभाषिक समाचार पोर्टल गरी उत्पादनमा चलिरहेका दुई संस्थागत प्लेटफर्महरू डेलिभर गरेको छु। UGC नेपालको राष्ट्रिय HEMIS API का लागि विश्वविद्यालयको डेटा परीक्षण र लोडिङ, डेटाबेस डिजाइन, भूमिका-आधारित पहुँच नियन्त्रण र API परीक्षणमा बलियो अनुभव छ।",
  ],
};

/**
 * Projects — regular and research/learning. Every field except `id`, `name`,
 * `date`, `description`, `tags`, `tldr`, and `body` is optional. Optional fields
 * are rendered only when filled in, so it is safe to add them one at a time.
 *
 *   {
 *     id: "my-project",
 *     name: "My Project",
 *     date: "2025",
 *     description: bi("One-line summary.", "एक-लाइन सारांश।"),
 *     tags: ["Next.js", "TypeScript"],        // technologies (drives filters)
 *     problem: bi("The need this addresses."), // optional
 *     role: bi("What I designed and built."),  // optional
 *     challenges: bi("Key decisions I made."), // optional
 *     outcomes: bi("Only verifiable results."),// optional
 *     link: "https://demo.example.com",        // optional live site
 *     github: "https://github.com/you/repo",   // optional source
 *     thumb: "/projects/my-project.png",       // optional image
 *     tldr: bi("Short intro shown in the modal."),
 *     body: [ { type: "p", content: bi("Overview.") } ],
 *   }
 *
 * Research / learning projects add these (all optional):
 *
 *   {
 *     status: "idea" | "in-progress" | "completed",
 *     question: bi("What are you trying to find out?"),
 *     motivation: bi("Why does this interest you?"),
 *     approach: bi("How you went about it."),
 *     methods: { en: ["Method"], ne: ["विधि"] },
 *     datasets: bi("Datasets used or planned."),
 *     evaluation: bi("How you evaluate results."),
 *     findings: { en: ["Lesson learned"], ne: ["सिकाइ"] },
 *     limitations: { en: ["Caveat"], ne: ["सीमा"] },
 *     ethics: bi("e.g. testing done only in authorized environments."),
 *     references: [ { label: bi("Author, Title, Year"), href: "https://…" } ],
 *     links: [ { label: bi("Write-up"), href: "https://…" } ],
 *   }
 */
const projectCatalog: Project[] = [
  {
    id: "hemis-api-validation",
    name: "HEMIS (UGC Nepal) — API Integration Testing & Validation",
    date: "2025",
    description: {
      en: "Tested and validated Far Western University's integration with UGC Nepal's Higher Education Management Information System API.",
      ne: "UGC नेपालको उच्च शिक्षा व्यवस्थापन सूचना प्रणाली API सँग सुदूरपश्चिम विश्वविद्यालयको एकीकरण परीक्षण र प्रमाणीकरण।",
    },
    tags: ["UGC HEMIS REST API", "Postman", "JSON", "SQL"],
    tldr: {
      en: "API testing, deployment validation, master-data loading, and reconciliation for university HEMIS integration.",
      ne: "विश्वविद्यालय HEMIS एकीकरणका लागि API परीक्षण, डिप्लोयमेन्ट प्रमाणीकरण, मास्टर डेटा लोडिङ र मिलान।",
    },
    body: [
      {
        type: "p",
        content: {
          en: "Tested university-level v1.0 and campus-level v1.3 HEMIS flows in deployment and production IP-whitelisted environments.",
          ne: "डिप्लोयमेन्ट र उत्पादन IP-whitelisted वातावरणमा विश्वविद्यालय-स्तर v1.0 र क्याम्पस-स्तर v1.3 HEMIS फ्लो परीक्षण गरियो।",
        },
      },
      { type: "h2", content: { en: "Highlights", ne: "मुख्य विशेषताहरू" } },
      {
        type: "ul",
        items: {
          en: [
            "Authenticated against the live API and exercised GET, POST, and PATCH requests.",
            "Loaded and verified faculties, programs, batches, departments, sections, and campus records.",
            "Validated student lifecycle and employee payloads against field-level rules and response codes.",
            "Reconciled loaded data with UGC factsheet reports.",
          ],
          ne: [
            "लाइभ API मा प्रमाणीकरण गरी GET, POST र PATCH अनुरोध परीक्षण।",
            "फ्याकल्टी, कार्यक्रम, ब्याच, विभाग, सेक्सन र क्याम्पस रेकर्ड लोड तथा प्रमाणीकरण।",
            "विद्यार्थी जीवनचक्र र कर्मचारी payload लाई field-level नियम तथा response code अनुसार प्रमाणीकरण।",
            "लोड गरिएको डेटा UGC factsheet रिपोर्टसँग मिलान।",
          ],
        },
      },
    ],
  },
  {
    id: "fwu-emis",
    name: "FWU Examination Management Information System (EMIS)",
    date: "2025 — 2026",
    description: {
      en: "University-wide examination management platform covering registration, examination cycles, college administration, and academic programs.",
      ne: "दर्ता, परीक्षा चक्र, कलेज प्रशासन र शैक्षिक कार्यक्रम समेट्ने विश्वविद्यालयव्यापी परीक्षा व्यवस्थापन प्लेटफर्म।",
    },
    tags: ["ASP.NET Core", "C#", "Entity Framework Core", "SQL Server", "Identity"],
    tldr: {
      en: "A production examination platform with policy-based authorization, normalized schemas, scheduling, results, and reporting workflows.",
      ne: "नीति-आधारित प्राधिकरण, सामान्यीकृत स्किमा, समयतालिका, नतिजा र रिपोर्टिङ वर्कफ्लो भएको उत्पादन परीक्षा प्लेटफर्म।",
    },
    body: [
      {
        type: "p",
        content: {
          en: "Designed and delivered an active production system protecting examination records across university, board, and college roles.",
          ne: "विश्वविद्यालय, बोर्ड र कलेजका भूमिकाबीच परीक्षा रेकर्ड सुरक्षित गर्ने उत्पादन प्रणाली डिजाइन र डेलिभर गरियो।",
        },
      },
      { type: "h2", content: { en: "Highlights", ne: "मुख्य विशेषताहरू" } },
      {
        type: "ul",
        items: {
          en: [
            "Implemented policy-based authorization and role-based access control.",
            "Built normalized relational schemas and exam scheduling, results, and reporting workflows.",
            "Earlier release used Laravel 11, PHP 8.2+, MySQL, Blade, and PHPUnit/Pest.",
          ],
          ne: [
            "नीति-आधारित प्राधिकरण र भूमिका-आधारित पहुँच नियन्त्रण कार्यान्वयन।",
            "सामान्यीकृत relational schema तथा परीक्षा समयतालिका, नतिजा र रिपोर्टिङ वर्कफ्लो निर्माण।",
            "अघिल्लो रिलिजमा Laravel 11, PHP 8.2+, MySQL, Blade र PHPUnit/Pest प्रयोग।",
          ],
        },
      },
    ],
  },
  {
    id: "sankalp-khabar",
    name: "Sankalp Khabar — Bilingual National News Portal",
    date: "2025 — Present",
    description: {
      en: "Production bilingual Nepali/English news portal with editorial workflows, reader accounts, advertising, and SEO-friendly publishing.",
      ne: "सम्पादकीय वर्कफ्लो, पाठक खाता, विज्ञापन र SEO-मैत्री प्रकाशन भएको उत्पादन द्विभाषिक नेपाली/अंग्रेजी समाचार पोर्टल।",
    },
    tags: ["Laravel", "PHP", "MySQL", "Blade", "Bootstrap", "Apache"],
    tldr: {
      en: "A deployed national news platform with content management, localization, reader accounts, and advertisement tracking.",
      ne: "कन्टेन्ट व्यवस्थापन, स्थानीयकरण, पाठक खाता र विज्ञापन ट्र्याकिङसहितको डिप्लोय गरिएको राष्ट्रिय समाचार प्लेटफर्म।",
    },
    body: [
      {
        type: "p",
        content: {
          en: "Built and deployed a bilingual portal with news, business, lifestyle, entertainment, opinion, technology, and sports sections.",
          ne: "समाचार, व्यापार, जीवनशैली, मनोरञ्जन, विचार, प्रविधि र खेलकुद सेक्सनसहितको द्विभाषिक पोर्टल निर्माण र डिप्लोय गरियो।",
        },
      },
      { type: "h2", content: { en: "Highlights", ne: "मुख्य विशेषताहरू" } },
      {
        type: "ul",
        items: {
          en: [
            "Implemented article authoring, image handling, category/navigation management, and trending/latest feeds.",
            "Added registration, login, password reset, and advertisement click tracking.",
            "Deployed on Apache/Linux with secure sessions and Nepali/English localization.",
          ],
          ne: [
            "लेख लेखन, तस्बिर व्यवस्थापन, श्रेणी/नेभिगेसन व्यवस्थापन तथा trending/latest feed कार्यान्वयन।",
            "दर्ता, लगइन, पासवर्ड रिसेट र विज्ञापन click tracking थप।",
            "सुरक्षित session र नेपाली/अंग्रेजी localization सहित Apache/Linux मा डिप्लोय।",
          ],
        },
      },
    ],
  },
  {
    id: "weather-dashboard",
    name: "Weather Dashboard",
    date: "2023",
    description: {
      en: "Interactive weather dashboard showing real-time data, forecasts, and climate trends with visualizations.",
      ne: "रियल-टाइम डेटा, पूर्वानुमान र जलवायु प्रवृत्ति देखाउने अन्तरक्रियात्मक मौसम ड्यासबोर्ड।",
    },
    tags: ["React", "API Integration", "Charts"],
    github: "https://github.com/Harikrishna-HG",
    tldr: {
      en: "A weather dashboard presenting live conditions, multi-day forecasts, and visual trends.",
      ne: "प्रत्यक्ष मौसम अवस्था, बहु-दिन पूर्वानुमान र दृश्य प्रवृत्ति देखाउने मौसम ड्यासबोर्ड।",
    },
    body: [
      {
        type: "p",
        content: {
          en: "An interactive dashboard that aggregates weather data from public APIs and renders it with charts and cards.",
          ne: "सार्वजनिक API बाट मौसम डेटा संकलन गरी चार्ट र कार्डमार्फत देखाउने अन्तरक्रियात्मक ड्यासबोर्ड।",
        },
      },
      { type: "h2", content: { en: "Highlights", ne: "मुख्य विशेषताहरू" } },
      {
        type: "ul",
        items: {
          en: [
            "Live conditions and multi-day forecasts.",
            "Location search with geolocation support.",
            "Chart-based visualization of temperature and precipitation.",
          ],
          ne: [
            "प्रत्यक्ष अवस्था र बहु-दिन पूर्वानुमान।",
            "जियोलोकेसन सहितको स्थान खोज।",
            "तापक्रम र वर्षाको चार्ट-आधारित दृश्यीकरण।",
          ],
        },
      },
    ],
  },
  {
    id: "social-analytics",
    name: "Social Media Analytics",
    date: "2023",
    description: {
      en: "Analytics platform for social metrics, engagement tracking, and audience insights with reporting.",
      ne: "सामाजिक मेट्रिक्स, इन्गेजमेन्ट ट्र्याकिङ र दर्शक अन्तर्दृष्टि सहितको विश्लेषण प्लेटफर्म।",
    },
    tags: ["Vue.js", "Python", "Data Viz"],
    github: "https://github.com/Harikrishna-HG",
    tldr: {
      en: "An analytics tool that tracks social engagement and surfaces audience insights through reports.",
      ne: "सामाजिक इन्गेजमेन्ट ट्र्याक गरी रिपोर्टमार्फत दर्शक अन्तर्दृष्टि देखाउने विश्लेषण उपकरण।",
    },
    body: [
      {
        type: "p",
        content: {
          en: "A data-driven analytics platform that collects social media metrics and turns them into actionable reports.",
          ne: "सामाजिक सञ्जाल मेट्रिक्स संकलन गरी कार्ययोग्य रिपोर्टमा बदल्ने डेटा-आधारित विश्लेषण प्लेटफर्म।",
        },
      },
      { type: "h2", content: { en: "Highlights", ne: "मुख्य विशेषताहरू" } },
      {
        type: "ul",
        items: {
          en: [
            "Engagement and growth tracking over time.",
            "Audience segmentation and insights.",
            "Exportable reports with charts.",
          ],
          ne: [
            "समयसँगै इन्गेजमेन्ट र वृद्धि ट्र्याकिङ।",
            "दर्शक खण्डीकरण र अन्तर्दृष्टि।",
            "चार्ट सहित निर्यात गर्न मिल्ने रिपोर्ट।",
          ],
        },
      },
    ],
  },
  {
    id: "blog-platform",
    name: "Blog Platform",
    date: "2023",
    description: {
      en: "Modern blogging platform with markdown support, SEO optimization, and a content management system.",
      ne: "मार्कडाउन समर्थन, SEO अप्टिमाइजेसन र कन्टेन्ट म्यानेजमेन्ट सिस्टम सहितको आधुनिक ब्लग प्लेटफर्म।",
    },
    tags: ["Next.js", "MDX", "CMS"],
    github: "https://github.com/Harikrishna-HG",
    tldr: {
      en: "A markdown-powered blogging platform with SEO and a lightweight content management workflow.",
      ne: "मार्कडाउन-आधारित, SEO-मैत्री र हल्का CMS सहितको ब्लगिङ प्लेटफर्म।",
    },
    body: [
      {
        type: "p",
        content: {
          en: "A blogging platform built for writers and creators, with markdown authoring and SEO-friendly output.",
          ne: "लेखक र सिर्जनाकर्ताका लागि बनाइएको ब्लगिङ प्लेटफर्म, जसमा मार्कडाउन लेखन र SEO-मैत्री आउटपुट छ।",
        },
      },
      { type: "h2", content: { en: "Highlights", ne: "मुख्य विशेषताहरू" } },
      {
        type: "ul",
        items: {
          en: [
            "MDX markdown authoring with components.",
            "SEO metadata and sitemap generation.",
            "Fast, statically rendered pages.",
          ],
          ne: [
            "कम्पोनेन्ट सहितको MDX मार्कडाउन लेखन।",
            "SEO मेटाडेटा र साइटम्याप उत्पादन।",
            "छिटो, स्ट्याटिक रूपमा रेन्डर गरिएका पृष्ठहरू।",
          ],
        },
      },
    ],
  },
];

export const projects = projectCatalog.slice(0, 3);

/**
 * Research interests. These are topics of curiosity, NOT a claim of expertise,
 * certifications, or completed research — the `note` makes that explicit and is
 * shown at the top of the section. Empty `interests` hides the whole section.
 */
export const researchInterests: {
  intro: Bi;
  note: Bi;
  interests: ResearchInterest[];
} = {
  intro: {
    en: "Topics I am genuinely curious about and want to explore further through coursework, reading, and small hands-on experiments as I learn.",
    ne: "म साँच्चै जिज्ञासा राख्ने र पाठ्यक्रम, पढाइ तथा साना प्रयोगमार्फत अझ अध्ययन गर्न चाहने विषयहरू।",
  },
  note: {
    en: "These are personal interests, not a claim of professional expertise, certification, or completed research.",
    ne: "यी व्यक्तिगत रुचिहरू हुन् — व्यावसायिक विशेषज्ञता, प्रमाणपत्र वा सम्पन्न अनुसन्धानको दाबी होइन।",
  },
  interests: [
    {
      title: { en: "Cybersecurity", ne: "साइबर सुरक्षा" },
      description: {
        en: "How systems are attacked and defended — secure software development, OWASP Top 10, authentication and authorization, and the security best practices I apply when building applications.",
        ne: "सिस्टमहरू कसरी आक्रमणको सिकार र सुरक्षित गरिन्छन् — सुरक्षित सफ्टवेयर विकास, OWASP Top 10, प्रमाणीकरण र प्राधिकरण, तथा एप्लिकेसन बनाउँदै मैले लागू गर्ने सुरक्षा सर्वोत्तम अभ्यासहरू।",
      },
      topics: ["OWASP Top 10", "Secure Coding", "Authentication & Authorization"],
    },
    {
      title: { en: "Cloud Computing", ne: "क्लाउड कम्प्युटिङ" },
      description: {
        en: "Deploying and scaling applications on Amazon Web Services and Microsoft Azure — building hands-on understanding of cloud architecture, hosting, and CI/CD practices.",
        ne: "Amazon Web Services र Microsoft Azure मा एप्लिकेसन डिप्लोय र स्केल गर्ने — क्लाउड आर्किटेक्चर, होस्टिङ र CI/CD अभ्यासको व्यावहारिक बुझाइ बनाउँदै।",
      },
      topics: ["AWS", "Microsoft Azure", "CI/CD"],
    },
    {
      title: {
        en: "Software Architecture & Modern Web Applications",
        ne: "सफ्टवेयर आर्किटेक्चर र आधुनिक वेब एप्लिकेसन",
      },
      description: {
        en: "Designing maintainable full stack applications — REST API design, database modelling with SQL Server, and modern web application patterns with React and .NET.",
        ne: "मर्मतयोग्य फुल स्ट्याक एप्लिकेसन डिजाइन गर्ने — REST API डिजाइन, SQL Server सँग डेटाबेस मोडेलिङ, र React तथा .NET सँग आधुनिक वेब एप्लिकेसन ढाँचाहरू।",
      },
      topics: [
        "Full Stack Development",
        "REST API Design",
        "Web Application Design",
      ],
    },
  ],
};

/** Stage labels for research / learning projects. */
export const researchStatusLabels: Record<ResearchStatus, Bi> = {
  idea: { en: "Idea", ne: "परिकल्पना" },
  "in-progress": { en: "In progress", ne: "प्रगतिमा" },
  completed: { en: "Completed", ne: "सम्पन्न" },
};

/**
 * Short reading/experiment notes. Each `summary` must be written in your own
 * words — never paste the source's text. Empty `items` hides the whole section.
 *
 *   items: [
 *     {
 *       title: "Attention Is All You Need — first read",
 *       date: "2025-03",
 *       summary: bi("What I took away, in my own words."),
 *       source: bi("Vaswani et al., 2017"),
 *       href: "https://arxiv.org/abs/1706.03762",
 *       topics: ["Transformers", "NLP"],
 *     },
 *   ]
 */
export const readingNotes: {
  intro: Bi;
  note: Bi;
  items: ReadingNote[];
} = {
  intro: {
    en: "Brief notes on papers, experiments, and technical topics I am reading about. These are my own short summaries and takeaways.",
    ne: "मैले पढिरहेका पेपर, प्रयोग र प्राविधिक विषयमा छोटा टिप्पणीहरू। यी मेरा आफ्नै संक्षिप्त सारांश र मुख्य बुँदाहरू हुन्।",
  },
  note: {
    en: "Summaries here are written in my own words and are not the source's text. Follow the link for the original work.",
    ne: "यहाँका सारांशहरू मेरा आफ्नै शब्दमा लेखिएका हुन्, स्रोतको पाठ होइन। मूल कामका लागि लिंक खोल्नुहोस्।",
  },
  items: [],
};

export const skills: SkillGroup[] = [
  {
    category: { en: "Programming Languages", ne: "प्रोग्रामिङ भाषाहरू" },
    keywords: [
      "C#",
      "PHP",
      "Python",
      "HTML5",
      "CSS3",
      "JavaScript",
      "SQL",
    ],
  },
  {
    category: { en: "Frameworks & Libraries", ne: "फ्रेमवर्क र लाइब्रेरीहरू" },
    keywords: [
      "ASP.NET Core",
      ".NET 9",
      "Laravel 11",
      "Entity Framework Core",
      "Razor Pages",
      "React",
      "Bootstrap",
      "Tailwind CSS",
      "Blade",
    ],
  },
  {
    category: { en: "Databases", ne: "डेटाबेसहरू" },
    keywords: ["SQL Server", "MySQL", "MongoDB", "Database Design", "Indexing", "Query Optimization"],
  },
  {
    category: { en: "Tools & Platforms", ne: "उपकरण र प्लेटफर्महरू" },
    keywords: [
      "Git",
      "GitHub",
      "Jira",
      "Postman",
      "Visual Studio",
      "Visual Studio Code",
      "Linux/Apache",
      "Kestrel",
      "AWS",
      "Microsoft Azure",
    ],
  },
  {
    category: { en: "Practices", ne: "अभ्यासहरू" },
    keywords: [
      "REST APIs",
      "MVC",
      "OOP",
      "Role-based access control",
      "Manual & API testing",
      "Data validation",
      "Unit testing",
      "Code review",
    ],
  },
];

export const education: EducationItem[] = [
  {
    institution: {
      en: "Far Western University",
      ne: "Far Western University",
    },
    date: { en: "2021 — 2024", ne: "२०२१ — २०२४" },
    degree: {
      en: "Bachelor of Science in Computer Science and Information Technology (BSc CSIT)",
      ne: "कम्प्युटर साइन्स एण्ड इन्फर्मेसन टेक्नोलोजीमा विज्ञान स्नातक (BSc CSIT)",
    },
    location: { en: "Mahendranagar, Nepal", ne: "महेन्द्रनगर, नेपाल" },
    coursework: [
      "Database Management Systems",
      "Object-Oriented Programming",
      "Data Structures & Algorithms",
      "Software Engineering",
    ],
    highlights: {
      en: [
        "Graduated in 2024 with a Bachelor of Science in Computer Science and Information Technology.",
      ],
      ne: [
        "२०२४ मा कम्प्युटर साइन्स एण्ड इन्फर्मेसन टेक्नोलोजीमा विज्ञान स्नातक उपाधि प्राप्त।",
      ],
    },
  },
];

/** Jobs and internships, shown in the "Experience" section. */
export const experience: ActivityItem[] = [
  {
    name: { en: "Global Space Pvt. Ltd.", ne: "Global Space Pvt. Ltd." },
    role: { en: "Software Developer", ne: "सफ्टवेयर डेभलपर" },
    location: { en: "Nepal", ne: "नेपाल" },
    date: { en: "July 2024 — August 2026", ne: "जुलाई २०२४ — अगस्ट २०२६" },
    highlights: {
      en: [
        "Develop and maintain web applications using ASP.NET Core, C#, SQL Server, Laravel, and modern front-end technologies.",
        "Design and optimize database schemas and queries for reporting, transactional workflows, and growing data volumes.",
        "Implement authentication, authorization, and role-based access control to secure application data and user workflows.",
        "Participate in code reviews, debugging, performance tuning, deployment, and post-release maintenance.",
      ],
      ne: [
        "ASP.NET Core, C#, SQL Server, Laravel र आधुनिक फ्रन्टएन्ड प्रविधिबाट वेब एप्लिकेसन विकास र मर्मत।",
        "रिपोर्टिङ, ट्रान्जेक्सनल वर्कफ्लो र बढ्दो डेटा भोल्युमका लागि डेटाबेस स्किमा र क्वेरी डिजाइन तथा अप्टिमाइजेसन।",
        "एप्लिकेसन डेटा र प्रयोगकर्ता वर्कफ्लो सुरक्षित गर्न प्रमाणीकरण, प्राधिकरण र भूमिका-आधारित पहुँच नियन्त्रण कार्यान्वयन।",
        "कोड समीक्षा, डिबगिङ, प्रदर्शन सुधार, डिप्लोयमेन्ट र पोस्ट-रिलिज मर्मतमा सहभागिता।",
      ],
    },
  },
  {
    name: { en: "CodSoft", ne: "CodSoft" },
    role: { en: "Software Development Intern", ne: "सफ्टवेयर डेभलपमेन्ट इन्टर्न" },
    location: { en: "Remote", ne: "रिमोट" },
    date: { en: "1 month internship", ne: "१ महिनाको इन्टर्नशिप" },
    highlights: {
      en: [
        "Developed and tested web application modules across front-end and back-end layers.",
        "Fixed defects and improved UI consistency and usability across application screens.",
        "Worked with Git-based version control, code review, and collaborative development workflows.",
      ],
      ne: [
        "फ्रन्टएन्ड र ब्याकएन्ड तहमा वेब एप्लिकेसन मोड्युल विकास र परीक्षण।",
        "बग फिक्स गरी एप्लिकेसन स्क्रिनको UI एकरूपता र प्रयोगयोग्यता सुधार।",
        "Git-आधारित भर्सन कन्ट्रोल, कोड समीक्षा र सहकार्यात्मक विकासमा काम।",
      ],
    },
  },
];

/** Conferences, workshops, and community roles, shown in "Activities". */
export const activities: ActivityItem[] = [
  {
    name: { en: "2nd International Conference on Heritage, Innovation and Transformation", ne: "Heritage, Innovation and Transformation सम्बन्धी दोस्रो अन्तर्राष्ट्रिय सम्मेलन" },
    role: { en: "IT Support", ne: "IT Support" },
    location: { en: "FWU + IIT Roorkee", ne: "FWU + IIT Roorkee" },
    date: { en: "February 2025", ne: "फेब्रुअरी २०२५" },
    highlights: {
      en: ["Provided technical and on-site IT support for the conference."],
      ne: ["सम्मेलनका लागि प्राविधिक तथा स्थलमै IT Support प्रदान।"],
    },
    photos: [
      {
        src: "/activities/IT-Support.jpg",
        caption: {
          en: "Certificate of Appreciation — IT Support, 7–9 February 2025",
          ne: "प्रशंसा-पत्र — IT Support, ७–९ फेब्रुअरी २०२५",
        },
      },
    ],
  },
  {
    name: { en: "3rd International Conference on Heritage, Innovation and Transformation", ne: "Heritage, Innovation and Transformation सम्बन्धी तेस्रो अन्तर्राष्ट्रिय सम्मेलन" },
    role: { en: "Technical Assistant", ne: "प्राविधिक सहायक" },
    location: { en: "FWU + Nepal Materials Science Society", ne: "FWU + Nepal Materials Science Society" },
    date: { en: "February 2026", ne: "फेब्रुअरी २०२६" },
    highlights: {
      en: ["Supported conference technology and technical operations."],
      ne: ["सम्मेलनको प्रविधि र प्राविधिक सञ्चालनमा सहयोग।"],
    },
    photos: [
      {
        src: "/activities/technical-assistant-third-international-conference.jpeg",
        caption: {
          en: "Certificate of Appreciation — Technical Assistant, 17–19 February 2026",
          ne: "प्रशंसा-पत्र — प्राविधिक सहायक, १७–१९ फेब्रुअरी २०२६",
        },
      },
    ],
  },
  {
    name: { en: "7-Day Jira Workshop", ne: "७-दिने Jira कार्यशाला" },
    role: { en: "Workshop Coordinator", ne: "कार्यशाला संयोजक" },
    location: { en: "Delta Dynamics Academy", ne: "Delta Dynamics Academy" },
    date: {
      en: "January 31 — February 6, 2026",
      ne: "जनवरी ३१ — फेब्रुअरी ६, २०२६",
    },
    photos: [
      {
        src: "/activities/workshop-coordinator-delta.png",
        caption: {
          en: "Certificate of Appreciation — Workshop Coordinator",
          ne: "प्रशंसा-पत्र — कार्यशाला संयोजक",
        },
      },
    ],
  },
];

export const certifications: AwardItem[] = [
  {
    year: "2026",
    title: "Startup Grant for Innovative IT Solutions",
    awarder: "University Grants Commission (UGC) Nepal",
  },
  {
    year: "2025",
    title: "Delta Ambassador 2025 (Cohort 1)",
    awarder: "Delta Dynamics Academy",
    photos: [
      {
        src: "/certifications/ambassador-delta.jpg",
        caption: {
          en: "Delta Ambassador 2025 — Cohort 1 announcement",
          ne: "डेल्टा एम्बेसडर २०२५ — कोहर्ट १ घोषणा",
        },
      },
    ],
  },
  {
    year: "2025",
    title: "AWS Cloud Club Representative",
    awarder: "AWS Cloud Club",
    photos: [
      {
        src: "/certifications/aws-cr.jpg",
        caption: {
          en: "College Representative — Far-Western University Central Branch",
          ne: "कलेज प्रतिनिधि — सुदूरपश्चिम विश्वविद्यालय केन्द्रीय शाखा",
        },
      },
    ],
  },
  {
    year: "2025",
    title: "Workshop on Artificial Intelligence",
    awarder: "Central Department of CSIT, Far Western University",
  },
  {
    year: "2025",
    title: "Digital Repository Project",
    awarder: "Learn and Earn Program, Far Western University",
    photos: [
      {
        src: "/certifications/certification-learn-and-earn.jpg",
        caption: {
          en: "Certificate of Completion — 11 May 2025",
          ne: "समापन प्रमाणपत्र — ११ मे २०२५",
        },
      },
      {
        src: "/certifications/learn-and-earn.jpeg",
        caption: {
          en: "Certificate ceremony with fellow Learn and Earn participants",
          ne: "Learn and Earn सहभागीहरूसँग प्रमाणपत्र वितरण समारोह",
        },
      },
    ],
  },
  {
    year: "2026",
    title: "Aspire Leaders Program (40 hours)",
    awarder: "Aspire Institute",
  },
];

export const languages: LanguageItem[] = [
  {
    name: { en: "Nepali", ne: "नेपाली" },
    level: {
      en: "Native",
      ne: "मातृभाषा",
    },
  },
  {
    name: { en: "English", ne: "अंग्रेजी" },
    level: {
      en: "Professional working proficiency",
      ne: "व्यावसायिक कार्य दक्षता",
    },
  },
  {
    name: { en: "Hindi", ne: "हिन्दी" },
    level: { en: "Conversational", ne: "कुराकानी स्तर" },
  },
];

/** All contact methods, as listed in the Contact section. */
export const contacts: ContactItem[] = [
  ...present(Object.values(profileContacts)),
  ...extraContacts,
];

/**
 * Which sections have content. Empty sections are hidden from the page and the
 * navigation automatically, so removing all entries of a section simply removes
 * it from the site without leaving empty headings or broken links.
 */
export const sectionAvailability: Record<SectionId, boolean> = {
  home: true,
  experience: experience.length > 0,
  projects: projects.length > 0,
  research: researchInterests.interests.length > 0,
  notes: readingNotes.items.length > 0,
  skills: skills.length > 0,
  education: education.length > 0,
  activities: activities.length > 0,
  certifications: certifications.length > 0,
  languages: languages.length > 0,
  contact: contacts.length > 0,
};

/** Sections that have content, in page order. Drives both the page and the nav. */
export const navSections: SectionNavItem[] = sectionOrder
  .filter((id) => sectionAvailability[id])
  .map((id) => ({ id, label: sectionLabels[id] }));

export const ui = {
  sections: { en: "Sections", ne: "खण्डहरू" },
  menu: { en: "Menu", ne: "मेनु" },
  darkMode: { en: "Dark mode", ne: "डार्क मोड" },
  lightMode: { en: "Light mode", ne: "लाइट मोड" },
  details: { en: "Details", ne: "विवरण" },
  showMore: { en: "Show more", ne: "थप हेर्नुहोस्" },
  showLess: { en: "Show less", ne: "कम हेर्नुहोस्" },
  liveSite: { en: "Live site", ne: "लाइभ साइट" },
  source: { en: "Source", ne: "स्रोत" },
  problem: { en: "The problem", ne: "समस्या" },
  myRole: { en: "My role", ne: "मेरो भूमिका" },
  technologies: { en: "Technologies used", ne: "प्रयोग गरिएका प्रविधिहरू" },
  challenges: { en: "Technical decisions", ne: "प्राविधिक निर्णयहरू" },
  outcomes: { en: "Outcomes", ne: "नतिजा" },
  researchQuestion: { en: "Research question", ne: "अनुसन्धान प्रश्न" },
  motivation: { en: "Motivation", ne: "प्रेरणा" },
  approach: { en: "Approach", ne: "दृष्टिकोण" },
  methods: { en: "Methods & tools", ne: "विधि र उपकरणहरू" },
  datasets: { en: "Datasets", ne: "डेटासेटहरू" },
  evaluation: { en: "Evaluation", ne: "मूल्याङ्कन" },
  findings: { en: "Findings & lessons", ne: "निष्कर्ष र सिकाइ" },
  limitations: { en: "Limitations", ne: "सीमाहरू" },
  references: { en: "References", ne: "सन्दर्भहरू" },
  responsiblePractice: { en: "Responsible practice", ne: "जिम्मेवार अभ्यास" },
  myNotes: { en: "My notes", ne: "मेरा टिप्पणीहरू" },
  viewSource: { en: "View source", ne: "स्रोत हेर्नुहोस्" },
  filterByTech: {
    en: "Filter projects by technology",
    ne: "प्रविधि अनुसार परियोजना फिल्टर गर्नुहोस्",
  },
  allProjects: { en: "All", ne: "सबै" },
  noProjects: {
    en: "No projects match this filter.",
    ne: "यो फिल्टरसँग मेल खाने परियोजना भेटिएन।",
  },
  relevantCoursework: { en: "Relevant coursework", ne: "सम्बन्धित पाठ्यक्रम" },
  downloadCv: { en: "Download CV", ne: "CV डाउनलोड गर्नुहोस्" },
  emailMe: { en: "Email me", ne: "इमेल गर्नुहोस्" },
  close: { en: "Close", ne: "बन्द गर्नुहोस्" },
  viewLarger: { en: "View larger image", ne: "ठूलो तस्बिर हेर्नुहोस्" },
} satisfies Record<string, Bi>;
