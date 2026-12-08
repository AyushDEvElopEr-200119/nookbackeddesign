import Link from "next/link";
import AuthShell from "@/components/AuthShell";
import { ChevronRight, LockIcon, SignInIcon, UserIcon } from "@/components/Icons";

const OPTIONS = [
  { href: "#", icon: <LockIcon />, title: "Forgot your password?", sub: "We'll email you a secure reset link" },
  { href: "#", icon: <UserIcon size={20} />, title: "Forgot your username?", sub: "Recover it with your email address" },
  { href: "/sign-in", icon: <SignInIcon />, title: "Go to sign-in", sub: "Back to the sign-in page" },
];

export default function HelpPage() {
  return (
    <AuthShell>
      <p className="eyebrow">Account help</p>
      <h1 style={{ marginTop: 6 }}>Having trouble signing in?</h1>
      <p className="sub">We&apos;re here to help. Below are some options to help get you back on track.</p>
      <nav className="help-list">
        {OPTIONS.map((o) => (
          <Link key={o.title} href={o.href}>
            <span className="ic">{o.icon}</span>
            <span className="grow">{o.title}<small>{o.sub}</small></span>
            <ChevronRight />
          </Link>
        ))}
      </nav>
    </AuthShell>
  );
}
