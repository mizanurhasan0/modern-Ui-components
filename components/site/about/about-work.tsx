import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "@/components/site/icons";
import { caseStudiesNewestFirst } from "@/lib/case-studies";
import { SectionHeader } from "./section-header";
import deck from "./deck.module.css";
import styles from "./about-work.module.css";

/** Which screenshot leads each study here: the same screens the home page's projects showcase shows large. */
const LEAD_SCREEN: Readonly<Record<string, number>> = {
  "sales-crm": 1,
  "multi-vendor-marketplace": 0,
  cartpos: 5,
  workgrid: 1,
  "pdf-editor-x": 4,
};

/** "Featured work": every case study as a card, in the same order as the home page. */
export function AboutWork({ number }: { number: number }) {
  const studies = caseStudiesNewestFirst();

  return (
    <section id="work" className={`${deck.section} ${styles.section}`} aria-labelledby="work-heading">
      <SectionHeader
        number={number}
        label="Featured work"
        headingId="work-heading"
        title="Selected case studies"
        note="Product projects, written up"
        lede={
          <>
            Each study covers the problem, what I owned, and how it was built. The same projects are browsable on
            the{" "}
            <Link href="/#selected-work" className={styles.homeLink}>
              home page
            </Link>
            .
          </>
        }
      />

      <div className={styles.grid}>
        {studies.map((study, index) => {
          const lead = study.screenshots[LEAD_SCREEN[study.slug] ?? 0] ?? study.screenshots[0];
          // An odd number of cards leaves the last one alone in its row, so that one takes the full width.
          const alone = studies.length % 2 === 1 && index === studies.length - 1;
          return (
            <article key={study.slug} className={`${deck.card} ${styles.project} ${alone ? styles.projectWide : ""}`}>
              <div className={styles.frame}>
                <Image src={lead.src} alt={lead.alt} fill sizes="(max-width: 760px) 75vw, 44vw" className={styles.shot} />
              </div>
              <div className={styles.body}>
                <p className={deck.label}>{study.category}</p>
                <h3 className={styles.title}>
                  <Link href={`/work/${study.slug}`} className={styles.link}>
                    {study.title}
                    <ArrowUpRight className={styles.linkIcon} />
                  </Link>
                </h3>
                <p className={styles.summary}>{study.summary}</p>
                <ul className={`${deck.pills} ${styles.tags}`} aria-label="Stack">
                  {study.tags.map((tag) => (
                    <li key={tag} className={deck.pill}>
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
