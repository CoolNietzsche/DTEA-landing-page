"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";

// Member sign-in. Not connected yet: when the backend is ready, POST the form to the auth endpoint
// (Payload CMS users collection) and redirect to /portal/dashboard on success.
export default function SignIn() {
  const [msg, setMsg] = useState("");
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setMsg("Member sign-in opens when online membership goes live. You can preview the members' area below.");
  };
  return (
    <div className="cl-signin">
      <h2>Member Sign In</h2>
      <p>Manage your membership, payments, certificate and directory listing.</p>
      <form className="cl-form cl-form--compact" onSubmit={submit} noValidate>
        <label className="cl-field"><span>Email address</span><input type="email" name="email" autoComplete="email" /></label>
        <label className="cl-field"><span>Password</span><input type="password" name="password" autoComplete="current-password" /></label>
        <div className="cl-signin__row">
          <label className="cl-check cl-check--inline"><input type="checkbox" name="remember" /><span>Keep me signed in</span></label>
          <button type="button" className="cl-linkbtn" onClick={() => setMsg("Password reset opens when online membership goes live. Write to info@dtea.et for help.")}>Forgot password?</button>
        </div>
        {msg && <p className="cl-form__ok" role="status">{msg}</p>}
        <button type="submit" className="cl-btn cl-btn--block">Sign In</button>
      </form>
      <div className="cl-signin__alt">
        <Link className="cl-btn cl-btn--soft cl-btn--block" href="/portal/demo">Preview The Members&apos; Area</Link>
        <p>Not a member yet? <Link href="/join">Join DTEA</Link></p>
      </div>
    </div>
  );
}
