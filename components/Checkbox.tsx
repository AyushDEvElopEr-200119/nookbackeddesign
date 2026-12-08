import { CheckIcon } from "./Icons";

export default function Checkbox({
  checked, onChange, label, disabled, plain,
}: { checked: boolean; onChange: (v: boolean) => void; label: React.ReactNode; disabled?: boolean; plain?: boolean }) {
  return (
    <label className={`checkbox ${checked ? "on" : ""} ${disabled ? "disabled" : ""} ${plain ? "plain" : ""}`}>
      <input type="checkbox" checked={checked} disabled={disabled} onChange={(e) => onChange(e.target.checked)} />
      <span className="box">{checked && <CheckIcon size={14} style={{ color: "#fff" }} />}</span>
      <span>{label}</span>
    </label>
  );
}
