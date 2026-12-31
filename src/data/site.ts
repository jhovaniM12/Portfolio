export const name = "Jhovani Moreno";

export const email = "jhovanimoreno12@gmail.com";
export const linkedin = "https://www.linkedin.com/in/jhovani-moreno/";
export const credentials = [
  {
    "issuer": "CEL",
    "organization": "Center of Education and Leadership US",
    "icon": "java.svg",
    "date": "2026-12",
    "title": "Java AI Backend Developer",
    "id": "7592837670",
    "url": "https://certificate.cel-edu.com/view/7592837670"
  },
  {
    "issuer": "Udemy",
    "date": "2025-05",
    "title": "Master en JavaScript: Aprender JS, jQuery, Angular, NodeJS",
    "id": "UC-c2470373-fa15-42d0-b040-54bbd03fea86"
  },
  {
    "issuer": "Google",
    "date": "2025-03",
    "title": "Aspectos básicos del diseño de la experiencia del usuario",
    "id": "ZBD361ZA4L53"
  },
  {
    "issuer": "Udemy",
    "date": "2024-08",
    "title": "Master en CSS: Responsive, SASS, Flexbox, Grid y Bootstrap",
    "id": "UC-956ebe24-9641-4a25-b0a0-bbd17e57f476"
  },
  {
    "issuer": "Platzi",
    "date": "2024-06",
    "title": "Curso de Fundamentos de Python",
    "id": "5dba8422-72e6-4389-9f1c-3d0608e33477"
  },
  {
    "issuer": "Platzi",
    "date": "2023-09",
    "title": "Curso de Configuración de Entorno de Desarrollo en Windows",
    "id": "9eb8b6ff-52ed-4254-9dbe-4a400ea467f9"
  }
];

export type SkillCategoryId = "frontend" | "backend" | "cloud" | "databases" | "ai" | "tools";

export type Skill = {
  name: string;
  icon: string;
  color?: string;
  source?: "local";
};

export const skills: { id: SkillCategoryId; items: Skill[] }[] = [
  {
    id: "frontend",
    items: [
      { name: "React", icon: "react", color: "61DAFB" },
      { name: "Next.js", icon: "nextdotjs", color: "ffffff" },
      { name: "JavaScript", icon: "javascript", color: "F7DF1E" },
      { name: "TypeScript", icon: "typescript", color: "3178C6" },
      { name: "HTML5", icon: "html5", color: "E34F26" },
      { name: "CSS3", icon: "css", color: "1572B6" },
      { name: "MUI", icon: "mui", color: "007FFF" },
      { name: "shadcn/ui", icon: "shadcnui", color: "ffffff" },
      { name: "Tailwind CSS", icon: "tailwindcss", color: "06B6D4" },
    ],
  },
  {
    id: "backend",
    items: [
      { name: "Node.js", icon: "nodedotjs", color: "5FA04E" },
      { name: "Express", icon: "express", color: "ffffff" },
      { name: "Python", icon: "python", color: "3776AB" },
      { name: "Java", icon: "java.svg", source: "local" },
      { name: "FastAPI", icon: "fastapi", color: "009688" },
    ],
  },
  {
    id: "cloud",
    items: [
      { name: "AWS", icon: "aws.svg", source: "local" },
      { name: "Docker", icon: "docker", color: "2496ED" },
      { name: "Git", icon: "git", color: "F05032" },
      { name: "GitHub", icon: "github", color: "ffffff" },
      { name: "Vercel", icon: "vercel", color: "ffffff" },
    ],
  },
  {
    id: "databases",
    items: [
      { name: "PostgreSQL", icon: "postgresql", color: "4169E1" },
      { name: "Neon", icon: "neon", color: "00E599" },
      { name: "Redis", icon: "redis", color: "FF4438" },
      { name: "MySQL", icon: "mysql", color: "55AADD" },
      { name: "MongoDB", icon: "mongodb", color: "47A248" },
    ],
  },
  {
    id: "ai",
    items: [
      { name: "Claude Code", icon: "claude-color.svg", source: "local" },
      { name: "Codex CLI", icon: "codex-color.svg", source: "local" },
      { name: "Gemini CLI", icon: "gemini-color.svg", source: "local" },
      { name: "Herdr", icon: "herdr.ico", source: "local" },
    ],
  },
  {
    id: "tools",
    items: [
      { name: "Figma", icon: "figma", color: "F24E1E" },
      { name: "Excalidraw", icon: "excalidraw", color: "A8A5FF" },
      { name: "WordPress", icon: "wordpress", color: "52ACCC" },
    ],
  },
];

export const iconUrl = (s: Skill) =>
  s.source === "local"
    ? `/icons/${s.icon}`
    : `https://cdn.simpleicons.org/${s.icon}/${s.color}`;
