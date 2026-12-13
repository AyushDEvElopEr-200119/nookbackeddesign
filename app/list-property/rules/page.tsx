"use client";
import { P, Row, Seg, Step, Tip, Toggle } from "@/components/SetupKit";
import { useListing, type Listing, type YesNoReq } from "@/components/ListingContext";

const TIMES = Array.from({ length: 48 }, (_, i) => `${String(Math.floor(i / 2)).padStart(2, "0")}:${i % 2 ? "30" : "00"}`);
const YNR: [YesNoReq, string][] = [["yes", "Yes"], ["request", "On request"], ["no", "No"]];
type TimeKey = "checkInFrom" | "checkInUntil" | "checkOutFrom" | "checkOutUntil";

export default function RulesStep() {
  const { data, update } = useListing();
  const badIn = data.checkInUntil <= data.checkInFrom;
  const badOut = data.checkOutUntil <= data.checkOutFrom;

  const time = (k: TimeKey, label: string) => (
    <div className="field">
      <label htmlFor={k}>{label}</label>
      <select id={k} className="select" value={data[k]} onChange={(e) => update({ [k]: e.target.value } as Partial<Listing>)}>
        {TIMES.map((t) => <option key={t}>{t}</option>)}
      </select>
    </div>
  );

  return (
    <Step
      progress={P.setup(5)} eyebrow="Property setup"
      title="House rules"
      lead="Set clear expectations. Guests see these before they book."
      back="/list-property/services" next="/list-property/host" disabled={badIn || badOut}
      aside={
        <Tip title="Rules guests appreciate">
          <p>Clear check-in windows reduce late-night calls. If you allow pets on request, you&apos;ll get a message before the booking is confirmed.</p>
        </Tip>
      }
    >
      <section className="panel">
        <Row title="Smoking allowed">
          <Seg label="Smoking" value={data.smoking} onChange={(v) => update({ smoking: v })} options={YNR} />
        </Row>
        <Row title="Parties / events allowed">
          <Seg label="Parties" value={data.parties} onChange={(v) => update({ parties: v })} options={YNR} />
        </Row>
        <Row title="Pets allowed" hint={data.pets === "request" ? "Guests will ask you before booking" : undefined}>
          <Seg label="Pets" value={data.pets} onChange={(v) => update({ pets: v })} options={YNR} />
        </Row>
        <Row title="Quiet hours" hint="22:00 – 07:00">
          <Toggle label="Quiet hours" on={data.quietHours} onChange={(v) => update({ quietHours: v })} />
        </Row>
      </section>

      <section className="panel">
        <h3>Check-in</h3>
        <p className="hint">When can guests arrive?</p>
        <div className="time-grid">{time("checkInFrom", "From")}{time("checkInUntil", "Until")}</div>
        {badIn && <p className="error-text" style={{ marginTop: 8 }}>&ldquo;Until&rdquo; must be later than &ldquo;From&rdquo;</p>}
      </section>

      <section className="panel">
        <h3>Check-out</h3>
        <p className="hint">When do guests need to leave?</p>
        <div className="time-grid">{time("checkOutFrom", "From")}{time("checkOutUntil", "Until")}</div>
        {badOut && <p className="error-text" style={{ marginTop: 8 }}>&ldquo;Until&rdquo; must be later than &ldquo;From&rdquo;</p>}
      </section>
    </Step>
  );
}
