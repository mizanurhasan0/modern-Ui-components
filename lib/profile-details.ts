/**
 * What the /about page says about Mizanur that no other file already holds.
 *
 * Everything here is optional apart from a role's company, title, period and summary. Whatever is missing is
 * left out of the page rather than filled with a placeholder, so add a field and it appears:
 *   - `location` and `status` show in the hero; until `status` exists the hero shows the current role instead.
 *   - `education` adds the whole Education section.
 *   - A role's `start` dates switch the Experience header from year ranges to a computed total.
 */

export type Role = {
  company: string;
  title: string;
  /** Shown as written when the exact dates are unknown, e.g. "2024 – Present". */
  period: string;
  /** Month the role started, as "YYYY-MM". Give every role one to show a computed total and per-role duration. */
  start?: string;
  /** Month the role ended, as "YYYY-MM". Leave it out while the role is current. */
  end?: string;
  /** Employment type and setup, e.g. "Full-time · Remote". */
  kind?: string;
  summary: string;
  /** Achievements, one line each. */
  points?: readonly string[];
  /** Technologies used in the role. */
  tags?: readonly string[];
};

export type Education = {
  degree: string;
  school: string;
  /** As "YYYY-MM". */
  start: string;
  /** As "YYYY-MM". Leave it out while studying. */
  end?: string;
  url?: string;
};

export type ProfileDetails = {
  /** City and country, e.g. "Dhaka, Bangladesh". */
  location?: string;
  /** Availability, e.g. "Open to full-time roles". */
  status?: string;
  education?: Education;
  /** Newest role first. */
  roles: readonly Role[];
};

export const aboutDetails: ProfileDetails = {
  roles: [
    {
      period: "2024 – Present",
      title: "Frontend Engineer",
      company: "Digital Pylot",
      summary:
        "Lead frontend work on a sales CRM workspace, including admin UI, API integrations, authentication, and realtime features.",
    },
    {
      period: "2022 – 2024",
      title: "Frontend / MERN Engineer",
      company: "Core Devs Ltd.",
      summary:
        "Built production Web3 interfaces with React and Next.js, working across shared frontend architecture and state management.",
    },
    {
      period: "2020 – 2022",
      title: "Software Engineer",
      company: "Anoware Medical Services",
      summary:
        "Developed healthcare operations modules and internal tools with React, Node.js, and PostgreSQL.",
    },
  ],
};

/** First year written in a role's dates: the exact `start` month if there is one, otherwise the first year in `period`. */
export function roleStartYear(role: Role) {
  return Number(role.start?.slice(0, 4) ?? role.period.match(/\d{4}/)?.[0] ?? NaN);
}

const monthIndex = (yearMonth: string) => {
  const [year, month] = yearMonth.split("-").map(Number);
  return year * 12 + (month ?? 1) - 1;
};

/** A span of months in words: "8 months", "2 years 3 months". */
export function describeMonths(months: number) {
  const years = Math.floor(months / 12);
  const rest = months % 12;
  if (years === 0) return `${rest} month${rest === 1 ? "" : "s"}`;
  return `${years} year${years === 1 ? "" : "s"}${rest ? ` ${rest} month${rest === 1 ? "" : "s"}` : ""}`;
}

/** Whole months from a "YYYY-MM" date up to the other one, or up to `now` when there is no end (never below zero). */
export function monthsBetween(start: string, end: string | undefined, now: Date) {
  const until = end ? monthIndex(end) : now.getFullYear() * 12 + now.getMonth();
  return Math.max(0, until - monthIndex(start));
}

/**
 * Months spent in a role up to `now`. Needs the exact `start` month: a year range such as "2022 – 2024" could
 * mean anything from 25 months to 1, so it is not counted.
 */
export function roleMonths(role: Role, now: Date) {
  return role.start ? monthsBetween(role.start, role.end, now) : null;
}

/** Total time in the roles, once every role has an exact start; otherwise null and the header falls back to year ranges. */
export function totalRoleMonths(roles: readonly Role[], now: Date) {
  const months = roles.map((role) => roleMonths(role, now));
  return months.every((count) => count !== null) ? (months as number[]).reduce((sum, count) => sum + count, 0) : null;
}

/** Years since the earliest role began, for the numbers section. Null when no role carries a year. */
export function yearsSinceFirstRole(roles: readonly Role[], now: Date) {
  const years = roles.map(roleStartYear).filter(Number.isFinite);
  if (!years.length) return null;
  return Math.max(0, now.getFullYear() - Math.min(...years));
}
