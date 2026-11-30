import type { Metadata } from "next";
import { AboutContact } from "@/components/site/about/about-contact";
import { AboutEducation } from "@/components/site/about/about-education";
import { AboutExperience } from "@/components/site/about/about-experience";
import { AboutHero } from "@/components/site/about/about-hero";
import { AboutNumbers } from "@/components/site/about/about-numbers";
import { AboutSkills } from "@/components/site/about/about-skills";
import { AboutWork } from "@/components/site/about/about-work";
import { ScrollRing } from "@/components/site/about/scroll-ring";
import { SectionRail, type RailItem } from "@/components/site/about/section-rail";
import { CursorHelicopter } from "@/components/site/hero/cursor-helicopter";
import { JsonLd } from "@/components/site/json-ld";
import { components } from "@/lib/component-registry";
import { aboutDetails } from "@/lib/profile-details";
import { absoluteUrl, pageMetadata } from "@/lib/site";
import { breadcrumbList, graph, personId, websiteId } from "@/lib/structured-data";
import styles from "./about.module.css";

const aboutDescription =
  "Mizanur Hasan is a full-stack developer with a frontend focus. His experience, skills, selected case studies, and the Component Lab collection of live React components.";

export const metadata: Metadata = pageMetadata({
  title: "About Mizanur Hasan",
  description: aboutDescription,
  path: "/about",
});

const educationSection: RailItem = { id: "education", label: "Education", icon: "cap" };

/**
 * The sections after the hero, top to bottom. Their heading numbers and the section rail both follow this
 * list, so a section that is left out takes its number with it.
 */
const sections = [
  { id: "numbers", label: "Lab in numbers", icon: "graph" },
  { id: "experience", label: "Experience", icon: "briefcase" },
  ...(aboutDetails.education ? [educationSection] : []),
  { id: "skills", label: "Skills", icon: "spark" },
  { id: "work", label: "Featured work", icon: "window" },
  { id: "contact", label: "Contact", icon: "mail" },
] as const satisfies readonly RailItem[];

/** A section's heading number: its place in the list, counting from one. */
const place = (id: string) => sections.findIndex((section) => section.id === id) + 1;

const railItems: readonly RailItem[] = [{ id: "profile", label: "Profile", icon: "user" }, ...sections];

const { education } = aboutDetails;

const aboutGraph = graph(
  {
    "@type": "ProfilePage",
    "@id": absoluteUrl("/about#profile"),
    url: absoluteUrl("/about"),
    name: "About Mizanur Hasan",
    description: aboutDescription,
    inLanguage: "en",
    isPartOf: { "@id": websiteId },
    mainEntity: { "@id": personId },
  },
  // Joins the Person the layout defines, adding what only this page knows.
  ...(education
    ? [
        {
          "@type": "Person",
          "@id": personId,
          alumniOf: {
            "@type": "CollegeOrUniversity",
            name: education.school,
            ...(education.url ? { url: education.url } : {}),
          },
        },
      ]
    : []),
  breadcrumbList([
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
  ]),
);

export default function AboutPage() {
  return (
    <main id="main-content" className={styles.page}>
      <JsonLd data={aboutGraph} />
      <div className={styles.container}>
        <AboutHero />
        <AboutNumbers number={place("numbers")} />
        <AboutExperience number={place("experience")} />
        {education ? <AboutEducation education={education} number={place("education")} /> : null}
        <AboutSkills number={place("skills")} />
        <AboutWork number={place("work")} />
        {/* Read here and passed down, because only `NEXT_PUBLIC_` variables reach the browser bundle. */}
        <AboutContact number={place("contact")} formId={process.env.NEXT_PUBLIC_FORMSPREE_FORM_ID} />
      </div>
      <SectionRail items={railItems} />
      <ScrollRing />
      <CursorHelicopter componentCount={components.length} />
    </main>
  );
}
