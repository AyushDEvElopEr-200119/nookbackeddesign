"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import AuthShell from "@/components/AuthShell";
import {
  CheckIcon, ChevronDown, ChevronLeft, EyeIcon, EyeOffIcon, LockIcon, MailIcon, PhoneIcon, UserIcon,
} from "@/components/Icons";
import { BRAND } from "@/lib/brand";
import { useNav } from "@/lib/useNav";

type Step = "email" | "contact" | "password" | "verify";
const STEPS: Step[] = ["email", "contact", "password", "verify"];

const COUNTRIES = [
  { code: "IN", dial: "+91" },
  { code: "AE", dial: "+971" },
  { code: "SA", dial: "+966" },
  { code: "QA", dial: "+974" },
  { code: "OM", dial: "+968" },
  { code: "GB", dial: "+44" },
  { code: "US", dial: "+1" },
];

const RULES = [
  { key: "len", label: "10+ characters", test: (p: string) => p.length >= 10 },
  { key: "up", label: "An uppercase letter", test: (p: string) => /[A-Z]/.test(p) },
  { key: "low", label: "A lowercase letter", test: (p: string) => /[a-z]/.test(p) },
  { key: "num", label: "A number", test: (p: string) => /\d/.test(p) },
];
const METER = ["var(--danger)", "var(--amber)", "var(--amber)", "var(--green-700)"];

