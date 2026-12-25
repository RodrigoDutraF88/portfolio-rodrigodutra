export const site = {
  name: "Rodrigo Dutra",
  github: "https://github.com/RodrigoDutraF88",
  linkedin: "https://www.linkedin.com/in/rodrigodutra8",
  leetcode: "https://leetcode.com/u/Rodrigo88/",
  linktree: "https://linktr.ee/rodrigodutra_",
  email: "rodrigodutraf88@gmail.com",
  whatsapp: "5561999971502",
} as const;

const resolvedSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "https://rodrigodutra.dev");

export const siteUrl = resolvedSiteUrl.replace(/\/$/, "");

export const sections = ["about", "projects", "skills", "contact"] as const;

export const resumeHref = "/cv.pdf";

export const externalLinks = [
  { label: "GitHub", href: site.github },
  { label: "LinkedIn", href: site.linkedin },
  { label: "LeetCode", href: site.leetcode },
] as const;
