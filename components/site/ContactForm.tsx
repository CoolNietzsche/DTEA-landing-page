"use client";

import { useState, type FormEvent } from "react";

// Opens the visitor's email app with the message addressed to the company; nothing is stored here.
export default function ContactForm({ to }: { to: string }) {
  const [error, setError] = useState("");

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const name = String(f.get("name") ?? "").trim();
    const phone = String(f.get("phone") ?? "").trim();
    const email = String(f.get("email") ?? "").trim();
    const message = String(f.get("message") ?? "").trim();
    if (!name || !email || !message) {
      setError("Please fill in your name, email address and message.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }
    setError("");
    const body = `${message}\n\n${name}\n${email}${phone ? `\n${phone}` : ""}`;
    window.location.href = `mailto:${to}?subject=${encodeURIComponent(`Question from ${name}`)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <form className="cl-form" onSubmit={submit} noValidate>
      <div className="cl-form__row">
        <input name="name" placeholder="Name*" aria-label="Name" maxLength={80} autoComplete="name" />
        <input name="phone" placeholder="Phone" aria-label="Phone" maxLength={30} autoComplete="tel" inputMode="tel" />
      </div>
      <input name="email" type="email" placeholder="Email Address*" aria-label="Email address" maxLength={120} autoComplete="email" />
      <textarea name="message" placeholder="Message*" aria-label="Message" rows={4} maxLength={2000} />
      {error && <p className="cl-form__error" role="alert">{error}</p>}
      <button type="submit" className="cl-btn cl-btn--block">Send Message</button>
    </form>
  );
}
