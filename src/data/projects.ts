/**
 * Featured projects — the single source of truth for the Selected Work grid.
 *
 * To add a project: copy an entry, change the fields, and put its preview in
 * `public/assets/projects/` using the path you set in `image`.
 * If the file at `image` is missing, the card falls back to `placeholder`.
 *
 * The three entries below are clearly-labelled sample slots so the page ships
 * without invented case studies. Replace them with real work when ready.
 */
export type ProjectLayout = "wide" | "tall" | "cinema";

export type Project = {
  /** Stable id, also used for React keys. */
  id: string;
  /** Two-digit index shown on the card and in the placeholder plate. */
  index: string;
  title: string;
  category: string;
  description: string;
  stack: string[];
  /** Real preview image, relative to /public. e.g. "/assets/projects/project-01.png" */
  image: string;
  /** Shown automatically while `image` does not exist. */
  placeholder: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
  /** Leave null to hide the button. */
  liveUrl: string | null;
  /** Leave null to hide the button. */
  githubUrl: string | null;
  /** Grid treatment on desktop: wide (7 cols), tall (5 cols, offset), cinema (9 cols, centred). */
  layout: ProjectLayout;
  /** Marks the entry as a placeholder — renders a small "Sample" tag. */
  isSample?: boolean;
};

export const projects: Project[] = [
  {
    id: "project-01",
    index: "01",
    title: "Project One",
    category: "Web Experience",
    description:
      "Sample slot — describe the problem, your role and what made this build interesting. Replace this entry in src/data/projects.ts.",
    stack: ["Next.js", "TypeScript", "WebGL"],
    image: "/assets/projects/project-01.png",
    placeholder: "/assets/projects/project-01.placeholder.svg",
    imageAlt: "Placeholder preview for Project One — add project-01.png",
    imageWidth: 1600,
    imageHeight: 1000,
    liveUrl: null,
    githubUrl: null,
    layout: "wide",
    isSample: true,
  },
  {
    id: "project-02",
    index: "02",
    title: "Project Two",
    category: "Interface & Motion",
    description:
      "Sample slot — a short, concrete note about the build works better than a list of features. Swap in a real project and its links.",
    stack: ["React", "Framer Motion", "Tailwind CSS"],
    image: "/assets/projects/project-02.png",
    placeholder: "/assets/projects/project-02.placeholder.svg",
    imageAlt: "Placeholder preview for Project Two — add project-02.png",
    imageWidth: 1000,
    imageHeight: 1250,
    liveUrl: null,
    githubUrl: null,
    layout: "tall",
    isSample: true,
  },
  {
    id: "project-03",
    index: "03",
    title: "Project Three",
    category: "Creative Coding",
    description:
      "Sample slot — use this wider card for a flagship piece, a case study or an experiment you want people to click first.",
    stack: ["Three.js", "GLSL", "React Three Fiber"],
    image: "/assets/projects/project-03.png",
    placeholder: "/assets/projects/project-03.placeholder.svg",
    imageAlt: "Placeholder preview for Project Three — add project-03.png",
    imageWidth: 1600,
    imageHeight: 900,
    liveUrl: null,
    githubUrl: null,
    layout: "cinema",
    isSample: true,
  },
];

/**
 * Example of a filled-in entry:
 *
 * {
 *   id: "kucing-dashboard",
 *   index: "04",
 *   title: "Kucing Dashboard",
 *   category: "Product Design",
 *   description: "A tiny analytics dashboard for people who run too many side projects.",
 *   stack: ["Next.js", "TypeScript", "PostgreSQL"],
 *   image: "/assets/projects/project-04.png",
 *   placeholder: "/assets/projects/project-04.placeholder.svg",
 *   imageAlt: "Kucing Dashboard analytics overview",
 *   imageWidth: 1600,
 *   imageHeight: 1000,
 *   liveUrl: "https://example.com",
 *   githubUrl: "https://github.com/usedbysatdam/example",
 *   layout: "wide",
 * },
 */
