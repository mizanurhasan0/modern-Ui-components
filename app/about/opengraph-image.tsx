import { ogContentType, ogSize, renderOgCard } from "@/components/site/og-card";
import { siteUrl } from "@/lib/site";

export const size = ogSize;
export const contentType = ogContentType;
export const alt = "About Mizanur Hasan — full-stack developer";

export default function Image() {
  return renderOgCard({
    eyebrow: "About",
    title: "About Mizanur Hasan",
    description: "Experience, skills, selected case studies, and the Component Lab collection of live React components.",
    footer: `${new URL(siteUrl).host} · Full-stack developer · Frontend focused`,
  });
}
