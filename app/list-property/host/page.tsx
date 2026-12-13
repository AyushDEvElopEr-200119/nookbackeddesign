"use client";
import { P, Row, Step, Toggle } from "@/components/SetupKit";
import { useListing } from "@/components/ListingContext";

export default function HostStep() {
  const { data, update } = useListing();
  const initial = (data.hostName.trim()[0] || "N").toUpperCase();

  return (
    <Step
      progress={P.setup(6)} eyebrow="Property setup"
      title="Your host profile"
      lead="Guests like knowing who they're staying with. A friendly profile builds trust before the first message."
      back="/list-property/rules" next="/list-property/pricing"
      label="Continue to pricing"
      aside={
        <section className="panel" aria-label="Profile preview">
          <p className="label" style={{ marginBottom: 12, color: "var(--muted)" }}>Preview</p>
          <div style={{ display: "flex", gap: 12, alignItems: "center", marginBottom: 12 }}>
            <span className="who" style={{ margin: 0, padding: 0, border: 0, background: "none" }}>
              <span className="av" style={{ width: 48, height: 48, fontSize: 18 }}>{initial}</span>
            </span>
            <div>
              <b style={{ display: "block" }}>{data.hostName || "Your name"}</b>
              <small className="hint">Host · speaks {data.languages.join(", ") || "—"}</small>
            </div>
          </div>
          <p style={{ fontSize: 14, color: data.aboutHost ? "var(--ink)" : "var(--muted)" }}>
            {data.aboutHost || "A few words about you will appear here."}
          </p>
          {data.neighbourhood && (
            <>
              <p className="label" style={{ margin: "14px 0 4px" }}>The neighbourhood</p>
              <p style={{ fontSize: 14 }}>{data.neighbourhood}</p>
            </>
          )}
        </section>
      }
    >
      <section className="panel">
        <Row title="Show a host profile on your listing" hint="You can turn this off at any time">
          <Toggle label="Show host profile" on={data.showHostProfile} onChange={(v) => update({ showHostProfile: v })} />
        </Row>
      </section>

      {data.showHostProfile && (
        <section className="panel">
          <div className="field">
            <label htmlFor="hn">Host name</label>
            <input id="hn" className="input" placeholder="The name guests will see" value={data.hostName} onChange={(e) => update({ hostName: e.target.value })} />
          </div>
          <div className="field">
            <label htmlFor="ab">About you</label>
            <textarea id="ab" className="input" maxLength={500} placeholder="What do you love about hosting? Any hobbies or local tips?"
              value={data.aboutHost} onChange={(e) => update({ aboutHost: e.target.value })} />
            <div className="count-hint"><span>Optional</span><span>{data.aboutHost.length}/500</span></div>
          </div>
          <div className="field" style={{ margin: 0 }}>
            <label htmlFor="nb">About the neighbourhood</label>
            <textarea id="nb" className="input" maxLength={500} placeholder="Cafés, parks, how to get around…"
              value={data.neighbourhood} onChange={(e) => update({ neighbourhood: e.target.value })} />
            <div className="count-hint"><span>Optional</span><span>{data.neighbourhood.length}/500</span></div>
          </div>
        </section>
      )}
    </Step>
  );
}
