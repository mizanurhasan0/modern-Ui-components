import { ogContentType, ogSize, renderOgCard } from "@/components/site/og-card";
import { siteUrl } from "@/lib/site";

export const size = ogSize;
export const contentType = ogContentType;
export const alt = "About Mizanur Hasan — Frontend & Full-Stack Engineer";

export default function Image() {
  return renderOgCard({
    eyebrow: "About",
    title: "About Mizanur Hasan",
    description:
      "Frontend & Full-Stack Engineer building React, Next.js, TypeScript, Node.js, NestJS, Python, Laravel, PostgreSQL, and AWS applications.",
    footer: `${new URL(siteUrl).host} · Frontend & Full-Stack Engineer`,
  });
}
