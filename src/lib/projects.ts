import { site } from "@/lib/site";

export const projectCategories = ["fullstack", "backend", "systems", "learning"] as const;

export type ProjectCategory = (typeof projectCategories)[number];

export type Project = {
  slug: string;
  name: string;
  repo?: string;
  category: ProjectCategory;
  tags: string[];
};

export const projects: Project[] = [
  {
    slug: "zgeeks",
    name: "ZGEEKS Simulados",
    category: "fullstack",
    tags: ["Next.js", "FastAPI", "PostgreSQL", "Google Cloud"],
  },
  {
    slug: "bookshelf",
    name: "Bookshelf App",
    repo: "bookshelf-app",
    category: "fullstack",
    tags: ["Next.js", "tRPC", "Prisma", "PostgreSQL", "Docker"],
  },
  {
    slug: "homelab",
    name: "Dev Homelab",
    repo: "dev-homelab",
    category: "systems",
    tags: ["Fedora", "Docker Compose", "Traefik", "Prometheus", "Grafana"],
  },
  {
    slug: "piggyme",
    name: "PiggyMe",
    repo: "FGA0138-MDS-Ajax/2026.1-T03-Brooks",
    category: "fullstack",
    tags: ["Node.js", "Express", "MySQL", "JWT"],
  },
  {
    slug: "algocards",
    name: "AlgoCards",
    repo: "AlgoCards",
    category: "fullstack",
    tags: ["Next.js", "tRPC", "Prisma", "FSRS"],
  },
  {
    slug: "stockio",
    name: "Stock.io",
    repo: "GiovanniMateus/ValeteDeCopas_PT_CJR_Backend",
    category: "backend",
    tags: ["NestJS", "Prisma", "PostgreSQL", "JWT"],
  },
  {
    slug: "unitask",
    name: "UniTask",
    repo: "Projeto-UniTask",
    category: "fullstack",
    tags: ["JavaScript", "Express", "Supabase", "Canvas API"],
  },
  {
    slug: "budgetpro",
    name: "BudgetPro",
    repo: "BudgetPro",
    category: "fullstack",
    tags: ["JavaScript", "Chart.js", "LocalStorage", "Fetch API"],
  },
  {
    slug: "imageGallery",
    name: "Serverless Image Gallery",
    repo: "serverless-image-gallery",
    category: "fullstack",
    tags: ["AWS", "Terraform", "React", "Python"],
  },
  {
    slug: "fgm",
    name: "Novo FGM",
    category: "fullstack",
    tags: ["Next.js", "NestJS", "Prisma", "PostgreSQL"],
  },
  {
    slug: "compiler",
    name: "Compiladores UnB",
    repo: "pedrolrm/compiladores-unb",
    category: "systems",
    tags: ["C", "Flex", "Bison"],
  },
  {
    slug: "atividadeDocker",
    name: "Atividade Docker",
    repo: "ATIVIDADE-DOCKER",
    category: "systems",
    tags: ["Docker", "Compose", "GitHub Actions", "GHCR"],
  },
  {
    slug: "learning",
    name: "Learning Journal 2026",
    repo: "learning-journal-2026",
    category: "learning",
    tags: ["TypeScript", "NestJS", "Algorithms"],
  },
  {
    slug: "cinema",
    name: "Cinema CLI",
    repo: "cli-cinema-manager",
    category: "systems",
    tags: ["Python", "CLI"],
  },
  {
    slug: "dataStructures",
    name: "Estruturas de Dados",
    repo: "estrutura-de-dados-1-unb",
    category: "learning",
    tags: ["C", "Algorithms"],
  },
  {
    slug: "deployCicd",
    name: "Atividade Deploy CI/CD",
    repo: "ATIVIDADE-DEPLOY-CI-CD",
    category: "systems",
    tags: ["CI/CD", "Deploy", "GitHub Actions"],
  },
];

export function repoUrl(project: Project): string | null {
  if (!project.repo) return null;
  return project.repo.includes("/")
    ? `https://github.com/${project.repo}`
    : `${site.github}/${project.repo}`;
}
