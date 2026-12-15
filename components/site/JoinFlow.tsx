"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { PLANS, SECTORS, type PlanId } from "@/lib/members";
import { CONTACT } from "@/lib/site";

// Membership application in four steps: plan, details, payment, review.
//
// Today: online payment is not live, so the applicant pays by bank transfer and the application is sent
// to DTEA by email. When the backend is ready, replace `submit()` with:
//   1. POST /api/membership  -> saves the applicant, returns an application id
//   2. POST /api/payments/chapa/initialize -> returns Chapa's checkout_url (Telebirr, CBE Birr, cards)
//   3. redirect to checkout_url; Chapa's webhook marks the member active and emails the receipt and certificate.

type Pay = "chapa" | "bank";
type Values = Record<string, string>;

const STEPS = ["Plan", "Your details", "Payment", "Review"] as const;
const birr = (n: number) => `${n.toLocaleString("en-US")} Birr`;
const emailOk = (s: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s);

const FIELDS: Record<PlanId, { name: string; label: string; required?: boolean; type?: string; options?: readonly string[] }[]> = {
  student: [
    { name: "university", label: "University or college", required: true },
    { name: "field", label: "Field of study", required: true },
    { name: "year", label: "Expected graduation year", type: "number" },
  ],
  professional: [
    { name: "jobTitle", label: "Job title", required: true },
    { name: "employer", label: "Employer or company", required: true },
    { name: "linkedin", label: "LinkedIn profile", type: "url" },
  ],
  company: [
    { name: "company", label: "Company name", required: true },
    { name: "sector", label: "Sector", required: true, options: SECTORS },
    { name: "website", label: "Website", type: "url" },
    { name: "size", label: "Number of employees", options: ["1 to 10", "11 to 50", "51 to 200", "201 to 500", "More than 500"] },
    { name: "role", label: "Your role at the company", required: true },
  ],
};

