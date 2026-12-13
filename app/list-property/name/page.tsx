"use client";
import { Chips, P, Step, Tip } from "@/components/SetupKit";
import { useListing } from "@/components/ListingContext";

const HIGHLIGHTS = ["Great view", "Close to metro", "Quiet neighbourhood", "Family friendly", "Work friendly", "Near the beach", "Pet friendly", "Newly renovated", "Walkable area", "Self check-in"];
const MAX_NAME = 50;
const MAX_DESC = 1000;

export default function NameStep() {
  const { data, update } = useListing();
  const city = data.address?.city;
  const placeholder = `e.g. Bright 2BHK near ${city || "the city centre"}`;
  const invalid = data.name.trim().length < 3;

  return (
    <Step
      progress={P.setup(2)} eyebrow="Property setup"
      title="What's the name of your place?"
      lead="This name will be seen by guests when they search for a place to stay."
      back="/list-property/rooms" next="/list-property/amenities" disabled={invalid}
      aside={
        <Tip title="What makes a great name?">
          <p>Keep it short and memorable. Mention what makes your place special — a view, a feature, or the neighbourhood.</p>
          <p>Avoid all caps, emojis, and contact details. Names can&apos;t include phone numbers or links.</p>
        </Tip>
      }
    >
      <section className="panel">
        <div className="field" style={{ margin: 0 }}>
          <label htmlFor="name">Property name</label>
          <input id="name" className="input" autoFocus maxLength={MAX_NAME} placeholder={placeholder}
            value={data.name} onChange={(e) => update({ name: e.target.value })} />
          <div className="count-hint"><span>At least 3 characters</span><span>{data.name.length}/{MAX_NAME}</span></div>
        </div>
      </section>

      <section className="panel">
        <div className="field" style={{ margin: 0 }}>
          <label htmlFor="desc">Describe your place <span className="hint" style={{ fontWeight: 600 }}>(optional)</span></label>
          <textarea id="desc" className="input" maxLength={MAX_DESC} rows={6}
            placeholder="Tell guests what it's like to stay here — the space, the light, the little touches…"
            value={data.description} onChange={(e) => update({ description: e.target.value })} />
          <div className="count-hint"><span>You can edit this any time</span><span>{data.description.length}/{MAX_DESC}</span></div>
        </div>
      </section>

      <section className="panel">
        <h3>Pick up to 3 highlights</h3>
        <p className="hint">Highlights appear as badges on your listing.</p>
        <Chips all={HIGHLIGHTS} selected={data.highlights}
          onChange={(v) => update({ highlights: v.length > 3 ? v.slice(1) : v })} />
      </section>
    </Step>
  );
}
