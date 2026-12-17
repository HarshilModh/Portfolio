import {
  SiJavascript, SiTypescript, SiPython, SiC, SiCplusplus,
  SiReact, SiNextdotjs, SiAngular, SiTailwindcss, SiShadcnui,
  SiReactquery, SiNodedotjs, SiExpress, SiFastapi,
  SiPostgresql, SiMongodb, SiRedis, SiPrisma, SiSocketdotio,
  SiGraphql, SiOpenai, SiClaude, SiGooglegemini, SiLangchain,
  SiAmazonwebservices, SiDocker, SiGithubactions, SiLinux,
  SiPytest, SiClerk, SiFirebase, SiJsonwebtokens, SiStripe, SiSpringboot,
  SiRedux, SiVite, SiZod, SiKubernetes, SiVercel, SiVitest, SiPostman, SiGit,
} from 'react-icons/si';
import { FaJava } from 'react-icons/fa6';
import {
  Axis3d, BarChart3, Box, Boxes, Braces, Database, FileSearch, Fingerprint, Gauge,
  Infinity as InfinityIcon, KeyRound, ListOrdered, Plug, ShieldCheck, Workflow, Wrench, Zap,
} from 'lucide-react';

// Official brand silhouettes from Simple Icons and Font Awesome.
// Concepts and tools without a brand mark (SQL, RAG, RBAC, etc.) use a matching Lucide glyph.
const LOGOS = {
  JavaScript: SiJavascript,
  TypeScript: SiTypescript,
  Python: SiPython,
  Java: FaJava,
  'Spring Boot': SiSpringboot,
  C: SiC,
  'C++': SiCplusplus,
  React: SiReact,
  'Next.js': SiNextdotjs,
  Angular: SiAngular,
  'Tailwind CSS': SiTailwindcss,
  'shadcn/ui': SiShadcnui,
  'TanStack Query': SiReactquery,
  'Node.js': SiNodedotjs,
  Express: SiExpress,
  FastAPI: SiFastapi,
  PostgreSQL: SiPostgresql,
  MongoDB: SiMongodb,
  Redis: SiRedis,
  Prisma: SiPrisma,
  'WebSockets (Socket.IO)': SiSocketdotio,
  GraphQL: SiGraphql,
  OpenAI: SiOpenai,
  Claude: SiClaude,
  Gemini: SiGooglegemini,
  LangChain: SiLangchain,
  'AWS Bedrock': SiAmazonwebservices,
  'AWS (S3, Bedrock)': SiAmazonwebservices,
  'Vercel AI SDK': SiVercel,
  Vercel: SiVercel,
  Kubernetes: SiKubernetes,
  Docker: SiDocker,
  'GitHub Actions': SiGithubactions,
  Linux: SiLinux,
  pytest: SiPytest,
  Clerk: SiClerk,
  'Firebase Auth': SiFirebase,
  JWT: SiJsonwebtokens,
  Stripe: SiStripe,
  Redux: SiRedux,
  Vite: SiVite,
  Zod: SiZod,
  Vitest: SiVitest,
  Postman: SiPostman,
  Git: SiGit,
};

const GLYPHS = {
  SQL: Database,
  Recharts: BarChart3,
  BullMQ: ListOrdered,
  RAG: FileSearch,
  MCP: Plug,
  LangGraph: Workflow,
  pgvector: Axis3d,
  Qdrant: Boxes,
  'CI/CD': InfinityIcon,
  OAuth: KeyRound,
  RBAC: ShieldCheck,
  'HMAC-SHA256': Fingerprint,
  'Rate Limiting': Gauge,
  'REST APIs': Braces,
  'Tool Calling': Wrench,
  Inngest: Zap,
  E2B: Box,
};

export function TechLogo({ name }) {
  const Logo = LOGOS[name];
  if (Logo) return <Logo className="tech-logo" aria-hidden="true" focusable="false" />;
  const Glyph = GLYPHS[name];
  if (Glyph) return <Glyph className="tech-logo" strokeWidth={1.75} aria-hidden="true" focusable="false" />;
  return null;
}