export default function JoinFlow() {
  const [step, setStep] = useState(0);
  const [plan, setPlan] = useState<PlanId>("professional");
  const [pay, setPay] = useState<Pay>("bank");
  const [v, setV] = useState<Values>({ city: "Addis Ababa" });
  const [agree, setAgree] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const p = new URLSearchParams(window.location.search).get("plan");
    if (p && PLANS.some((x) => x.id === p)) setPlan(p as PlanId);
  }, []);

  const chosen = PLANS.find((p) => p.id === plan)!;
  const fields = FIELDS[plan];
  const set = (k: string) => (e: { target: { value: string } }) => setV((o) => ({ ...o, [k]: e.target.value }));

  const check = (s: number): string[] => {
    const errs: string[] = [];
    if (s === 1) {
      if (!v.name?.trim()) errs.push("Full name");
      if (!emailOk(v.email ?? "")) errs.push("A valid email address");
      if (!v.phone?.trim()) errs.push("Phone number");
      fields.filter((f) => f.required && !v[f.name]?.trim()).forEach((f) => errs.push(f.label));
      if (!agree) errs.push("Agreement to the membership terms");
    }
    return errs;
  };

  const go = (to: number) => {
    if (to > step) {
      const errs = check(step);
      setErrors(errs);
      if (errs.length) return;
    } else setErrors([]);
    setStep(to);
    document.getElementById("join-top")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const summary = useMemo(() => {
    const rows: [string, string][] = [
      ["Plan", `${chosen.name} membership, ${birr(chosen.price)} a year`],
      ["Full name", v.name ?? ""],
      ["Email", v.email ?? ""],
      ["Phone", v.phone ?? ""],
      ["City", v.city ?? ""],
      ...fields.map((f) => [f.label, v[f.name] ?? ""] as [string, string]),
      ["Payment", pay === "bank" ? `Bank transfer to ${CONTACT.bank.name}` : "Online with Chapa"],
    ];
    return rows.filter(([, val]) => val);
  }, [chosen, v, fields, pay]);

  const submit = () => {
    const body =
      `Membership application\n\n${summary.map(([k, val]) => `${k}: ${val}`).join("\n")}\n\n` +
      `I will transfer ${birr(chosen.price)} to ${CONTACT.bank.name} account ${CONTACT.bank.account} (${CONTACT.bank.holder}) and attach the receipt to this email.`;
    window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(`Membership application: ${chosen.name} - ${v.name}`)}&body=${encodeURIComponent(body)}`;
    setDone(true);
  };

  if (done) {
    return (
      <div className="cl-join__done" id="join-top">
        <span className="cl-join__tick" aria-hidden="true">✓</span>
        <h2>Almost There, {v.name?.split(" ")[0]}</h2>
        <p>Your email app opened with your application. To finish:</p>
        <ol className="cl-join__next">
          <li>Transfer <strong>{birr(chosen.price)}</strong> to {CONTACT.bank.name} account <strong>{CONTACT.bank.account}</strong>, in the name of {CONTACT.bank.holder}.</li>
          <li>Attach the transfer receipt to the email and send it to {CONTACT.email}.</li>
          <li>DTEA confirms your membership and sends your certificate by email.</li>
        </ol>
        <p className="cl-join__small">Email app didn&apos;t open? Write to <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a> with your details and receipt.</p>
        <Link className="cl-btn" href="/">Back To Home <span className="cl-btn__dot" /></Link>
      </div>
    );
  }

  return (
    <div className="cl-join" id="join-top">
      <ol className="cl-stepper" aria-label="Application steps">
        {STEPS.map((s, i) => (
          <li key={s} className={i === step ? "is-current" : i < step ? "is-done" : ""} aria-current={i === step ? "step" : undefined}>
            <button type="button" onClick={() => i < step && go(i)} disabled={i >= step}>
              <span className="cl-stepper__n">{i < step ? "✓" : i + 1}</span>
              <span className="cl-stepper__l">{s}</span>
            </button>
          </li>
        ))}
      </ol>

      <div className="cl-join__grid">
        <div className="cl-join__panel">
          {step === 0 && (
            <fieldset className="cl-join__plans">
              <legend>Choose your membership</legend>
              {PLANS.map((p) => (
                <label key={p.id} className={`cl-plancard${plan === p.id ? " is-active" : ""}`}>
                  <input type="radio" name="plan" value={p.id} checked={plan === p.id} onChange={() => setPlan(p.id)} />
                  <span className="cl-plancard__name">{p.name}</span>
                  <span className="cl-plancard__price"><strong>{p.price.toLocaleString("en-US")}</strong> Birr / year</span>
                  <span className="cl-plancard__who">{p.who}</span>
                </label>
              ))}
            </fieldset>
          )}

          {step === 1 && (
            <div className="cl-form cl-form--fields">
              <h2 className="cl-join__h">About you</h2>
              <div className="cl-form__row">
                <label className="cl-field"><span>Full name*</span><input value={v.name ?? ""} onChange={set("name")} autoComplete="name" maxLength={80} /></label>
                <label className="cl-field"><span>Email address*</span><input type="email" value={v.email ?? ""} onChange={set("email")} autoComplete="email" maxLength={120} /></label>
              </div>
              <div className="cl-form__row">
                <label className="cl-field"><span>Phone number*</span><input type="tel" value={v.phone ?? ""} onChange={set("phone")} autoComplete="tel" inputMode="tel" placeholder="+251" maxLength={20} /></label>
                <label className="cl-field"><span>City</span><input value={v.city ?? ""} onChange={set("city")} autoComplete="address-level2" maxLength={60} /></label>
              </div>
              <h2 className="cl-join__h">{plan === "company" ? "About your company" : plan === "student" ? "Your studies" : "Your work"}</h2>
              <div className="cl-form__grid2">
                {fields.map((f) => (
                  <label className="cl-field" key={f.name}>
                    <span>{f.label}{f.required ? "*" : ""}</span>
                    {f.options ? (
                      <select value={v[f.name] ?? ""} onChange={set(f.name)}>
                        <option value="">Choose…</option>
                        {f.options.map((o) => <option key={o}>{o}</option>)}
                      </select>
                    ) : (
                      <input type={f.type ?? "text"} value={v[f.name] ?? ""} onChange={set(f.name)} maxLength={160} />
                    )}
                  </label>
                ))}
              </div>
              {plan === "company" && <p className="cl-join__small">You can add your logo for the member directory from the members&apos; area once you join.</p>}
              <label className="cl-check">
                <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} />
                <span>I agree to DTEA&apos;s membership terms: membership runs for one year, every member has one vote, and DTEA may contact me about its work.</span>
              </label>
            </div>
          )}

          {step === 2 && (
            <fieldset className="cl-join__pay">
              <legend>How would you like to pay {birr(chosen.price)}?</legend>
              <label className="cl-paycard is-disabled">
                <input type="radio" name="pay" value="chapa" disabled checked={pay === "chapa"} onChange={() => setPay("chapa")} />
                <span className="cl-paycard__title">Pay online <span className="cl-soon">Coming soon</span></span>
                <span className="cl-paycard__text">Telebirr, CBE Birr or a bank card through Chapa. Your receipt and certificate arrive instantly by email.</span>
                <span className="cl-paycard__chips"><span>Telebirr</span><span>CBE Birr</span><span>Card</span></span>
              </label>
              <label className={`cl-paycard${pay === "bank" ? " is-active" : ""}`}>
                <input type="radio" name="pay" value="bank" checked={pay === "bank"} onChange={() => setPay("bank")} />
                <span className="cl-paycard__title">Bank transfer</span>
                <span className="cl-paycard__text">Transfer to {CONTACT.bank.name}, account <strong>{CONTACT.bank.account}</strong>, in the name of {CONTACT.bank.holder}. Send the receipt with your application.</span>
              </label>
            </fieldset>
          )}

          {step === 3 && (
            <div>
              <h2 className="cl-join__h">Check your application</h2>
              <dl className="cl-facts cl-facts--wide">
                {summary.map(([k, val]) => <div key={k}><dt>{k}</dt><dd>{val}</dd></div>)}
              </dl>
              <p className="cl-join__small">Submitting opens your email app with this application addressed to {CONTACT.email}. Attach your transfer receipt before you send it.</p>
            </div>
          )}

          {errors.length > 0 && (
            <div className="cl-form__error" role="alert">Please complete: {errors.join(", ")}.</div>
          )}

          <div className="cl-join__nav">
            {step > 0 ? <button type="button" className="cl-btn cl-btn--soft" onClick={() => go(step - 1)}>Back</button> : <span />}
            {step < 3 ? (
              <button type="button" className="cl-btn" onClick={() => go(step + 1)}>Continue <span className="cl-btn__dot" /></button>
            ) : (
              <button type="button" className="cl-btn" onClick={submit}>Submit Application <span className="cl-btn__dot" /></button>
            )}
          </div>
        </div>

        <aside className="cl-join__aside">
          <p className="cl-join__asidelabel">Your plan</p>
          <h3>{chosen.name}</h3>
          <p className="cl-plan__price"><strong>{chosen.price.toLocaleString("en-US")}</strong><span>Birr / year</span></p>
          <p>{chosen.who}</p>
          <ul className="cl-join__perks">
            <li>Networking and free event invitations</li>
            <li>A place in DTEA projects and the annual program</li>
            <li>Early insight into new rules and regulations</li>
            {plan === "company" && <li>Directory listing and speaking opportunities</li>}
            {plan === "student" && <li>Online courses and training</li>}
          </ul>
          <p className="cl-join__small">Questions? <Link href="/faq">Read the FAQ</Link> or write to {CONTACT.email}.</p>
        </aside>
      </div>
    </div>
  );
}
