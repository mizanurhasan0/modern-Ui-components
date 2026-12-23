import { GraduationCapIcon } from "@/components/site/icons";
import { describeMonths, monthsBetween, type Education } from "@/lib/profile-details";
import { SectionHeader } from "./section-header";
import deck from "./deck.module.css";
import styles from "./about-education.module.css";

const yearOf = (yearMonth: string) => yearMonth.slice(0, 4);

/** "Education": one card. The page only mounts it once an education record exists. */
export function AboutEducation({ education, number }: { education: Education; number: number }) {
  const { degree, school, start, end, url } = education;
  const years = end && yearOf(start) !== yearOf(end) ? `${yearOf(start)} – ${yearOf(end)}` : yearOf(start);
  const length = describeMonths(monthsBetween(start, end, new Date()));

  return (
    <section id="education" className={`${deck.section} ${styles.section}`} aria-labelledby="education-heading">
      <SectionHeader number={number} label="Education" headingId="education-heading" title="Education" note={end ? length : `${length} so far`} />

      <div className={`${deck.card} ${styles.school}`}>
        <div>
          <p className={deck.label}>{years}</p>
          <h3 className={styles.degree}>{degree}</h3>
          <p className={styles.name}>{school}</p>
        </div>
        {url ? (
          <a href={url} target="_blank" rel="noopener noreferrer" className={styles.link}>
            Visit school
            <GraduationCapIcon className={styles.linkIcon} />
          </a>
        ) : null}
      </div>
    </section>
  );
}
