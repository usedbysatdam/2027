/**
 * Personal content — edit everything here.
 * Copy is written to be true without inventing facts (no fake employers,
 * locations, numbers or dates). Add your own details where marked.
 */

export type NavItem = { label: string; href: string };
export type SocialIcon = "github" | "instagram" | "mail";
export type SocialLink = {
  label: string;
  handle: string;
  href: string;
  icon: SocialIcon;
};

export const profile = {
  name: "Satria",
  shortName: "satt",
  wordmark: "satt",
  role: "Creative Developer",
  roles: [
    "Creative Developer",
    "Interface Designer",
    "WebGL Tinkerer",
    "Front-end Engineer",
  ],
  availability: {
    open: true,
    label: "Available for new projects",
  },
  greeting: {
    lead: "Hi, I'm",
    name: "Satria",
  },
  intro:
    "I design and build playful, considered web experiences — where sharp typography, motion and a little 3D make a site feel alive.",

  email: "sattdamdamar@gmail.com",
  github: "https://github.com/usedbysatdam",
  githubHandle: "usedbysatdam",
  instagram: "https://instagram.com/satt.dam",
  instagramHandle: "satt.dam",

  // Optional extras — uncomment and fill in if you want them shown.
  // location: "Your city, Country",
  // resumeUrl: "/assets/resume.pdf",

  about: {
    heading: ["Design brain,", "developer hands."],
    lead: "I'm Satria — a creative developer who likes the space where design meets code.",
    paragraphs: [
      "Most of what I make lives in the browser: interfaces, landing pages, small experiments and the occasional 3D toy. I care about how things feel as much as how they look — the rhythm of the type, the weight of a hover, the half-second a transition takes.",
      "My favourite work sits between disciplines. One day it's clean TypeScript and a component that behaves; the next it's tuning lighting on a 3D scene or nudging a pixel cat until it sits just right. I like details that reward a second look.",
    ],
    focus: [
      {
        title: "Design engineering",
        description:
          "Turning loose ideas and static mockups into interfaces with a point of view.",
      },
      {
        title: "Interface development",
        description:
          "Fast, accessible front-ends built with React, Next.js and TypeScript.",
      },
      {
        title: "Creative experiments",
        description:
          "Motion, WebGL and small interactive toys that make the web less boring.",
      },
    ],
    awayFromKeyboard:
      "Probably petting a cat. Cuking — the tuxedo cat further down this page — runs quality assurance around here.",
    facts: [
      { label: "Focus", value: "Creative development" },
      { label: "Working style", value: "Design + code, together" },
      { label: "Status", value: "Open to collaborate" },
    ],
  },

  mascot: {
    name: "Cuking",
    role: "Chief Meow Officer",
    description:
      "Part mascot, part creative director, part tiny tuxedo cat. Cuking supervises late-night commits, approves colour choices (pink ears are non-negotiable) and reminds me that good work doesn't have to be so serious.",
    /** Lines Cuking says when you pet him. Swap freely. */
    lines: [
      "meow. ship it.",
      "I approve this palette.",
      "one more commit, then naps.",
      "have you tried petting the bug away?",
      "purr-fect. keep going.",
    ],
    responsibilities: [
      { label: "Keyboard supervision", note: "Sitting, mostly" },
      { label: "Palette approval", note: "Pink ears only" },
      { label: "Morale department", note: "Head of naps" },
    ],
  },

  contact: {
    heading: ["Have an idea?", "Let's make it real."],
    body: "I'm open to freelance work, collaborations and good conversations. Tell me what you're building and what you have in mind — email is the fastest way to reach me.",
  },
} as const;

export const navItems: NavItem[] = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export const socials: SocialLink[] = [
  {
    label: "GitHub",
    handle: "@usedbysatdam",
    href: profile.github,
    icon: "github",
  },
  {
    label: "Instagram",
    handle: "@satt.dam",
    href: profile.instagram,
    icon: "instagram",
  },
  {
    label: "Email",
    handle: profile.email,
    href: `mailto:${profile.email}`,
    icon: "mail",
  },
];

/** Tiny ticker copy used between hero and about. */
export const tickerItems = [
  "Interface design",
  "Creative development",
  "Motion",
  "WebGL",
  "Typography",
  "Prototyping",
  "Details, details",
];