export default function SignUpPage() {
  const { pending, go } = useNav();
  const [step, setStep] = useState<Step>("email");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const [email, setEmail] = useState("");
  const [first, setFirst] = useState("");
  const [last, setLast] = useState("");
  const [country, setCountry] = useState("IN");
  const [phone, setPhone] = useState("");
  const [pw, setPw] = useState("");
  const [pw2, setPw2] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [showPw2, setShowPw2] = useState(false);
  const [cooldown, setCooldown] = useState(0);

  useEffect(() => {
    if (!cooldown) return;
    const t = setTimeout(() => setCooldown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [cooldown]);

  const idx = STEPS.indexOf(step);
  const passed = RULES.filter((r) => r.test(pw)).length;
  const clear = (k: string) => setErrors((e) => ({ ...e, [k]: "" }));

  function back() {
    setErrors({});
    setStep(STEPS[idx - 1]);
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const err: Record<string, string> = {};
    if (step === "email") {
      if (!/^\S+@\S+\.\S+$/.test(email)) err.email = "Enter a valid email address";
    } else if (step === "contact") {
      if (!first.trim()) err.first = "Enter your first name";
      if (!last.trim()) err.last = "Enter your last name";
      if (phone.replace(/\D/g, "").length < 7) err.phone = "Enter a valid phone number";
    } else if (step === "password") {
      if (passed < RULES.length) err.pw = "Your password doesn't meet all the requirements yet";
      if (!pw2) err.pw2 = "Confirm your password";
      else if (pw2 !== pw) err.pw2 = "Passwords don't match";
    }
    setErrors(err);
    if (Object.values(err).some(Boolean)) return;
    if (step === "password") setCooldown(30);
    setStep(STEPS[idx + 1]);
  }

  const err = (k: string) => errors[k] && <span className="error-text">{errors[k]}</span>;

  return (
    <AuthShell>
      <div className="su-progress" aria-label={`Step ${idx + 1} of ${STEPS.length}`}>
        <div className="bars">
          {STEPS.map((s, i) => <span key={s} className={i < idx ? "on" : i === idx ? "now" : ""} />)}
        </div>
        <small>Step {idx + 1} of {STEPS.length}</small>
      </div>

      {idx > 0 && step !== "verify" && (
        <button type="button" className="su-back" onClick={back}><ChevronLeft size={16} /> Back</button>
      )}

      {step === "email" && (
        <>
          <p className="eyebrow">Get started</p>
          <h1 style={{ marginTop: 6 }}>Create your partner account</h1>
          <p className="sub">Create an account to list and manage your property.</p>
          <form onSubmit={submit} noValidate>
            <div className="field">
              <label htmlFor="email">Email address</label>
              <div className="input-icon">
                <MailIcon size={18} />
                <input
                  id="email" type="email" autoFocus autoComplete="email" placeholder="you@example.com"
                  className={`input ${errors.email ? "input-error" : ""}`}
                  value={email} onChange={(e) => { setEmail(e.target.value); clear("email"); }}
                />
              </div>
              {err("email")}
            </div>
            <button className="btn btn-primary btn-block" type="submit">Continue</button>
          </form>
          <div className="divider">Already a partner?</div>
          <Link href="/sign-in" className="btn btn-ghost btn-block">Sign in</Link>
          <p className="hint" style={{ textAlign: "center", marginTop: 16 }}>
            Do you have questions about your property or the extranet? Visit <Link href="/sign-in/help">Partner Help</Link>.
          </p>
        </>
      )}

      {step === "contact" && (
        <>
          <p className="eyebrow">About you</p>
          <h1 style={{ marginTop: 6 }}>Contact details</h1>
          <p className="sub">Your full name and phone number help keep your {BRAND} account secure.</p>
          <form onSubmit={submit} noValidate>
            <div className="su-row">
              <div className="field">
                <label htmlFor="first">First name</label>
                <input
                  id="first" autoFocus autoComplete="given-name"
                  className={`input ${errors.first ? "input-error" : ""}`}
                  value={first} onChange={(e) => { setFirst(e.target.value); clear("first"); }}
                />
                {err("first")}
              </div>
              <div className="field">
                <label htmlFor="last">Last name</label>
                <input
                  id="last" autoComplete="family-name"
                  className={`input ${errors.last ? "input-error" : ""}`}
                  value={last} onChange={(e) => { setLast(e.target.value); clear("last"); }}
                />
                {err("last")}
              </div>
            </div>
            <div className="field">
              <label htmlFor="phone">Phone number</label>
              <div className="phone">
                <div className="cc">
                  <select aria-label="Country code" value={country} onChange={(e) => setCountry(e.target.value)}>
                    {COUNTRIES.map((c) => <option key={c.code} value={c.code}>{c.code} {c.dial}</option>)}
                  </select>
                  <ChevronDown size={14} />
                </div>
                <div className="input-icon">
                  <PhoneIcon size={18} />
                  <input
                    id="phone" type="tel" inputMode="tel" autoComplete="tel-national" placeholder="98765 43210"
                    className={`input ${errors.phone ? "input-error" : ""}`}
                    value={phone} onChange={(e) => { setPhone(e.target.value); clear("phone"); }}
                  />
                </div>
              </div>
              {err("phone") || <span className="hint">We&apos;ll text a two-factor authentication code to this number when you sign in.</span>}
            </div>
            <button className="btn btn-primary btn-block" type="submit">Next</button>
          </form>
        </>
      )}

      {step === "password" && (
        <>
          <p className="eyebrow">Almost there</p>
          <h1 style={{ marginTop: 6 }}>Create password</h1>
          <p className="sub">Choose a strong password for <b style={{ color: "var(--ink)" }}>{email}</b>.</p>
          <form onSubmit={submit} noValidate>
            <div className="field">
              <label htmlFor="pw">Password</label>
              <div className="pw input-icon">
                <LockIcon size={18} />
                <input
                  id="pw" type={showPw ? "text" : "password"} autoFocus autoComplete="new-password" placeholder="Enter a password"
                  className={`input ${errors.pw ? "input-error" : ""}`}
                  value={pw} onChange={(e) => { setPw(e.target.value); clear("pw"); }}
                />
                <button type="button" className="eye" onClick={() => setShowPw((s) => !s)} aria-label={showPw ? "Hide password" : "Show password"}>
                  {showPw ? <EyeOffIcon /> : <EyeIcon />}
                </button>
              </div>
              <div className="pw-meter" aria-hidden>
                {RULES.map((r, i) => <span key={r.key} style={i < passed ? { background: METER[passed - 1] } : undefined} />)}
              </div>
              {err("pw")}
            </div>
            <ul className="pw-rules">
              {RULES.map((r) => (
                <li key={r.key} className={r.test(pw) ? "ok" : ""}><i><CheckIcon size={10} /></i>{r.label}</li>
              ))}
            </ul>
            <div className="field">
              <label htmlFor="pw2">Confirm password</label>
              <div className="pw input-icon">
                <LockIcon size={18} />
                <input
                  id="pw2" type={showPw2 ? "text" : "password"} autoComplete="new-password" placeholder="Confirm your password"
                  className={`input ${errors.pw2 ? "input-error" : ""}`}
                  value={pw2} onChange={(e) => { setPw2(e.target.value); clear("pw2"); }}
                />
                <button type="button" className="eye" onClick={() => setShowPw2((s) => !s)} aria-label={showPw2 ? "Hide password" : "Show password"}>
                  {showPw2 ? <EyeOffIcon /> : <EyeIcon />}
                </button>
              </div>
              {err("pw2") || (pw2 && pw2 === pw && <span className="ok-text">Passwords match</span>)}
            </div>
            <button className="btn btn-primary btn-block" type="submit">Create account</button>
          </form>
        </>
      )}

      {step === "verify" && (
        <div className="verify">
          <div className="env">
            <MailIcon size={40} />
            <span className="dot"><CheckIcon size={9} /></span>
          </div>
          <p className="eyebrow">Account created</p>
          <h1 style={{ marginTop: 6 }}>Verify your email</h1>
          <p className="sub" style={{ marginBottom: 0 }}>
            Welcome to {BRAND}, {first}! We sent a verification link to <b style={{ color: "var(--ink)" }}>{email}</b>.
          </p>
          <div className="card">
            <ol>
              <li>Open the email with the subject <b>“Confirm email address”</b>.</li>
              <li>Click the link inside to confirm your account.</li>
              <li>Can&apos;t find it? Check your spam or promotions folder.</li>
            </ol>
          </div>
          <div className="actions">
            <button className="btn btn-primary btn-block" type="button" disabled={pending} onClick={() => go("/list-property")}>
              {pending ? "Loading…" : "Continue to list your property"}
            </button>
            <button className="btn btn-ghost btn-block" type="button" disabled={cooldown > 0} onClick={() => setCooldown(30)}>
              {cooldown > 0 ? `Resend email in ${cooldown}s` : "Resend verification email"}
            </button>
          </div>
          <p className="hint" style={{ marginTop: 16 }}>
            Wrong address?{" "}
            <button type="button" className="link-btn" onClick={() => { setStep("email"); setErrors({}); }}>Change email</button>
          </p>
        </div>
      )}
    </AuthShell>
  );
}
