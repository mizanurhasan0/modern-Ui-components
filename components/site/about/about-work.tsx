import Image from "next/image";
import Link from "next/link";
import { BookOpenIcon } from "@/components/site/icons";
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
        note={`${studies.length} production case studies`}
        lede="Production software I designed, architected, and shipped—covering the problem, technical ownership, and engineering decisions."
      />

      <div className={styles.grid}>
        {studies.map((study, index) => {
          const lead = study.screenshots[LEAD_SCREEN[study.slug] ?? 0] ?? study.screenshots[0];
          const period = "period" in study ? study.period : null;
          // An odd number of cards leaves the last one alone in its row, so that one takes the full width.
          const alone = studies.length % 2 === 1 && index === studies.length - 1;
          const order = String(index + 1).padStart(2, "0");

          return (
            <article key={study.slug} className={`${deck.card} ${styles.project} ${alone ? styles.projectWide : ""}`}>
              <Link href={`/work/${study.slug}`} className={styles.cardLink}>
                <div className={styles.frame}>
                  <Image
                    src={lead.src}
                    alt={lead.alt}
                    fill
                    sizes={alone ? "(max-width: 760px) 92vw, 55vw" : "(max-width: 760px) 92vw, 44vw"}
                    className={styles.shot}
                  />
                  <span className={styles.indexBadge} aria-hidden="true">
                    {order}
                  </span>
                </div>

                <div className={styles.body}>
                  <div className={styles.metaRow}>
                    <p className={deck.label}>{study.category}</p>
                    {period ? <span className={styles.period}>{period}</span> : null}
                  </div>

                  <h3 className={styles.title}>{study.title}</h3>
                  <p className={styles.summary}>{study.summary}</p>

                  <ul className={`${deck.pills} ${styles.tags}`} aria-label="Stack">
                    {study.tags.map((tag) => (
                      <li key={tag} className={deck.pill}>
                        {tag}
                      </li>
                    ))}
                  </ul>

                  <div className={styles.footer}>
                    <span className={styles.ctaText}>Read case study</span>
                    <span className={styles.ctaBadge} aria-hidden="true">
                      <BookOpenIcon className={styles.linkIcon} />
                    </span>
                  </div>
                </div>
              </Link>
            </article>
          );
        })}
      </div>
    </section>
  );
}
