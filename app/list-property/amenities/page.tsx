"use client";
import { useState } from "react";
import { P, Step } from "@/components/SetupKit";
import { useListing } from "@/components/ListingContext";
import { CheckIcon, SearchIcon } from "@/components/Icons";

const GROUPS: { title: string; items: [string, string][] }[] = [
  { title: "Most requested by guests", items: [["Wi-Fi", "📶"], ["Air conditioning", "❄️"], ["Kitchen", "🍳"], ["Washing machine", "🧺"], ["Free parking", "🅿️"], ["Swimming pool", "🏊"], ["Power backup", "🔋"], ["Lift", "🛗"]] },
  { title: "Kitchen & dining", items: [["Refrigerator", "🧊"], ["Microwave", "📦"], ["Cooking basics", "🥘"], ["Water purifier", "🚰"], ["Dining table", "🍽️"], ["Coffee maker", "☕"]] },
  { title: "Comfort & entertainment", items: [["TV", "📺"], ["Streaming services", "🎬"], ["Workspace", "💻"], ["Balcony", "🌇"], ["Heater", "🔥"], ["Iron", "👔"]] },
  { title: "Safety & accessibility", items: [["Smoke alarm", "🚨"], ["First aid kit", "🩹"], ["Fire extinguisher", "🧯"], ["24h security", "🛡️"], ["CCTV outside", "📹"], ["Step-free access", "♿"]] },
];

export default function AmenitiesStep() {
  const { data, update } = useListing();
  const [q, setQ] = useState("");
  const sel = data.amenities;
  const toggle = (a: string) => update({ amenities: sel.includes(a) ? sel.filter((x) => x !== a) : [...sel, a] });
  const match = (a: string) => a.toLowerCase().includes(q.trim().toLowerCase());

  return (
    <Step
      progress={P.setup(3)} eyebrow="Property setup"
      title="What can guests use at your place?"
      lead="Select everything guests can use. Amenities are one of the top things guests compare."
      back="/list-property/name" next="/list-property/services" wide
      note={<span className="pill green">{sel.length} selected</span>}
    >
      <div className="input-icon" style={{ maxWidth: 420 }}>
        <SearchIcon size={18} />
        <input className="input" placeholder="Search amenities" aria-label="Search amenities" value={q} onChange={(e) => setQ(e.target.value)} />
      </div>
      {GROUPS.map((g) => {
        const items = g.items.filter(([a]) => match(a));
        if (!items.length) return null;
        return (
          <section key={g.title} className="panel">
            <h3 style={{ marginBottom: 14 }}>{g.title}</h3>
            <div className="amen-grid">
              {items.map(([a, e]) => {
                const on = sel.includes(a);
                return (
                  <button key={a} type="button" role="checkbox" aria-checked={on} className={`amen ${on ? "on" : ""}`} onClick={() => toggle(a)}>
                    <span className="e" aria-hidden>{e}</span>
                    <span className="grow">{a}</span>
                    <span className="box">{on && <CheckIcon size={12} />}</span>
                  </button>
                );
              })}
            </div>
          </section>
        );
      })}
      {GROUPS.every((g) => !g.items.some(([a]) => match(a))) && (
        <p className="hint">No amenities match &ldquo;{q}&rdquo;.</p>
      )}
    </Step>
  );
}
