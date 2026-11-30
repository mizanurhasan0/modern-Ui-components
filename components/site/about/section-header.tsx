import type { ReactNode } from "react";
import deck from "./deck.module.css";

type Props = {
  /** Position on the page, shown as "01 —", so the numbering follows the sections that are actually visible. */
  number: number;
  label: string;
  /** Id of the heading; the section's `aria-labelledby` points at it. */
  headingId: string;
  title: string;
  /** Short mono note at the end of the heading row. */
  note?: ReactNode;
  /** A sentence under the heading. */
  lede?: ReactNode;
};

/** The header every section opens with: a numbered mono eyebrow, the heading, and an optional note and lede. */
export function SectionHeader({ number, label, headingId, title, note, lede }: Props) {
  return (
    <header>
      <p className={deck.eyebrow}>
        {String(number).padStart(2, "0")} <span aria-hidden="true">—</span> {label}
      </p>
      <div className={deck.head}>
        <h2 id={headingId} className={deck.title}>
          {title}
        </h2>
        {note ? <p className={deck.note}>{note}</p> : null}
      </div>
      {lede ? <p className={deck.lede}>{lede}</p> : null}
    </header>
  );
}
