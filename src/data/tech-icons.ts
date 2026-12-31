import type { Skill } from "./site";
import { iconUrl } from "./site";

/**
 * Mapea el nombre de una tecnología (como aparece en projects.ts) a su icono.
 * Usa Simple Icons (CDN) o los SVG locales de /public/icons.
 */
const icons: Record<string, Skill> = {
  "Next.js": { name: "Next.js", icon: "nextdotjs", color: "ffffff" },
  "Next.js 16": { name: "Next.js", icon: "nextdotjs", color: "ffffff" },
  React: { name: "React", icon: "react", color: "61DAFB" },
  "React 19": { name: "React", icon: "react", color: "61DAFB" },
  TypeScript: { name: "TypeScript", icon: "typescript", color: "3178C6" },
  "Tailwind CSS": { name: "Tailwind", icon: "tailwindcss", color: "06B6D4" },
  "Tailwind CSS 4": { name: "Tailwind", icon: "tailwindcss", color: "06B6D4" },
  "shadcn/ui": { name: "shadcn/ui", icon: "shadcnui", color: "ffffff" },
  "Radix UI": { name: "Radix UI", icon: "radixui", color: "ffffff" },
  "Material UI": { name: "MUI", icon: "mui", color: "007FFF" },
  "Node.js": { name: "Node.js", icon: "nodedotjs", color: "5FA04E" },
  Hono: { name: "Hono", icon: "hono", color: "E36002" },
  Python: { name: "Python", icon: "python", color: "3776AB" },
  FastAPI: { name: "FastAPI", icon: "fastapi", color: "009688" },
  "Java 17": { name: "Java", icon: "java.svg", source: "local" },
  "Spring Boot": { name: "Spring Boot", icon: "springboot", color: "6DB33F" },
  "Spring Boot 4": { name: "Spring Boot", icon: "springboot", color: "6DB33F" },
  "Spring Security": { name: "Spring Security", icon: "springsecurity", color: "6DB33F" },
  JWT: { name: "JWT", icon: "jsonwebtokens", color: "ffffff" },
  PostgreSQL: { name: "PostgreSQL", icon: "postgresql", color: "4169E1" },
  Supabase: { name: "Supabase", icon: "supabase", color: "3FCF8E" },
  Neon: { name: "Neon", icon: "neon", color: "00E599" },
  TypeORM: { name: "TypeORM", icon: "typeorm", color: "FE0803" },
  Zod: { name: "Zod", icon: "zod", color: "3E67B1" },
  Stripe: { name: "Stripe", icon: "stripe", color: "635BFF" },
  "Google Gemini": { name: "Gemini", icon: "googlegemini", color: "8E75B2" },
  Docker: { name: "Docker", icon: "docker", color: "2496ED" },
  "Swagger / OpenAPI": { name: "Swagger", icon: "swagger", color: "85EA2D" },
  JUnit: { name: "JUnit", icon: "junit5", color: "25A162" },
  Vercel: { name: "Vercel", icon: "vercel", color: "ffffff" },
  Render: { name: "Render", icon: "render", color: "ffffff" },
  Git: { name: "Git", icon: "git", color: "F05032" },
  "AWS Lambda": { name: "AWS", icon: "aws.svg", source: "local" },
  "AWS Fargate": { name: "AWS", icon: "aws.svg", source: "local" },
  "AWS S3": { name: "AWS", icon: "aws.svg", source: "local" },
  "AWS API Gateway": { name: "AWS", icon: "aws.svg", source: "local" },
  "API Gateway": { name: "AWS", icon: "aws.svg", source: "local" },
  "AWS SQS": { name: "AWS", icon: "aws.svg", source: "local" },
  "Amazon SQS": { name: "AWS", icon: "aws.svg", source: "local" },
  DynamoDB: { name: "DynamoDB", icon: "aws.svg", source: "local" },
  "AWS SNS": { name: "AWS", icon: "aws.svg", source: "local" },
  "AWS CloudWatch": { name: "AWS", icon: "aws.svg", source: "local" },
  "SST v3": { name: "SST", icon: "sst", color: "E27152" },
  "WhatsApp Cloud API": { name: "WhatsApp", icon: "whatsapp", color: "25D366" },
  "Meta Graph API": { name: "Meta", icon: "meta", color: "0866FF" },
  "Pusher Beams": { name: "Pusher", icon: "pusher", color: "8B5CF6" },
  GSAP: { name: "GSAP", icon: "greensock", color: "88CE02" },
  Astro: { name: "Astro", icon: "astro", color: "BC52EE" },
};

export function techIcon(name: string): string | undefined {
  const skill = icons[name];
  return skill ? iconUrl(skill) : undefined;
}
