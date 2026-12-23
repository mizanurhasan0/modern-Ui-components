import { TechLogo } from "@/components/site/hero/tech-logo";
import { TECH_STACK } from "@/components/site/hero/tech-stack-data";
import { SectionHeader } from "./section-header";
import deck from "./deck.module.css";
import styles from "./about-skills.module.css";

/** "Skills": the home page's tech stack, laid out as one card per cluster of tools. */
export function AboutSkills({ number }: { number: number }) {
  const tools = TECH_STACK.reduce((total, category) => total + category.tools.length, 0);

  return (
    <section id="skills" className={`${deck.section} ${styles.section}`} aria-labelledby="skills-heading">
      <SectionHeader
        number={number}
        label="Skills"
        headingId="skills-heading"
        title="Capability map"
        note={`${TECH_STACK.length} clusters · ${tools} tools`}
        lede="The stack I work in, grouped by what each part is for."
      />

      <div className={styles.grid}>
        {TECH_STACK.map((category, index) => (
          <article key={category.id} className={`${deck.card} ${styles.cluster}`}>
            <p className={deck.label}>Cluster {String(index + 1).padStart(2, "0")}</p>
            <div className={styles.clusterBar}>
              <h3 className={styles.clusterTitle}>{category.label}</h3>
              <p className={styles.count}>{category.tools.length} tools</p>
            </div>
            <p className={styles.tagline}>{category.tagline}</p>
            <ul className={`${deck.pills} ${styles.tools}`} aria-label={`${category.label} tools`}>
              {category.tools.map((tool) => (
                <li key={tool.name} className={`${deck.pill} ${styles.toolPill}`} title={tool.about}>
                  <TechLogo tool={tool} className={styles.toolIcon} />
                  {tool.name}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
