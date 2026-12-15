"use client";

import { useState, type FormEvent } from "react";

// Newsletter signup in the footer. Until a mailing tool is connected (for example Brevo or Mailchimp),
// it opens the visitor's email app with a subscribe request to DTEA. Swap `submit` for an API call then.
export default function NewsletterForm({ to }: { to: string }) {
  const [state, setState] = useState<"idle" | "error" | "sent">("idle");
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const email = String(new FormData(e.currentTarget).get("email") ?? "").trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return setState("error");
    window.location.href = `mailto:${to}?subject=${encodeURIComponent("Subscribe to DTEA news")}&body=${encodeURIComponent(`Please add ${email} to the DTEA newsletter.`)}`;
    setState("sent");
  };
  return (
    <form className="cl-newsletter" onSubmit={submit} noValidate>
      <label htmlFor="nl-email">DTEA news: events, policy updates and programs.</label>
      <div className="cl-newsletter__row">
        <input id="nl-email" name="email" type="email" placeholder="Your email address" autoComplete="email" maxLength={120} />
        <button type="submit" aria-label="Subscribe">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h16m-6-6 6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </button>
      </div>
      {state === "error" && <p className="cl-newsletter__msg" role="alert">Please enter a valid email address.</p>}
      {state === "sent" && <p className="cl-newsletter__msg" role="status">Send the email that opened to finish subscribing.</p>}
    </form>
  );
}
