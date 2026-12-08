"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import AuthShell from "@/components/AuthShell";
import { MailIcon } from "@/components/Icons";

export default function SignUpPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) return setError("Enter a valid email address");
    router.push("/list-property");
  }

  return (
    <AuthShell>
      <p className="eyebrow">Get started</p>
      <h1 style={{ marginTop: 6 }}>Create your partner account</h1>
      <p className="sub">Create an account to list and manage your property.</p>
      <form onSubmit={submit} noValidate>
        <div className="field">
          <label htmlFor="email">Email address</label>
          <div className="input-icon">
            <MailIcon size={18} />
            <input
              id="email" type="email" autoFocus placeholder="you@example.com"
              className={`input ${error ? "input-error" : ""}`}
              value={email}
              onChange={(e) => { setEmail(e.target.value); setError(""); }}
            />
          </div>
          {error && <span className="error-text">{error}</span>}
        </div>
        <button className="btn btn-primary btn-block" type="submit">Continue</button>
      </form>
      <div className="divider">Already a partner?</div>
      <Link href="/sign-in" className="btn btn-ghost btn-block">Sign in</Link>
      <p className="hint" style={{ textAlign: "center", marginTop: 16 }}>
        Do you have questions about your property or the extranet? Visit <a href="#">Partner Help</a>.
      </p>
    </AuthShell>
  );
}
