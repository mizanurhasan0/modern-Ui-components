import { FileTextIcon, GitHubIcon, LinkedInIcon, MailIcon } from "@/components/site/icons";
import { contactHref, portfolioProfile } from "@/lib/portfolio-profile";
import { ContactForm } from "./contact-form";
import { SectionHeader } from "./section-header";
import deck from "./deck.module.css";
import styles from "./about-contact.module.css";

const external = { target: "_blank", rel: "noopener noreferrer" } as const;

/** "Contact": ways to reach Mizanur, and a message form once a Formspree form id is configured. */
export function AboutContact({ number, formId }: { number: number; formId?: string }) {
  const button = `${deck.button} ${formId ? deck.buttonSecondary : deck.buttonPrimary}`;

  return (
    <section id="contact" className={`${deck.section} ${styles.section}`} aria-labelledby="contact-heading">
      <SectionHeader
        number={number}
        label="Contact"
        headingId="contact-heading"
        title="Let's talk"
        lede="Have a role, a project, or a question about a component? Tell me a little about it."
      />

      <div className={`${deck.card} ${styles.panel}`} data-form={formId ? "true" : undefined}>
        <div>
          <h3 className={styles.title}>Direct channels</h3>
          <ul className={styles.list}>
            <li>
              <a href={contactHref} className={button}>
                Email me
                <span className={deck.buttonArrow} aria-hidden="true">
                  <MailIcon />
                </span>
              </a>
            </li>
            <li>
              <a href={portfolioProfile.github} {...external} className={`${deck.button} ${deck.buttonSecondary}`}>
                GitHub
                <span className={deck.buttonArrow} aria-hidden="true">
                  <GitHubIcon />
                </span>
              </a>
            </li>
            <li>
              <a href={portfolioProfile.linkedin} {...external} className={`${deck.button} ${deck.buttonSecondary}`}>
                LinkedIn
                <span className={deck.buttonArrow} aria-hidden="true">
                  <LinkedInIcon />
                </span>
              </a>
            </li>
            <li>
              <a href={portfolioProfile.resume} {...external} className={`${deck.button} ${deck.buttonSecondary}`}>
                Résumé
                <span className={deck.buttonArrow} aria-hidden="true">
                  <FileTextIcon />
                </span>
              </a>
            </li>
          </ul>
        </div>
        {formId ? <ContactForm formId={formId} /> : null}
      </div>
    </section>
  );
}
