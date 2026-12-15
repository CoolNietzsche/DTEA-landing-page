"use client";

import { useState, type FormEvent } from "react";

// A small form that opens the visitor's email app with a ready message to DTEA.
// Used for event registration and "notify me" until the database is connected:
// replace the mailto in `submit` with a POST to the registration API at that point.
export default function InterestForm({
  to,
  subject,
  intro,
  button = "Send",
  withOrg = true,
}: {
  to: string;
  subject: string;
  intro: string;
  button?: string;
  withOrg?: boolean;
}) {
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const name = String(f.get("name") ?? "").trim();
    const email = String(f.get("email") ?? "").trim();
    const org = String(f.get("org") ?? "").trim();
    if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter your name and a valid email address.");
      return;
    }
    setError("");
    const body = `${intro}\n\nName: ${name}\nEmail: ${email}${org ? `\nOrganisation: ${org}` : ""}`;
    window.location.href = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <form className="cl-form cl-form--compact" onSubmit={submit} noValidate>
      <label className="cl-field"><span>Full name</span><input name="name" autoComplete="name" maxLength={80} /></label>
      <label className="cl-field"><span>Email address</span><input name="email" type="email" autoComplete="email" maxLength={120} /></label>
      {withOrg && <label className="cl-field"><span>Organisation <em>(optional)</em></span><input name="org" autoComplete="organization" maxLength={120} /></label>}
      {error && <p className="cl-form__error" role="alert">{error}</p>}
      {sent && <p className="cl-form__ok" role="status">Your email app should open with the message ready. Send it to complete.</p>}
      <button type="submit" className="cl-btn cl-btn--block">{button}</button>
    </form>
  );
}
