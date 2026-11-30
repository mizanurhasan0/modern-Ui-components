import { aboutDetails, describeMonths, roleMonths, roleStartYear, totalRoleMonths } from "@/lib/profile-details";
import { SectionHeader } from "./section-header";
import deck from "./deck.module.css";
import styles from "./about-experience.module.css";

/** "Experience": one card per role. Durations are computed only where a role has an exact start month. */
export function AboutExperience({ number }: { number: number }) {
  const { roles } = aboutDetails;
  const now = new Date();
  const total = totalRoleMonths(roles, now);

  // Without exact dates the header can only say how many roles and which years they span.
  const years = roles.map(roleStartYear).filter(Number.isFinite);
  const span = years.length ? `${Math.min(...years)} – ${/present/i.test(roles[0]?.period ?? "") ? "present" : Math.max(...years)}` : null;
  const note = total !== null ? `Total · ${describeMonths(total)}` : [`${roles.length} roles`, span].filter(Boolean).join(" · ");

  return (
    <section id="experience" className={`${deck.section} ${styles.section}`} aria-labelledby="experience-heading">
      <SectionHeader number={number} label="Experience" headingId="experience-heading" title="Where I've worked" note={note} />

      <ol className={styles.list}>
        {roles.map((role, index) => {
          const months = roleMonths(role, now);
          return (
            <li key={`${role.company}-${index}`} className={`${deck.card} ${styles.role}`}>
              <header className={styles.roleHead}>
                <h3 className={styles.company}>{role.company}</h3>
                {months !== null ? <p className={styles.total}>Total · {describeMonths(months)}</p> : null}
              </header>

              <div className={styles.entry}>
                <div className={styles.entryBar}>
                  <div>
                    <h4 className={styles.entryTitle}>{role.title}</h4>
                    {role.kind ? <p className={styles.kind}>{role.kind}</p> : null}
                  </div>
                  <p className={styles.dates}>
                    {role.period}
                    {months !== null ? <span>{describeMonths(months)}</span> : null}
                  </p>
                </div>
                <p className={styles.summary}>{role.summary}</p>
                {role.points ? (
                  <ul className={styles.points}>
                    {role.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                ) : null}
                {role.tags ? (
                  <ul className={`${deck.pills} ${styles.tags}`} aria-label="Technologies used">
                    {role.tags.map((tag) => (
                      <li key={tag} className={deck.pill}>
                        {tag}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
