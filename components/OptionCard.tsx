import { CheckIcon } from "./Icons";

export default function OptionCard({
  selected, onSelect, icon, children, sub,
}: { selected: boolean; onSelect: () => void; icon: React.ReactNode; children: React.ReactNode; sub?: string }) {
  return (
    <button type="button" role="radio" aria-checked={selected} onClick={onSelect} className={`opt ${selected ? "selected" : ""}`}>
      <span className="ico">{icon}</span>
      <span className="txt">{children}{sub && <small>{sub}</small>}</span>
      <span className="radio">{selected && <CheckIcon size={12} />}</span>
    </button>
  );
}
