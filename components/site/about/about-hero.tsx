import Image from "next/image";
import Link from "next/link";
import { BriefcaseIcon, FileTextIcon, MailIcon } from "@/components/site/icons";
import portrait from "@/components/site/assets/hasan-desk.webp";
import { contactHref, portfolioProfile } from "@/lib/portfolio-profile";
import { aboutDetails } from "@/lib/profile-details";
import deck from "./deck.module.css";
import styles from "./about-hero.module.css";

/** Hero card: who Mizanur is in a few lines, how to reach him, and a photo. */
export function AboutHero() {
  const { location, status } = aboutDetails;

  return (
    <section id="profile" className={`${deck.section} ${deck.card} ${styles.hero}`} aria-labelledby="about-heading">
      <div className={styles.copy}>
        <p className={styles.eyebrow} aria-hidden="true">
          whoami
        </p>
        <h1 id="about-heading" className={styles.name}>
          {portfolioProfile.name}
        </h1>

        <p className={styles.intro}>
          Senior-minded Frontend &amp; Full-Stack Engineer building high-performance web applications with React,
          Next.js, TypeScript, and Tailwind CSS, backed by scalable APIs in Node.js, NestJS, Python, Laravel,
          PostgreSQL, and AWS.
        </p>
        <p className={styles.intro}>
          From real-time CRM workspaces and multi-vendor marketplaces to POS tools and reusable design systems, I
          bridge product design and backend engineering to ship clean, maintainable software fast.
        </p>

        {/* Until an availability note exists, the pill carries the current role. */}
        <p className={styles.meta}>
          {location ? <span>{location}</span> : null}
          <span className={styles.status}>{status ?? portfolioProfile.role}</span>
        </p>

        <div className={styles.actions}>
          <a href={contactHref} className={`${deck.button} ${deck.buttonPrimary}`}>
            Email me
            <span className={deck.buttonArrow} aria-hidden="true">
              <MailIcon />
            </span>
          </a>
          <Link href="/#selected-work" className={`${deck.button} ${deck.buttonSecondary}`}>
            View work
            <span className={deck.buttonArrow} aria-hidden="true">
              <BriefcaseIcon />
            </span>
          </Link>
          <a
            href={portfolioProfile.resume}
            target="_blank"
            rel="noopener noreferrer"
            className={`${deck.button} ${deck.buttonSecondary}`}
          >
            Résumé
            <span className={deck.buttonArrow} aria-hidden="true">
              <FileTextIcon />
            </span>
          </a>
        </div>
      </div>

      <div className={styles.portrait}>
        <Image
          src={portrait}
          alt="Mizanur Hasan at his desk"
          fill
          placeholder="blur"
          sizes="(max-width: 1023px) 90vw, 40vw"
          className={styles.photo}
        />
      </div>
    </section>
  );
}
