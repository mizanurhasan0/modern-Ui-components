import { TECH_STACK } from "@/components/site/hero/tech-stack-data";
import { caseStudies } from "@/lib/case-studies";
import { components } from "@/lib/component-registry";
import { aboutDetails, yearsSinceFirstRole } from "@/lib/profile-details";
import { ComponentGraph } from "./component-graph";
import { SectionHeader } from "./section-header";
import deck from "./deck.module.css";
import styles from "./about-numbers.module.css";

/**
 * "Lab in numbers": a graph of the collection next to six figures. Every figure is counted here from the
 * site's own data, so the section never claims more than the page shows.
 */
export function AboutNumbers({ number }: { number: number }) {
  const groups = new Map<string, number>();
  for (const component of components) groups.set(component.category, (groups.get(component.category) ?? 0) + 1);
  const tools = TECH_STACK.reduce((total, category) => total + category.tools.length, 0);
  const screens = caseStudies.reduce((total, study) => total + study.screenshots.length, 0);
  const years = yearsSinceFirstRole(aboutDetails.roles, new Date());

  const tiles = [
    { label: "Components", value: components.length, hint: "Live previews in the collection" },
    { label: "Categories", value: groups.size, hint: "Component families" },
    { label: "Case studies", value: caseStudies.length, hint: "Written-up product projects" },
    { label: "Screens", value: screens, hint: "Product screens shown" },
    { label: "Stack", value: tools, hint: `Tools across ${TECH_STACK.length} clusters` },
    // Calendar years, which is all the year-level role dates can support.
    ...(years === null ? [] : [{ label: "Years", value: years, hint: "In product work, counted by year" }]),
  ];

  return (
    <section id="numbers" className={`${deck.section} ${styles.section}`} aria-labelledby="numbers-heading">
      <SectionHeader
        number={number}
        label="Lab in numbers"
        headingId="numbers-heading"
        title="What the lab holds today"
        note="Counted from this site's own data"
      />

      <div className={`${deck.card} ${styles.board}`}>
        <figure className={styles.visual}>
          <ComponentGraph counts={[...groups.values()]} total={components.length} />
          <figcaption className={styles.caption}>
            <strong>Component graph</strong>
            <span>
              {components.length} components · {groups.size} categories
            </span>
          </figcaption>
        </figure>

        <dl className={styles.tiles}>
          {tiles.map((tile) => (
            <div key={tile.label} className={deck.tile}>
              <dt className={deck.label}>{tile.label}</dt>
              <dd className={styles.stat}>
                <span className={deck.value}>{tile.value}</span>
                <span className={deck.hint}>{tile.hint}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
