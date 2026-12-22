/**
 * Skills & technologies — edit the groups or items freely.
 * `icon` values map to Lucide icons inside components/sections/Skills.tsx.
 */
export type StackItem = { name: string; icon: string };

export type StackGroup = {
  id: string;
  code: string;
  title: string;
  blurb: string;
  icon: string;
  items: StackItem[];
};

export const stackGroups: StackGroup[] = [
  {
    id: "frontend",
    code: "A",
    title: "Frontend Development",
    blurb: "Interfaces that feel fast, accessible and considered.",
    icon: "layout",
    items: [
      { name: "TypeScript", icon: "braces" },
      { name: "React", icon: "atom" },
      { name: "Next.js", icon: "layers" },
      { name: "Tailwind CSS", icon: "wind" },
      { name: "Framer Motion", icon: "spline" },
      { name: "Lenis", icon: "moveVertical" },
    ],
  },
  {
    id: "backend",
    code: "B",
    title: "Backend Development",
    blurb: "APIs and data that stay out of the way.",
    icon: "server",
    items: [
      { name: "Node.js", icon: "hexagon" },
      { name: "Express", icon: "route" },
      { name: "PostgreSQL", icon: "database" },
      { name: "Prisma", icon: "triangle" },
      { name: "REST APIs", icon: "webhook" },
      { name: "Supabase", icon: "zap" },
    ],
  },
  {
    id: "creative",
    code: "C",
    title: "Creative Development",
    blurb: "Where motion, 3D and play live.",
    icon: "sparkles",
    items: [
      { name: "Three.js", icon: "box" },
      { name: "React Three Fiber", icon: "boxes" },
      { name: "WebGL", icon: "gem" },
      { name: "GLSL", icon: "binary" },
      { name: "GSAP", icon: "timer" },
      { name: "Blender", icon: "shell" },
    ],
  },
  {
    id: "workflow",
    code: "D",
    title: "Tools & Workflow",
    blurb: "How the work gets from sketch to shipped.",
    icon: "terminal",
    items: [
      { name: "Git", icon: "gitBranch" },
      { name: "GitHub", icon: "workflow" },
      { name: "VS Code", icon: "code" },
      { name: "Figma", icon: "penTool" },
      { name: "Vercel", icon: "rocket" },
      { name: "Notion", icon: "notebook" },
    ],
  },
];
