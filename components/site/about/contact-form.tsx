"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight } from "@/components/site/icons";
import deck from "./deck.module.css";
import styles from "./contact-form.module.css";

type State = "idle" | "sending" | "sent" | "failed";

/**
 * Message form posted to Formspree. It is a plain HTML form first (the same action and fields Formspree's own
 * endpoint takes), so it still sends with JavaScript off. With JavaScript on the page stays put and the outcome
 * is reported inline; it never reports a send that did not happen.
 */
export function ContactForm({ formId }: { formId: string }) {
  const [state, setState] = useState<State>("idle");
  const [problem, setProblem] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = new FormData(form);
    // The trap is invisible to people. Anything that filled it is a bot, and gets no sign that it was caught.
    if (fields.get("_gotcha")) {
      form.reset();
      setState("sent");
      return;
    }

    setState("sending");
    setProblem("");
    // Only the service's own explanation is worth passing on; a network failure gets the plain line.
    let reason = "";
    try {
      const response = await fetch(`https://formspree.io/f/${formId}`, {
        method: "POST",
        headers: { Accept: "application/json", "Content-Type": "application/json" },
        body: JSON.stringify({ name: fields.get("name"), email: fields.get("email"), message: fields.get("message") }),
      });
      // Formspree explains a rejection field by field.
      const answer: { errors?: { message: string }[] } | null = await response.json().catch(() => null);
      if (!response.ok) {
        reason = answer?.errors?.[0]?.message ?? "";
        throw new Error("rejected");
      }
      form.reset();
      setState("sent");
    } catch {
      setState("failed");
      setProblem(reason ? `Not sent: ${reason}.` : "That didn't send. Please try again, or email me directly.");
    }
  }

  const busy = state === "sending";
  const message =
    state === "sending"
      ? "Sending…"
      : state === "sent"
        ? "Thanks — your message is on its way. I'll reply by email."
        : state === "failed"
          ? problem
          : "";

  return (
    <form className={styles.form} action={`https://formspree.io/f/${formId}`} method="POST" onSubmit={submit}>
      <h3 className={styles.title}>Send a message</h3>

      <div className={styles.row}>
        <div className={styles.field}>
          <label htmlFor="contact-name">Name</label>
          <input id="contact-name" name="name" className={styles.input} autoComplete="name" required disabled={busy} />
        </div>
        <div className={styles.field}>
          <label htmlFor="contact-email">Email</label>
          <input
            id="contact-email"
            name="email"
            type="email"
            className={styles.input}
            autoComplete="email"
            required
            disabled={busy}
          />
        </div>
      </div>

      <div className={styles.field}>
        <label htmlFor="contact-message">Message</label>
        <textarea id="contact-message" name="message" rows={5} className={styles.input} required disabled={busy} />
      </div>

      {/* Off screen, out of the tab order, but still read: a screen-reader user is told to leave it empty. */}
      <p className={styles.trap}>
        <label htmlFor="contact-company">Leave this field empty</label>
        <input id="contact-company" name="_gotcha" tabIndex={-1} autoComplete="off" />
      </p>

      <div className={styles.submit}>
        <button type="submit" className={`${deck.button} ${deck.buttonPrimary}`} disabled={busy}>
          {busy ? "Sending…" : "Send message"}
          <span className={deck.buttonArrow} aria-hidden="true">
            <ArrowUpRight />
          </span>
        </button>
        <p className={styles.state} role="status" data-tone={state}>
          {message}
        </p>
      </div>
    </form>
  );
}
