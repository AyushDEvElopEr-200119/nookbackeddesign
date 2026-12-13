"use client";
import { useRouter } from "next/navigation";
import WizardShell, { type Progress } from "./WizardShell";
import WizardActions from "./WizardActions";
import { CheckIcon } from "./Icons";

/** One wizard screen: shell + heading + body + sticky actions, with an optional side column. */
export function Step({
  progress, eyebrow, title, lead, back, next, onNext, disabled, label, note, aside, wide, children,
}: {
  progress: Progress;
  eyebrow: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
  back?: string;
  next?: string;
  onNext?: () => void;
  disabled?: boolean;
  label?: string;
  note?: React.ReactNode;
  aside?: React.ReactNode;
  wide?: boolean;
  children: React.ReactNode;
}) {
  const router = useRouter();
  return (
    <WizardShell progress={progress}>
      <main className="wz-body">
        <div className={`wz-inner ${wide || aside ? "wide" : ""}`}>
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="wz-title">{title}</h1>
          {lead && <p className="wz-lead">{lead}</p>}
          {aside ? (
            <div className="split">
              <div className="stack">{children}</div>
              <aside className="stack">{aside}</aside>
            </div>
          ) : (
            <div className="stack">{children}</div>
          )}
          <div className="spacer-lg" />
        </div>
        <WizardActions
          back={back} disabled={disabled} label={label} note={note}
          onContinue={() => (onNext ? onNext() : next && router.push(next))}
        />
      </main>
    </WizardShell>
  );
}

export function Counter({
  value, onChange, min = 0, max = 99, label,
}: { value: number; onChange: (n: number) => void; min?: number; max?: number; label: string }) {
  return (
    <div className="stepper-input sm">
      <button type="button" aria-label={`Decrease ${label}`} disabled={value <= min} onClick={() => onChange(Math.max(min, value - 1))}>−</button>
      <output aria-label={label}>{value}</output>
      <button type="button" aria-label={`Increase ${label}`} disabled={value >= max} onClick={() => onChange(Math.min(max, value + 1))}>+</button>
    </div>
  );
}

/** Label + hint on the left, control on the right. */
export function Row({ title, hint, children }: { title: React.ReactNode; hint?: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="kv-row">
      <div className="grow"><b>{title}</b>{hint && <small>{hint}</small>}</div>
      {children}
    </div>
  );
}

export function Seg<T extends string>({
  value, onChange, options, label,
}: { value: T; onChange: (v: T) => void; options: [T, string][]; label: string }) {
  return (
    <div className="seg" role="radiogroup" aria-label={label}>
      {options.map(([v, t]) => (
        <button key={v} type="button" role="radio" aria-checked={value === v} className={value === v ? "on" : ""} onClick={() => onChange(v)}>{t}</button>
      ))}
    </div>
  );
}

export function Toggle({ on, onChange, label }: { on: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <button type="button" role="switch" aria-checked={on} aria-label={label} className={`switch ${on ? "on" : ""}`} onClick={() => onChange(!on)}>
      <span />
    </button>
  );
}

export function Chips({
  all, selected, onChange,
}: { all: string[]; selected: string[]; onChange: (v: string[]) => void }) {
  return (
    <div className="lang-grid">
      {all.map((a) => {
        const on = selected.includes(a);
        return (
          <button key={a} type="button" role="checkbox" aria-checked={on} className={`lang-chip ${on ? "on" : ""}`}
            onClick={() => onChange(on ? selected.filter((x) => x !== a) : [...selected, a])}>
            <span className="tick">{on && <CheckIcon size={11} />}</span>{a}
          </button>
        );
      })}
    </div>
  );
}

export function Tip({ title, children, icon = "✦" }: { title: string; children: React.ReactNode; icon?: React.ReactNode }) {
  return (
    <div className="tip">
      <div className="ic">{icon}</div>
      <h3>{title}</h3>
      {children}
    </div>
  );
}

export function Money({ value, onChange, id, placeholder = "0" }: { value: string; onChange: (v: string) => void; id?: string; placeholder?: string }) {
  return (
    <div className="money">
      <span>₹</span>
      <input id={id} className="input" inputMode="numeric" placeholder={placeholder}
        value={value} onChange={(e) => onChange(e.target.value.replace(/[^\d]/g, ""))} />
      <em>INR</em>
    </div>
  );
}

/** Progress presets for each section. */
export const P = {
  setup: (i: number): Progress => ({ current: 2, subSteps: 7, subIndex: i }),
  pricing: (i: number): Progress => ({ current: 3, subSteps: 4, subIndex: i }),
  legal: (i: number): Progress => ({ current: 4, subSteps: 2, subIndex: i }),
  review: (): Progress => ({ current: 5 }),
};
